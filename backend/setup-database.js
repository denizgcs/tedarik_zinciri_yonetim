const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');
require('dotenv').config();

async function setupDatabase() {
    console.log('Veritabanı kurulumu başlatılıyor...');
    
    // Veritabanını oluşturmak için önce MySQL'e supply_chain_db olmadan bağlan
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || '',
        port: process.env.DB_PORT || 3306
    });

    try {
        // Veritabanını oluştur
        await connection.execute('CREATE DATABASE IF NOT EXISTS supply_chain_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci');
        console.log('✓ Veritabanı oluşturuldu veya zaten mevcut');
        
        // Veritabanına geç
        await connection.execute('USE supply_chain_db');
        
        // Schema dosyasını oku ve çalıştır
        const schemaPath = path.join(__dirname, 'src', 'config', 'schema.sql');
        const schemaSQL = fs.readFileSync(schemaPath, 'utf8');
        
        // SQL komutlarını noktalı virgül ile ayır ve çalıştır
        const statements = schemaSQL
            .split(';')
            .map(stmt => stmt.trim())
            .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));
            
        for (const statement of statements) {
            if (statement.includes('CREATE DATABASE') || statement.includes('USE supply_chain_db')) {
                continue; // Bu komutları zaten çalıştırdık
            }
            try {
                await connection.execute(statement);
                console.log('✓ Tablo oluşturuldu:', statement.substring(0, 50) + '...');
            } catch (err) {
                if (err.code === 'ER_TABLE_EXISTS_ERROR') {
                    console.log('- Tablo zaten mevcut:', statement.substring(0, 50) + '...');
                } else {
                    console.error('Hata:', err.message);
                }
            }
        }
        
        // Seed dosyasını kontrol et ve çalıştır
        const seedPath = path.join(__dirname, 'src', 'config', 'seed.sql');
        if (fs.existsSync(seedPath)) {
            console.log('Örnek veri ekleniyor...');
            const seedSQL = fs.readFileSync(seedPath, 'utf8');
            const seedStatements = seedSQL
                .split(';')
                .map(stmt => stmt.trim())
                .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));
                
            for (const statement of seedStatements) {
                try {
                    await connection.execute(statement);
                } catch (err) {
                    if (err.code === 'ER_DUP_ENTRY') {
                        console.log('- Veri zaten mevcut, atlanıyor...');
                    } else {
                        console.error('Seed hatası:', err.message);
                    }
                }
            }
            console.log('✓ Örnek veriler eklendi');
        }
        
        console.log('🎉 Veritabanı kurulumu tamamlandı!');
        
    } catch (error) {
        console.error('❌ Veritabanı kurulumu hatası:', error.message);
        
        if (error.code === 'ECONNREFUSED') {
            console.log('💡 MySQL sunucusu çalışmıyor olabilir. XAMPP Control Panel\'den MySQL\'i başlatın.');
        } else if (error.code === 'ER_ACCESS_DENIED_ERROR') {
            console.log('💡 MySQL erişim hatası. .env dosyasındaki DB_PASSWORD değerini kontrol edin.');
            console.log('   Yaygın şifreler: "root", "admin", "" (boş)');
        }
        
        process.exit(1);
    } finally {
        await connection.end();
    }
}

// Script çalıştırıldığında
if (require.main === module) {
    setupDatabase().catch(console.error);
}

module.exports = setupDatabase;
