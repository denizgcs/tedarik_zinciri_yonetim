

import { Role, OrderStatus, InvoiceStatus, AccountingRecordType } from './constants';

export interface Company {
  id: string;
  name: string;
  address: string;
  city: string;
  country: string;
  taxNumber: string;
  phone: string;
}

export interface User {
  id:string;
  name: string;
  email: string;
  role: Role;
  password?: string;
  projectIds?: string[]; 
  companyId?: string; // Yonetici and PurchasingSpecialist must have this
  
  // Role-specific details
  title?: string; // For PurchasingSpecialist
  hireDate?: string; // For PurchasingSpecialist
  skills?: string[]; // For PurchasingSpecialist
  companyName?: string; // For Supplier
  taxNumber?: string; // For Supplier
  address?: string; // For Supplier
  phone?: string; // For Supplier
  onboardingCompanyId?: string; // For Suppliers, the company that onboarded them
}

export interface Project {
  id: string;
  name: string;
  companyId: string; // Every project belongs to a company
  assignedUserIds: string[];
  supplierIds: string[];
  productIds: string[];
}

export interface Product {
  id: string;
  name:string;
  description: string;
  category: string;
  price: number;
  stock: number;
  stockThreshold: number;
  supplierId: string;
  imageUrl: string;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface Order {
  id: string;
  customerId: string; 
  companyId: string; // To scope inventory
  projectId: string;
  items: {
    product: Product;
    quantity: number;
  }[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: Date;
}

export interface InventoryAdjustment {
  id: string;
  productId: string;
  projectId: string;
  quantity: number; // can be positive (add) or negative (subtract)
  reason: string;
  createdAt: Date;
  adjustedBy: string; // user id of the specialist
}

export interface Invoice {
  id: string;
  companyId: string; // The company that needs to pay
  supplierId: string; // The user who will be paid
  orderId?: string; // Optional: Link to the order that generated this
  description?: string; // Optional: For manual invoices
  amount: number;
  status: InvoiceStatus;
  createdAt: Date;
  dueDate: Date;
}

export interface AccountingRecord {
  id: string;
  companyId: string;
  type: AccountingRecordType;
  description: string;
  amount: number;
  date: Date;
  relatedInvoiceId?: string; // Optional link to the invoice that generated this
}