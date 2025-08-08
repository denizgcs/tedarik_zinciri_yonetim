
import React, { useState, useEffect, useMemo } from 'react';
import { X, Save } from 'lucide-react';
import { Invoice, User } from '../types';
import { useData } from '../hooks/useData';
import { Role } from '../constants';

interface InvoiceFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (invoice: Omit<Invoice, 'id'|'companyId'|'createdAt'|'status'>) => void;
}

const InvoiceFormModal: React.FC<InvoiceFormModalProps> = ({ isOpen, onClose, onSave }) => {
  const { users, authUser } = useData();

  const getInitialFormData = () => ({
    supplierId: '',
    description: '',
    amount: 0,
    dueDate: new Date(),
  });

  const [formData, setFormData] = useState(getInitialFormData());

  useEffect(() => {
    if (isOpen) {
      const initialData = getInitialFormData();
      // Pre-select first available supplier
      const firstSupplier = availableSuppliers[0];
      if (firstSupplier) {
        initialData.supplierId = firstSupplier.id;
      }
      setFormData(initialData);
    }
  }, [isOpen]);
  
  const availableSuppliers = useMemo(() => {
    if (!authUser || authUser.role !== Role.Yonetici || !authUser.companyId) return [];
    return users.filter(u => u.role === Role.Supplier && u.onboardingCompanyId === authUser.companyId);
  }, [users, authUser]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    
    if (name === 'dueDate') {
      setFormData(prev => ({ ...prev, [name]: new Date(value) }));
    } else {
      const isNumber = type === 'number';
      setFormData(prev => ({ ...prev, [name]: isNumber ? parseFloat(value) || 0 : value }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.supplierId || !formData.amount || !formData.dueDate) {
      alert('Lütfen tüm zorunlu alanları doldurun.');
      return;
    }
    // Casting away properties that will be set by the context
    const { orderId, ...invoiceData } = formData as any;
    onSave(invoiceData);
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4 animate-fade-in" onClick={onClose}>
      <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-lg animate-fade-in-down" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Yeni Fatura Oluştur</h2>
            <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700">
              <X className="w-6 h-6 text-slate-500" />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="supplierId" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Tedarikçi</label>
              <select id="supplierId" name="supplierId" value={formData.supplierId} onChange={handleChange} required className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600">
                <option value="" disabled>Tedarikçi Seçin...</option>
                {availableSuppliers.map(s => (
                  <option key={s.id} value={s.id}>{s.companyName || s.name}</option>
                ))}
              </select>
            </div>
            
             <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Açıklama (Opsiyonel)</label>
                <input type="text" id="description" name="description" value={formData.description} onChange={handleChange} placeholder="Örn: Danışmanlık Hizmeti" className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
             </div>

             <div className="grid grid-cols-2 gap-4">
               <div>
                  <label htmlFor="amount" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Tutar (₺)</label>
                  <input type="number" id="amount" name="amount" value={formData.amount} onChange={handleChange} required min="0.01" step="0.01" className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
                </div>
                <div>
                  <label htmlFor="dueDate" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Vade Tarihi</label>
                  <input type="date" id="dueDate" name="dueDate" value={formData.dueDate.toISOString().split('T')[0]} onChange={handleChange} required className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
                </div>
             </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300 dark:bg-slate-600 dark:text-slate-200 dark:hover:bg-slate-500 transition-colors">İptal</button>
            <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors flex items-center gap-2">
                <Save className="w-5 h-5"/>
                Faturayı Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InvoiceFormModal;