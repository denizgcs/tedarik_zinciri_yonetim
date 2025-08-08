
export enum Role {
  Admin = 'Admin',
  Yonetici = 'Yönetici',
  Supplier = 'Tedarikçi',
  PurchasingSpecialist = 'Satın Alma Uzmanı',
}

export enum OrderStatus {
  Pending = 'Beklemede',
  Confirmed = 'Onaylandı',
  Preparing = 'Hazırlanıyor',
  Shipped = 'Kargolandı',
  Delivered = 'Teslim Edildi',
  Cancelled = 'İptal Edildi',
}

export enum InvoiceStatus {
  Pending = 'Bekliyor',
  Paid = 'Ödendi',
  Overdue = 'Gecikti',
  Cancelled = 'İptal Edildi',
}

export enum AccountingRecordType {
  Income = 'Gelir',
  Expense = 'Gider',
}
