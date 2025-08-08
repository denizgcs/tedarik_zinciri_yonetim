import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { User, Product, Order, Project, CartItem, Company, InventoryAdjustment, Invoice, AccountingRecord } from '../types';
import { Role, OrderStatus, InvoiceStatus } from '../constants';
import * as api from '../services/mockApiService'; // Gerçek API kullanıyoruz

// --- TYPE DEFINITION ---
export interface DataContextType {
  // State
  users: User[];
  products: Product[];
  orders: Order[];
  projects: Project[];
  companies: Company[];
  inventoryAdjustments: InventoryAdjustment[];
  invoices: Invoice[];
  accountingRecords: AccountingRecord[];
  authUser: User | null;
  cart: CartItem[];
  activeProjectId: string | null;
  isLoading: boolean;
  error: string | null;

  // Methods
  login: (email: string, password: string) => Promise<User | null>;
  logout: () => void;
  addUser: (user: Omit<User, 'id'>) => Promise<void>;
  removeUser: (userId: string) => Promise<void>;
  updateUser: (userId: string, data: Partial<User>) => Promise<void>;
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>;
  addProduct: (product: Omit<Product, 'id'>, supplierId?: string) => Promise<void>;
  updateProduct: (productId: string, data: Partial<Product>) => Promise<void>;
  removeProduct: (productId: string) => Promise<void>;
  addProject: (project: Omit<Project, 'id'>) => Promise<void>;
  updateProject: (projectId: string, data: Partial<Project>) => Promise<void>;
  addCompany: (company: Omit<Company, 'id'>) => Promise<void>;
  updateUserCompany: (userId: string, companyId: string) => Promise<void>;
  addToCart: (productId: string) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  placeOrder: () => Promise<void>;
  setActiveProjectId: (projectId: string) => void;
  addInventoryAdjustment: (adjustment: Omit<InventoryAdjustment, 'id' | 'createdAt' | 'adjustedBy'>) => Promise<void>;
  addInvoice: (invoice: Omit<Invoice, 'id'|'companyId'|'createdAt'|'status'>) => Promise<void>;
  updateInvoiceStatus: (invoiceId: string, status: InvoiceStatus) => Promise<void>;
  deleteInvoice: (invoiceId: string) => Promise<void>;
  addAccountingRecord: (record: Omit<AccountingRecord, 'id'|'companyId'|'date'>) => Promise<void>;
}

// --- CONTEXT CREATION ---
export const DataContext = createContext<DataContextType | undefined>(undefined);

// --- DATA PROVIDER COMPONENT ---
export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // State
  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [companies, setCompanies] = useState<Company[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [inventoryAdjustments, setInventoryAdjustments] = useState<InventoryAdjustment[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [accountingRecords, setAccountingRecords] = useState<AccountingRecord[]>([]);
  
  // Auth & UI State
  const [authUser, setAuthUser] = useState<User | null>(() => {
    try {
      const storedUser = sessionStorage.getItem('authUser');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  });
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeProjectId, setActiveProjectIdState] = useState<string | null>(null);

  // --- DATA FETCHING ---
  const fetchAllData = async () => {
    try {
      setError(null);
      const data = await api.getDataBundle();
      setUsers(data.users);
      setProducts(data.products.map(p => ({...p, price: Number(p.price) }))); // Ensure price is number
      setProjects(data.projects);
      setCompanies(data.companies);
      setOrders(data.orders.map(o => ({ ...o, createdAt: new Date(o.createdAt), totalAmount: Number(o.totalAmount) })));
      setInventoryAdjustments(data.inventoryAdjustments.map(i => ({ ...i, createdAt: new Date(i.createdAt) })));
      setInvoices(data.invoices.map(i => ({ ...i, createdAt: new Date(i.createdAt), dueDate: new Date(i.dueDate), amount: Number(i.amount) })));
      setAccountingRecords(data.accountingRecords.map(r => ({ ...r, date: new Date(r.date), amount: Number(r.amount) })));
    } catch (e: any) {
      setError(e.message || "Veri yüklenirken bir hata oluştu.");
      logout(); // Log out on data loading error
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch data on initial load if a user is logged in from session
  useEffect(() => {
    if (authUser) {
      setIsLoading(true);
      fetchAllData();
    } else {
      setIsLoading(false);
    }
  }, []); // Run only once on component mount

  // --- AUTH METHODS ---
  const login = async (email: string, password: string): Promise<User | null> => {
    try {
      setIsLoading(true);
      const user = await api.login(email, password);
      sessionStorage.setItem('authUser', JSON.stringify(user));
      setAuthUser(user);
      await fetchAllData(); // Fetch all data after successful login
      if (user.role === Role.PurchasingSpecialist) {
        setActiveProjectIdState(user.projectIds?.[0] || null);
      } else {
        setCart([]);
        setActiveProjectIdState(null);
      }
      return user;
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
      return null;
    }
  };

  const logout = () => {
    sessionStorage.removeItem('authUser');
    setAuthUser(null);
    setActiveProjectIdState(null);
    setCart([]);
    // Clear all data
    setUsers([]); setProducts([]); setProjects([]); setCompanies([]);
    setOrders([]); setInventoryAdjustments([]); setInvoices([]); setAccountingRecords([]);
  };

  // --- DATA MUTATION METHODS ---
  const handleApiCall = async (apiCall: Promise<any>) => {
    try {
      await apiCall;
      await fetchAllData(); // Refetch all data to ensure consistency
    } catch (e: any) {
      setError(e.message);
      console.error("API call failed:", e);
    }
  };

  const addUser = (user: Omit<User, 'id'>) => handleApiCall(api.addUser(user));
  const removeUser = (userId: string) => handleApiCall(api.removeUser(userId));
  const updateUser = async (userId: string, data: Partial<User>) => {
    try {
      const updatedUser = await api.updateUser(userId, data);
      await fetchAllData();
      if (authUser?.id === userId) {
        setAuthUser(updatedUser);
        sessionStorage.setItem('authUser', JSON.stringify(updatedUser));
      }
    } catch (e: any) {
      setError(e.message);
    }
  };
  const addProduct = (product: Omit<Product, 'id'>, supplierId?: string) => {
    const productWithSupplier = { 
      ...product, 
      supplierId: supplierId || authUser?.id || '' 
    };
    return handleApiCall(api.addProduct(productWithSupplier));
  };
  const updateProduct = (productId: string, data: Partial<Product>) => handleApiCall(api.updateProduct(productId, data));
  const removeProduct = (productId: string) => handleApiCall(api.removeProduct(productId));
  const updateOrderStatus = (orderId: string, status: OrderStatus) => handleApiCall(api.updateOrderStatus(orderId, status));
  const updateUserCompany = (userId: string, companyId: string) => handleApiCall(api.updateUserCompany(userId, companyId));
  const addProject = (project: Omit<Project, 'id'>) => handleApiCall(api.addProject(project));
  const updateProject = (projectId: string, data: Partial<Project>) => handleApiCall(api.updateProject(projectId, data));
  const addCompany = (company: Omit<Company, 'id'>) => handleApiCall(api.addCompany(company));
  const addInventoryAdjustment = (adjustment: Omit<InventoryAdjustment, 'id' | 'createdAt' | 'adjustedBy'>) => handleApiCall(api.addInventoryAdjustment(adjustment));
  const addInvoice = (invoice: Omit<Invoice, 'id'|'companyId'|'createdAt'|'status'>) => {
    if (!authUser?.companyId) {
      throw new Error('Şirket bilgisi bulunamadı');
    }
    const invoiceWithCompany = { ...invoice, companyId: authUser.companyId };
    return handleApiCall(api.addInvoice(invoiceWithCompany));
  };
  const updateInvoiceStatus = (invoiceId: string, status: InvoiceStatus) => handleApiCall(api.updateInvoiceStatus(invoiceId, status));
  const deleteInvoice = (invoiceId: string) => handleApiCall(api.deleteInvoice(invoiceId));
  const addAccountingRecord = (record: Omit<AccountingRecord, 'id'|'companyId'|'date'>) => {
    if (!authUser?.companyId) {
      throw new Error('Şirket bilgisi bulunamadı');
    }
    const recordWithCompany = { ...record, companyId: authUser.companyId };
    return handleApiCall(api.addAccountingRecord(recordWithCompany));
  };

  // --- Client-Side State Management ---
  const placeOrder = async () => {
    if (!authUser || !authUser.companyId || cart.length === 0 || !activeProjectId) return;
    await handleApiCall(api.placeOrder(cart, activeProjectId, authUser.id, authUser.companyId));
    setCart([]);
  };

  const addToCart = (productId: string) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.productId === productId);
      if (existingItem) {
        return prevCart.map(item => item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prevCart, { productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => setCart(prevCart => prevCart.filter(item => item.productId !== productId));

  const updateCartQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prevCart => prevCart.map(item => (item.productId === productId ? { ...item, quantity } : item)));
  };

  const setActiveProjectId = (projectId: string) => {
    if (authUser?.projectIds?.includes(projectId)) {
      setActiveProjectIdState(projectId);
    }
  };

  const value: DataContextType = {
    users, products, orders, projects, companies, inventoryAdjustments, invoices, accountingRecords,
    authUser, cart, activeProjectId, isLoading, error,
    login, logout, addUser, removeUser, updateUser, updateOrderStatus,
    addProduct, updateProduct, removeProduct, addProject, updateProject, addCompany,
    updateUserCompany, addToCart, removeFromCart, updateCartQuantity, placeOrder,
    setActiveProjectId, addInventoryAdjustment, addInvoice, updateInvoiceStatus,
    deleteInvoice, addAccountingRecord
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
};
