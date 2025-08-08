import { User, Product, Order, Project, CartItem, Company, InventoryAdjustment, Invoice, AccountingRecord } from '../types';
import { OrderStatus, InvoiceStatus } from '../constants';

const API_BASE_URL = '/api'; // Gerçek backend URL'si için yer tutucu

/**
 * Fetch isteklerini, JSON ayrıştırmayı ve hata yönetimini merkezi olarak ele alan yardımcı fonksiyon.
 * @param endpoint İstek yapılacak API endpoint'i (örn: /users)
 * @param options Standart fetch options objesi (method, body, headers vb.)
 * @returns API'den dönen JSON verisi
 */
async function fetchWrapper<T>(endpoint: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
      // Gerçek bir uygulamada, burada 'Authorization' başlığı ile bir token gönderilir.
      // 'Authorization': `Bearer ${sessionStorage.getItem('authToken')}` 
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ message: 'Bilinmeyen bir sunucu hatası oluştu.' }));
    throw new Error(errorData.message || `HTTP Hatası! Durum: ${response.status}`);
  }

  // DELETE gibi içerik dönmeyen (204 No Content) metodlar için
  if (response.status === 204) {
    return null as T;
  }

  return response.json();
}

// --- OTURUM YÖNETİMİ ---
export const login = (email: string, password: string): Promise<User> => {
  return fetchWrapper<User>('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
};

// --- VERİ ÇEKME (GET) ---
export const getDataBundle = (): Promise<{
  users: User[]; products: Product[]; projects: Project[]; companies: Company[];
  orders: Order[]; inventoryAdjustments: InventoryAdjustment[]; invoices: Invoice[]; accountingRecords: AccountingRecord[];
}> => fetchWrapper('/data/bundle');

// --- VERİ GÜNCELLEME (MUTATIONS) ---

// Kullanıcı İşlemleri
export const addUser = (user: Omit<User, 'id'>) => fetchWrapper<User>('/users', { method: 'POST', body: JSON.stringify(user) });
export const removeUser = (userId: string) => fetchWrapper<void>(`/users/${userId}`, { method: 'DELETE' });
export const updateUser = (userId: string, data: Partial<User>) => fetchWrapper<User>(`/users/${userId}`, { method: 'PUT', body: JSON.stringify(data) });
export const updateUserCompany = (userId: string, companyId: string) => updateUser(userId, { companyId });

// Ürün İşlemleri
export const addProduct = (product: Omit<Product, 'id'>) => fetchWrapper<Product>('/products', { method: 'POST', body: JSON.stringify(product) });
export const updateProduct = (productId: string, data: Partial<Product>) => fetchWrapper<Product>(`/products/${productId}`, { method: 'PUT', body: JSON.stringify(data) });
export const removeProduct = (productId: string) => fetchWrapper<void>(`/products/${productId}`, { method: 'DELETE' });

// Sipariş İşlemleri
export const updateOrderStatus = (orderId: string, status: OrderStatus) => fetchWrapper<Order>(`/orders/${orderId}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
export const placeOrder = (cart: CartItem[], activeProjectId: string, customerId: string, companyId: string) => fetchWrapper<Order>('/orders', { method: 'POST', body: JSON.stringify({ cart, projectId: activeProjectId, customerId, companyId }) });

// Proje İşlemleri
export const addProject = (project: Omit<Project, 'id'>) => fetchWrapper<Project>('/projects', { method: 'POST', body: JSON.stringify(project) });
export const updateProject = (projectId: string, data: Partial<Project>) => fetchWrapper<Project>(`/projects/${projectId}`, { method: 'PUT', body: JSON.stringify(data) });

// Şirket İşlemleri
export const addCompany = (company: Omit<Company, 'id'>) => fetchWrapper<Company>('/companies', { method: 'POST', body: JSON.stringify(company) });

// Envanter İşlemleri
export const addInventoryAdjustment = (adjustment: Omit<InventoryAdjustment, 'id' | 'createdAt' | 'adjustedBy'>) => fetchWrapper<InventoryAdjustment>('/inventory/adjust', { method: 'POST', body: JSON.stringify(adjustment) });

// Fatura İşlemleri
export const addInvoice = (invoice: Omit<Invoice, 'id'|'createdAt'|'status'>) => fetchWrapper<Invoice>('/invoices', { method: 'POST', body: JSON.stringify(invoice) });
export const updateInvoiceStatus = (invoiceId: string, status: InvoiceStatus) => fetchWrapper<Invoice>(`/invoices/${invoiceId}/status`, { method: 'PUT', body: JSON.stringify({ status }) });
export const deleteInvoice = (invoiceId: string) => fetchWrapper<void>(`/invoices/${invoiceId}`, { method: 'DELETE' });

// Muhasebe İşlemleri
export const addAccountingRecord = (record: Omit<AccountingRecord, 'id'|'date'>) => fetchWrapper<AccountingRecord>('/accounting', { method: 'POST', body: JSON.stringify(record) });