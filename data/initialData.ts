import { User, Product, Order, Project, Company, Invoice, AccountingRecord, InventoryAdjustment } from '../types';
import { Role, OrderStatus, InvoiceStatus, AccountingRecordType } from '../constants';

export const initialCompanies: Company[] = [
    { id: 'company-1', name: 'Ana Merkez A.Ş.', address: 'Teknopark Binası, Kat: 5, No: 25', city: 'İstanbul', country: 'Türkiye', taxNumber: '9876543210', phone: '0216 123 45 67' },
    { id: 'company-2', name: 'Anadolu Lojistik', address: 'Organize Sanayi, 1. Cadde', city: 'Ankara', country: 'Türkiye', taxNumber: '1122334455', phone: '0312 987 65 43' },
];

export const initialUsers: User[] = [
  { id: 'admin-user-1', name: 'Admin User', email: 'admin@example.com', password: '123', role: Role.Admin },
  { id: 'yonetici-user-1', name: 'Ayşe Yılmaz', email: 'yonetici@example.com', password: '123', role: Role.Yonetici, companyId: 'company-1' },
  { id: 'supplier-user-1', name: 'Ahmet Çelik', email: 'supplier1@example.com', password: '123', role: Role.Supplier, onboardingCompanyId: 'company-1', companyName: 'Tedarikçi Firma A.Ş.', taxNumber: '1234567890', address: 'Sanayi Mah. Teknoloji Cad. No:1, İstanbul', phone: '0212 555 1122' },
  { id: 'supplier-user-2', name: 'Fatma Öztürk', email: 'supplier2@example.com', password: '123', role: Role.Supplier, onboardingCompanyId: 'company-1', companyName: 'Global Tedarik Ltd.', taxNumber: '0987654321', address: 'Organize Sanayi Bölgesi, No:15, Bursa', phone: '0224 555 3344' },
  { 
    id: 'specialist-user-1', 
    name: 'Ali Veli', 
    email: 'specialist1@example.com', 
    password: '123', 
    role: Role.PurchasingSpecialist, 
    projectIds: ['project-1', 'project-2'], 
    companyId: 'company-1', 
    title: 'Kıdemli Satın Alma Uzmanı',
    hireDate: '2021-03-15',
    skills: ['Sözleşme Yönetimi', 'Pazar Araştırması', 'Maliyet Analizi', 'Stratejik Planlama'] 
  },
  { 
    id: 'specialist-user-2', 
    name: 'Zeynep Kaya', 
    email: 'specialist2@example.com', 
    password: '123', 
    role: Role.PurchasingSpecialist, 
    projectIds: [], 
    companyId: 'company-1', 
    title: 'Satın Alma Uzmanı',
    hireDate: '2023-08-01',
    skills: ['Veri Girişi', 'Tedarikçi İlişkileri']
  },
];

export const initialProducts: Product[] = [
  { id: 'product-1', name: 'Organik Elma (kg)', description: 'Dalından taze toplanmış, sulu ve tatlı organik elmalar.', category: 'Meyve', price: 15.99, stock: 150, stockThreshold: 20, supplierId: 'supplier-user-1', imageUrl: 'https://placehold.co/600x400/a8e6cf/333333?text=Elma' },
  { id: 'product-2', name: 'Günlük Taze Süt (1L)', description: 'Doğal ortamında beslenen ineklerden günlük taze süt.', category: 'Süt Ürünleri', price: 25.50, stock: 80, stockThreshold: 15, supplierId: 'supplier-user-1', imageUrl: 'https://placehold.co/600x400/dcedc1/333333?text=Süt' },
  { id: 'product-3', name: 'Tam Buğday Ekmeği', description: 'Ekşi mayalı, besleyici tam buğday ekmeği.', category: 'Fırın Ürünleri', price: 30.00, stock: 9, stockThreshold: 10, supplierId: 'supplier-user-1', imageUrl: 'https://placehold.co/600x400/ffd3b6/333333?text=Ekmek' },
  { id: 'product-4', name: 'Endüstriyel Cıvata (100 Adet)', description: 'M-16 Paslanmaz Çelik Endüstriyel Cıvata Paketi.', category: 'Hırdavat', price: 250.00, stock: 500, stockThreshold: 50, supplierId: 'supplier-user-2', imageUrl: 'https://placehold.co/600x400/ffaaa5/333333?text=Cıvata' },
  { id: 'product-5', name: 'Hidrolik Yağ (20L)', description: 'Yüksek performanslı hidrolik sistem yağı.', category: 'Endüstriyel Yağ', price: 850.00, stock: 40, stockThreshold: 10, supplierId: 'supplier-user-2', imageUrl: 'https://placehold.co/600x400/ff8b94/333333?text=Yağ' },
];

export const initialProjects: Project[] = [
    { id: 'project-1', name: 'Alfa Projesi', companyId: 'company-1', assignedUserIds: ['specialist-user-1'], supplierIds: ['supplier-user-1'], productIds: ['product-1', 'product-2', 'product-3'] },
    { id: 'project-2', name: 'Beta Projesi', companyId: 'company-1', assignedUserIds: ['specialist-user-1'], supplierIds: ['supplier-user-2'], productIds: ['product-4', 'product-5'] }
];

const productMap = new Map(initialProducts.map(p => [p.id, p]));

export const initialOrders: Order[] = [
    { 
        id: 'order-1', 
        customerId: 'specialist-user-1',
        companyId: 'company-1',
        projectId: 'project-1',
        items: [
            { product: productMap.get('product-1')!, quantity: 20 },
            { product: productMap.get('product-3')!, quantity: 10 }
        ],
        totalAmount: (15.99 * 20) + (30.00 * 10),
        status: OrderStatus.Delivered,
        createdAt: new Date(new Date().setDate(new Date().getDate() - 5))
    }
];

export const initialInvoices: Invoice[] = [];
export const initialAccountingRecords: AccountingRecord[] = [];
export const initialInventoryAdjustments: InventoryAdjustment[] = [];