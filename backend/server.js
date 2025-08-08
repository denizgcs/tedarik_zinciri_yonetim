
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = process.env.API_PORT || 3001;

// --- Ortam Katmanları (Middleware) ---
app.use(cors()); // Farklı portlardan gelen isteklere izin ver (Frontend <-> Backend)
app.use(express.json()); // Gelen JSON formatındaki request body'lerini işle

// --- Veritabanı Bağlantı Havuzu (Connection Pool) ---
// Her istek için yeni bağlantı kurmak yerine mevcut bağlantıları yeniden kullanarak performansı artırır.
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
});

// --- API Rotaları (Endpoints) ---

// Helper function for handling DB queries and errors
const handleRequest = async (res, callback) => {
    let connection;
    try {
        connection = await pool.getConnection();
        const result = await callback(connection);
        res.status(result.status || 200).json(result.data || result);
    } catch (error) {
        console.error("API Hatası:", error);
        res.status(500).json({ message: error.message || "Sunucu tarafında bir hata oluştu." });
    } finally {
        if (connection) connection.release();
    }
};

// Oturum Açma
app.post('/api/auth/login', (req, res) => handleRequest(res, async () => {
    const { email, password } = req.body;
    if (!email || !password) return { status: 400, data: { message: "E-posta ve şifre zorunludur." } };
    
    const [rows] = await pool.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password]);
    if (rows.length === 0) return { status: 401, data: { message: "Geçersiz e-posta veya şifre." } };

    const user = rows[0];
    const [projectRows] = await pool.query('SELECT projectId FROM project_users WHERE userId = ?', [user.id]);
    user.projectIds = projectRows.map(p => p.projectId);
    delete user.password; // Güvenlik için şifreyi yanıttan kaldır
    return user;
}));

// Tüm veriyi tek seferde çekmek için birleşik endpoint
app.get('/api/data/bundle', (req, res) => handleRequest(res, async () => {
    const [users] = await pool.query("SELECT id, name, email, role, companyId, title, hireDate, skills, companyName, taxNumber, address, phone, onboardingCompanyId FROM users");
    const [products] = await pool.query("SELECT * FROM products");
    const [projects] = await pool.query("SELECT * FROM projects");
    const [companies] = await pool.query("SELECT * FROM companies");
    const [orders] = await pool.query("SELECT * FROM orders ORDER BY createdAt DESC");
    const [inventoryAdjustments] = await pool.query("SELECT * FROM inventory_adjustments");
    const [invoices] = await pool.query("SELECT * FROM invoices");
    const [accountingRecords] = await pool.query("SELECT * FROM accounting_records");
    
    const [project_users] = await pool.query("SELECT * FROM project_users");
    const [project_suppliers] = await pool.query("SELECT * FROM project_suppliers");
    const [project_products] = await pool.query("SELECT * FROM project_products");
    const [order_items] = await pool.query("SELECT * FROM order_items");

    // Veriyi Frontend'in beklediği formata dönüştür
    const productMap = new Map(products.map(p => [p.id, p]));
    const ordersWithItems = orders.map(order => ({
        ...order,
        items: order_items.filter(item => item.orderId === order.id).map(item => ({ product: productMap.get(item.productId), quantity: item.quantity }))
    }));
    const projectsWithDetails = projects.map(proj => ({
        ...proj,
        assignedUserIds: project_users.filter(pu => pu.projectId === proj.id).map(pu => pu.userId),
        supplierIds: project_suppliers.filter(ps => ps.projectId === proj.id).map(ps => ps.supplierId),
        productIds: project_products.filter(pp => pp.projectId === proj.id).map(pp => pp.productId),
    }));
    const usersWithProjects = users.map(user => ({
        ...user,
        projectIds: project_users.filter(pu => pu.userId === user.id).map(pu => pu.projectId)
    }));
    
    return {
        users: usersWithProjects, products, projects: projectsWithDetails, companies, orders: ordersWithItems,
        inventoryAdjustments, invoices, accountingRecords
    };
}));

// --- CRUD İŞLEMLERİ ---

// Kullanıcı
app.post('/api/users', (req, res) => handleRequest(res, async () => {
    const user = { id: uuidv4(), ...req.body };
    await pool.query('INSERT INTO users SET ?', user);
    return { status: 201, data: user };
}));
app.delete('/api/users/:id', (req, res) => handleRequest(res, async () => {
    await pool.query('DELETE FROM users WHERE id = ?', [req.params.id]);
    return { status: 204, data: null };
}));
app.put('/api/users/:id', (req, res) => handleRequest(res, async () => {
    const [result] = await pool.query('UPDATE users SET ? WHERE id = ?', [req.body, req.params.id]);
    const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [req.params.id]);
    const user = rows[0];
    delete user.password;
    return user;
}));

// Ürün
app.post('/api/products', (req, res) => handleRequest(res, async (conn) => {
    // supplierId'yi request body'den al - frontend'den gönderilmeli
    const { supplierId, ...productData } = req.body;
    
    if (!supplierId) {
        return { status: 400, data: { message: "Tedarikçi ID'si gereklidir." } };
    }
    
    // Kullanıcının gerçekten tedarikçi olduğunu kontrol et
    const [userRows] = await conn.query('SELECT role FROM users WHERE id = ?', [supplierId]);
    if (userRows.length === 0 || userRows[0].role !== 'Tedarikçi') {
        return { status: 403, data: { message: "Sadece tedarikçiler ürün ekleyebilir." } };
    }
    
    const product = { id: uuidv4(), supplierId, ...productData };
    await conn.query('INSERT INTO products SET ?', product);
    return { status: 201, data: product };
}));
app.put('/api/products/:id', (req, res) => handleRequest(res, async (conn) => {
    await conn.query('UPDATE products SET ? WHERE id = ?', [req.body, req.params.id]);
    const [rows] = await conn.query('SELECT * FROM products WHERE id = ?', [req.params.id]);
    return rows[0];
}));
app.delete('/api/products/:id', (req, res) => handleRequest(res, async (conn) => {
    await conn.query('DELETE FROM products WHERE id = ?', [req.params.id]);
    return { status: 204, data: null };
}));

// Sipariş
app.post('/api/orders', (req, res) => handleRequest(res, async (conn) => {
    const { cart, projectId, customerId, companyId } = req.body;
    // Gerçek uygulamada userId ve companyId JWT token gibi bir yerden çözülmeli
    
    if (!customerId || !companyId || !projectId) {
        return { status: 400, data: { message: "Müşteri, şirket ve proje ID'leri gereklidir." } };
    }

    await conn.beginTransaction();
    try {
        const productIds = cart.map(item => item.productId);
        const [products] = await conn.query('SELECT * FROM products WHERE id IN (?)', [productIds]);
        const productMap = new Map(products.map(p => [p.id, p]));
        
        const totalAmount = cart.reduce((sum, item) => {
            const product = productMap.get(item.productId);
            return sum + (product.price * item.quantity);
        }, 0);

        const order = { id: uuidv4(), customerId, companyId, projectId, totalAmount, status: 'Beklemede' };
        await conn.query('INSERT INTO orders SET ?', order);

        for (const item of cart) {
            const product = productMap.get(item.productId);
            const orderItem = { orderId: order.id, productId: item.productId, quantity: item.quantity, priceAtOrder: product.price };
            await conn.query('INSERT INTO order_items SET ?', orderItem);
        }

        // Tedarikçi bazında faturalar oluştur
        const supplierTotals = new Map();
        for (const item of cart) {
            const product = productMap.get(item.productId);
            const supplierId = product.supplierId;
            const itemTotal = product.price * item.quantity;
            
            if (supplierTotals.has(supplierId)) {
                supplierTotals.set(supplierId, supplierTotals.get(supplierId) + itemTotal);
            } else {
                supplierTotals.set(supplierId, itemTotal);
            }
        }

        // Her tedarikçi için fatura ve muhasebe kaydı oluştur
        for (const [supplierId, amount] of supplierTotals) {
            // Fatura oluştur
            const invoice = {
                id: uuidv4(),
                companyId,
                supplierId,
                orderId: order.id,
                description: `Sipariş #${order.id.substring(0, 8)} için fatura`,
                amount,
                status: 'Bekliyor',
                createdAt: new Date(),
                dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 gün sonra
            };
            await conn.query('INSERT INTO invoices SET ?', invoice);

            // Muhasebe kaydı oluştur
            const [supplierRows] = await conn.query('SELECT companyName, name FROM users WHERE id = ?', [supplierId]);
            const supplierName = supplierRows[0]?.companyName || supplierRows[0]?.name || 'Bilinmeyen Tedarikçi';
            
            const accountingRecord = {
                id: uuidv4(),
                companyId,
                type: 'Gider',
                description: `${supplierName} - Sipariş #${order.id.substring(0, 8)}`,
                amount,
                date: new Date(),
                relatedInvoiceId: invoice.id
            };
            await conn.query('INSERT INTO accounting_records SET ?', accountingRecord);
        }

        await conn.commit();
        return { status: 201, data: order };
    } catch (err) {
        await conn.rollback();
        throw err; // Hatanın ana error handler'a gitmesini sağla
    }
}));
app.put('/api/orders/:id/status', (req, res) => handleRequest(res, async (conn) => {
    await conn.query('UPDATE orders SET status = ? WHERE id = ?', [req.body.status, req.params.id]);
    const [rows] = await conn.query('SELECT * FROM orders WHERE id = ?', [req.params.id]);
    return { data: rows[0] };
}));

// Proje
app.post('/api/projects', (req, res) => handleRequest(res, async (conn) => {
    const { name, companyId, assignedUserIds, supplierIds, productIds } = req.body;
    const projectId = uuidv4();
    await conn.beginTransaction();
    try {
        await conn.query('INSERT INTO projects (id, name, companyId) VALUES (?, ?, ?)', [projectId, name, companyId]);
        if (assignedUserIds?.length) for (const userId of assignedUserIds) await conn.query('INSERT INTO project_users (projectId, userId) VALUES (?, ?)', [projectId, userId]);
        if (supplierIds?.length) for (const supplierId of supplierIds) await conn.query('INSERT INTO project_suppliers (projectId, supplierId) VALUES (?, ?)', [projectId, supplierId]);
        if (productIds?.length) for (const productId of productIds) await conn.query('INSERT INTO project_products (projectId, productId) VALUES (?, ?)', [projectId, productId]);
        await conn.commit();
        return { status: 201, data: { id: projectId, ...req.body } };
    } catch (err) {
        await conn.rollback();
        throw err;
    }
}));
app.put('/api/projects/:id', (req, res) => handleRequest(res, async (conn) => {
    const { name, assignedUserIds, supplierIds, productIds } = req.body;
    const projectId = req.params.id;
    await conn.beginTransaction();
    try {
        await conn.query('UPDATE projects SET name = ? WHERE id = ?', [name, projectId]);
        // Önceki ilişkileri temizle
        await conn.query('DELETE FROM project_users WHERE projectId = ?', [projectId]);
        await conn.query('DELETE FROM project_suppliers WHERE projectId = ?', [projectId]);
        await conn.query('DELETE FROM project_products WHERE projectId = ?', [projectId]);
        // Yeni ilişkileri ekle
        if (assignedUserIds?.length) for (const userId of assignedUserIds) await conn.query('INSERT INTO project_users (projectId, userId) VALUES (?, ?)', [projectId, userId]);
        if (supplierIds?.length) for (const supplierId of supplierIds) await conn.query('INSERT INTO project_suppliers (projectId, supplierId) VALUES (?, ?)', [projectId, supplierId]);
        if (productIds?.length) for (const productId of productIds) await conn.query('INSERT INTO project_products (projectId, productId) VALUES (?, ?)', [projectId, productId]);
        await conn.commit();
        const [rows] = await conn.query('SELECT * FROM projects WHERE id = ?', [projectId]);
        return rows[0];
    } catch (err) {
        await conn.rollback();
        throw err;
    }
}));


// Şirket
app.post('/api/companies', (req, res) => handleRequest(res, async (conn) => {
    const company = { id: uuidv4(), ...req.body };
    await conn.query('INSERT INTO companies SET ?', company);
    return { status: 201, data: company };
}));

// Fatura
app.post('/api/invoices', (req, res) => handleRequest(res, async (conn) => {
    const { companyId, supplierId, ...invoiceData } = req.body;
    
    if (!companyId || !supplierId) {
        return { status: 400, data: { message: "Şirket ID'si ve tedarikçi ID'si gereklidir." } };
    }
    
    const invoice = { id: uuidv4(), companyId, supplierId, status: 'Bekliyor', createdAt: new Date(), ...invoiceData };
    await conn.query('INSERT INTO invoices SET ?', invoice);
    
    // Tedarikçi adını al
    const [supplierRows] = await conn.query('SELECT companyName, name FROM users WHERE id = ?', [supplierId]);
    const supplierName = supplierRows[0]?.companyName || supplierRows[0]?.name || 'Bilinmeyen Tedarikçi';
    
    // Muhasebe kaydı da oluştur
    const record = { 
        id: uuidv4(), 
        companyId, 
        type: 'Gider', 
        description: `Fatura: ${invoice.description || supplierName}`, 
        amount: invoice.amount, 
        relatedInvoiceId: invoice.id, 
        date: new Date() 
    };
    await conn.query('INSERT INTO accounting_records SET ?', record);

    return { status: 201, data: invoice };
}));
app.delete('/api/invoices/:id', (req, res) => handleRequest(res, async (conn) => {
    await conn.query('DELETE FROM invoices WHERE id = ?', [req.params.id]);
    return { status: 204, data: null };
}));
app.put('/api/invoices/:id/status', (req, res) => handleRequest(res, async (conn) => {
    const { status } = req.body;
    await conn.query('UPDATE invoices SET status = ? WHERE id = ?', [status, req.params.id]);
    const [rows] = await conn.query('SELECT * FROM invoices WHERE id = ?', [req.params.id]);
    return { data: rows[0] };
}));

// Envanter
app.post('/api/inventory/adjust', (req, res) => handleRequest(res, async (conn) => {
    const adjustedBy = 'specialist-user-1'; // Token'dan alınmalı
    const adjustment = { id: uuidv4(), adjustedBy, createdAt: new Date(), ...req.body };
    await conn.query('INSERT INTO inventory_adjustments SET ?', adjustment);
    return { status: 201, data: adjustment };
}));

// Muhasebe
app.post('/api/accounting', (req, res) => handleRequest(res, async (conn) => {
    const { companyId, ...recordData } = req.body;
    
    if (!companyId) {
        return { status: 400, data: { message: "Şirket ID'si gereklidir." } };
    }
    
    const record = { id: uuidv4(), companyId, date: new Date(), ...recordData };
    await conn.query('INSERT INTO accounting_records SET ?', record);
    return { status: 201, data: record };
}));


// --- Sunucuyu Başlat ---
app.listen(port, () => {
    console.log(`Backend sunucusu http://localhost:${port} adresinde çalışıyor`);
});
