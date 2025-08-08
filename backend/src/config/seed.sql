-- Bu betik, 'supply_chain_db' veritabanını başlangıç verileriyle doldurur.
-- Veritabanınızda 'schema.sql' betiğinin daha önce çalıştırıldığından emin olun.
USE supply_chain_db;

-- Mevcut verileri temizle (betiğin tekrar tekrar çalıştırılabilmesi için)
DELETE FROM project_products;
DELETE FROM project_suppliers;
DELETE FROM project_users;
DELETE FROM order_items;
DELETE FROM orders;
DELETE FROM invoices;
DELETE FROM inventory_adjustments;
DELETE FROM accounting_records;
DELETE FROM products;
DELETE FROM projects;
DELETE FROM users;
DELETE FROM companies;


-- Şirketler
INSERT INTO companies (id, name, address, city, country, taxNumber, phone) VALUES
('company-1', 'Ana Merkez A.Ş.', 'Teknopark Binası, Kat: 5, No: 25', 'İstanbul', 'Türkiye', '9876543210', '0216 123 45 67'),
('company-2', 'Anadolu Lojistik', 'Organize Sanayi, 1. Cadde', 'Ankara', 'Türkiye', '1122334455', '0312 987 65 43');

-- Kullanıcılar (Şifreler '123' olarak ayarlanmıştır)
INSERT INTO users (id, name, email, password, role) VALUES ('admin-user-1', 'Admin User', 'admin@example.com', '123', 'Admin');
INSERT INTO users (id, name, email, password, role, companyId) VALUES ('yonetici-user-1', 'Ayşe Yılmaz', 'yonetici@example.com', '123', 'Yönetici', 'company-1');
INSERT INTO users (id, name, email, password, role, onboardingCompanyId, companyName, taxNumber, address, phone) VALUES ('supplier-user-1', 'Ahmet Çelik', 'supplier1@example.com', '123', 'Tedarikçi', 'company-1', 'Tedarikçi Firma A.Ş.', '1234567890', 'Sanayi Mah. Teknoloji Cad. No:1, İstanbul', '0212 555 1122');
INSERT INTO users (id, name, email, password, role, onboardingCompanyId, companyName, taxNumber, address, phone) VALUES ('supplier-user-2', 'Fatma Öztürk', 'supplier2@example.com', '123', 'Tedarikçi', 'company-1', 'Global Tedarik Ltd.', '0987654321', 'Organize Sanayi Bölgesi, No:15, Bursa', '0224 555 3344');
INSERT INTO users (id, name, email, password, role, companyId, title, hireDate, skills) VALUES ('specialist-user-1', 'Ali Veli', 'specialist1@example.com', '123', 'Satın Alma Uzmanı', 'company-1', 'Kıdemli Satın Alma Uzmanı', '2021-03-15', '["Sözleşme Yönetimi", "Pazar Araştırması", "Maliyet Analizi", "Stratejik Planlama"]');
INSERT INTO users (id, name, email, password, role, companyId, title, hireDate, skills) VALUES ('specialist-user-2', 'Zeynep Kaya', 'specialist2@example.com', '123', 'Satın Alma Uzmanı', 'company-1', 'Satın Alma Uzmanı', '2023-08-01', '["Veri Girişi", "Tedarikçi İlişkileri"]');

-- Ürünler
INSERT INTO products (id, name, description, category, price, stock, stockThreshold, supplierId, imageUrl) VALUES
('product-1', 'Organik Elma (kg)', 'Dalından taze toplanmış, sulu ve tatlı organik elmalar.', 'Meyve', 15.99, 150, 20, 'supplier-user-1', 'https://placehold.co/600x400/a8e6cf/333333?text=Elma'),
('product-2', 'Günlük Taze Süt (1L)', 'Doğal ortamında beslenen ineklerden günlük taze süt.', 'Süt Ürünleri', 25.50, 80, 15, 'supplier-user-1', 'https://placehold.co/600x400/dcedc1/333333?text=Süt'),
('product-3', 'Tam Buğday Ekmeği', 'Ekşi mayalı, besleyici tam buğday ekmeği.', 'Fırın Ürünleri', 30.00, 9, 10, 'supplier-user-1', 'https://placehold.co/600x400/ffd3b6/333333?text=Ekmek'),
('product-4', 'Endüstriyel Cıvata (100 Adet)', 'M-16 Paslanmaz Çelik Endüstriyel Cıvata Paketi.', 'Hırdavat', 250.00, 500, 50, 'supplier-user-2', 'https://placehold.co/600x400/ffaaa5/333333?text=Cıvata'),
('product-5', 'Hidrolik Yağ (20L)', 'Yüksek performanslı hidrolik sistem yağı.', 'Endüstriyel Yağ', 850.00, 40, 10, 'supplier-user-2', 'https://placehold.co/600x400/ff8b94/333333?text=Yağ');

-- Projeler
INSERT INTO projects (id, name, companyId) VALUES
('project-1', 'Alfa Projesi', 'company-1'),
('project-2', 'Beta Projesi', 'company-1');

-- Proje ve Kullanıcı İlişkileri
INSERT INTO project_users (projectId, userId) VALUES
('project-1', 'specialist-user-1'),
('project-2', 'specialist-user-1');

-- Proje ve Tedarikçi İlişkileri
INSERT INTO project_suppliers (projectId, supplierId) VALUES
('project-1', 'supplier-user-1'),
('project-2', 'supplier-user-2');

-- Proje ve Ürün İlişkileri
INSERT INTO project_products (projectId, productId) VALUES
('project-1', 'product-1'),
('project-1', 'product-2'),
('project-1', 'product-3'),
('project-2', 'product-4'),
('project-2', 'product-5');

SELECT 'Başlangıç verileri başarıyla eklendi.' AS status;

