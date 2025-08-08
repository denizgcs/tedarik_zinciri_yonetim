import { User, Product, Order, Project, CartItem, Company, InventoryAdjustment, Invoice, AccountingRecord } from '../types';
import { Role, OrderStatus, InvoiceStatus, AccountingRecordType } from '../constants';
import { initialUsers, initialProducts, initialProjects, initialCompanies, initialOrders, initialInvoices, initialAccountingRecords, initialInventoryAdjustments } from '../data/initialData';

// Simüle edilmiş gecikme
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

// --- OTURUM YÖNETİMİ ---
export const login = async (email: string, password: string): Promise<User> => {
  await delay(500); // API çağrısını simüle et
  
  const user = initialUsers.find(u => u.email === email && u.password === password);
  if (!user) {
    throw new Error('Geçersiz e-posta veya şifre.');
  }
  
  // Şifreyi güvenlik için kaldır
  const { password: _, ...userWithoutPassword } = user;
  return userWithoutPassword as User;
};

// --- VERİ ÇEKME (GET) ---
export const getDataBundle = async (): Promise<{
  users: User[]; products: Product[]; projects: Project[]; companies: Company[];
  orders: Order[]; inventoryAdjustments: InventoryAdjustment[]; invoices: Invoice[]; accountingRecords: AccountingRecord[];
}> => {
  await delay(300);
  
  return {
    users: initialUsers.map(({ password, ...user }) => user as User),
    products: initialProducts,
    projects: initialProjects,
    companies: initialCompanies,
    orders: initialOrders,
    inventoryAdjustments: initialInventoryAdjustments,
    invoices: initialInvoices,
    accountingRecords: initialAccountingRecords
  };
};

// --- VERİ GÜNCELLEME (MUTATIONS) ---
// Şimdilik basit mock implementasyonlar

export const addUser = async (user: Omit<User, 'id'>): Promise<User> => {
  await delay(300);
  return { id: 'mock-id', ...user } as User;
};

export const removeUser = async (userId: string): Promise<void> => {
  await delay(300);
};

export const updateUser = async (userId: string, data: Partial<User>): Promise<User> => {
  await delay(300);
  return { id: userId, ...data } as User;
};

export const updateUserCompany = async (userId: string, companyId: string): Promise<User> => {
  return updateUser(userId, { companyId });
};

export const addProduct = async (product: Omit<Product, 'id' | 'supplierId'>): Promise<Product> => {
  await delay(300);
  return { id: 'mock-product-id', supplierId: 'mock-supplier', ...product } as Product;
};

export const updateProduct = async (productId: string, data: Partial<Product>): Promise<Product> => {
  await delay(300);
  return { id: productId, ...data } as Product;
};

export const removeProduct = async (productId: string): Promise<void> => {
  await delay(300);
};

export const updateOrderStatus = async (orderId: string, status: OrderStatus): Promise<Order> => {
  await delay(300);
  const order = initialOrders.find(o => o.id === orderId);
  return { ...order!, status };
};

export const placeOrder = async (cart: CartItem[], activeProjectId: string): Promise<Order> => {
  await delay(500);
  const totalAmount = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  
  return {
    id: 'new-order-' + Date.now(),
    customerId: 'current-user',
    companyId: 'company-1',
    projectId: activeProjectId,
    items: cart,
    totalAmount,
    status: OrderStatus.Pending,
    createdAt: new Date()
  };
};

export const addProject = async (project: Omit<Project, 'id'>): Promise<Project> => {
  await delay(300);
  return { id: 'mock-project-id', ...project };
};

export const updateProject = async (projectId: string, data: Partial<Project>): Promise<Project> => {
  await delay(300);
  return { id: projectId, ...data } as Project;
};

export const addCompany = async (company: Omit<Company, 'id'>): Promise<Company> => {
  await delay(300);
  return { id: 'mock-company-id', ...company };
};

export const addInventoryAdjustment = async (adjustment: Omit<InventoryAdjustment, 'id' | 'createdAt' | 'adjustedBy'>): Promise<InventoryAdjustment> => {
  await delay(300);
  return {
    id: 'mock-adjustment-id',
    createdAt: new Date(),
    adjustedBy: 'current-user',
    ...adjustment
  };
};

export const addInvoice = async (invoice: Omit<Invoice, 'id'|'companyId'|'createdAt'|'status'>): Promise<Invoice> => {
  await delay(300);
  return {
    id: 'mock-invoice-id',
    companyId: 'company-1',
    createdAt: new Date(),
    status: InvoiceStatus.Pending,
    ...invoice
  };
};

export const updateInvoiceStatus = async (invoiceId: string, status: InvoiceStatus): Promise<Invoice> => {
  await delay(300);
  const invoice = initialInvoices.find(i => i.id === invoiceId);
  return { ...invoice!, status };
};

export const deleteInvoice = async (invoiceId: string): Promise<void> => {
  await delay(300);
};

export const addAccountingRecord = async (record: Omit<AccountingRecord, 'id'|'companyId'|'date'>): Promise<AccountingRecord> => {
  await delay(300);
  return {
    id: 'mock-record-id',
    companyId: 'company-1',
    date: new Date(),
    ...record
  };
};
