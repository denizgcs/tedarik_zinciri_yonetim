
import React, { useState, useEffect } from 'react';
import { X, Save, DollarSign, Package, AlertTriangle, FileText, Image, Box, Loader2 } from 'lucide-react';
import { Product } from '../types';

interface ProductFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: Omit<Product, 'id' | 'supplierId'>) => Promise<void>;
  productToEdit: Product | null;
}

const ProductFormModal: React.FC<ProductFormModalProps> = ({ isOpen, onClose, onSave, productToEdit }) => {
  const getInitialFormData = () => ({
    name: '',
    description: '',
    category: '',
    price: 0,
    stock: 0,
    stockThreshold: 10,
    imageUrl: '',
  });

  const [formData, setFormData] = useState(getInitialFormData());
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (productToEdit) {
      setFormData(productToEdit);
    } else {
      setFormData(getInitialFormData());
    }
  }, [productToEdit, isOpen]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    const isNumber = type === 'number';
    setFormData(prev => ({ ...prev, [name]: isNumber ? parseFloat(value) || 0 : value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if(isSaving) return;

    if (!formData.name || !formData.category || !formData.price) {
      alert('Lütfen tüm zorunlu alanları (Ürün Adı, Kategori, Fiyat) doldurun.');
      return;
    }
    if(!formData.imageUrl) {
        formData.imageUrl = `https://placehold.co/600x400/a8e6cf/333333?text=${encodeURIComponent(formData.name)}`;
    }
    
    setIsSaving(true);
    try {
      await onSave(formData);
      onClose();
    } catch(error) {
       console.error("Failed to save product", error);
       alert("Ürün kaydedilirken bir hata oluştu.");
    } finally {
      setIsSaving(false);
    }
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4 animate-fade-in" onClick={onClose}>
      <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl animate-fade-in-down" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">{productToEdit ? 'Ürünü Düzenle' : 'Yeni Ürün Oluştur'}</h2>
            <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700">
              <X className="w-6 h-6 text-slate-500" />
            </button>
          </div>

          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
               <div>
                 <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Ürün Adı</label>
                 <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
               </div>
               <div>
                 <label htmlFor="category" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Kategori</label>
                 <input type="text" id="category" name="category" value={formData.category} onChange={handleChange} required className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
               </div>
             </div>
             <div>
                <label htmlFor="description" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Açıklama</label>
                <textarea id="description" name="description" value={formData.description} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
             </div>
              <div>
                <label htmlFor="imageUrl" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Görsel URL</label>
                <input type="text" id="imageUrl" name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t dark:border-slate-700">
                <div>
                  <label htmlFor="price" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Fiyat (₺)</label>
                  <input type="number" id="price" name="price" value={formData.price} onChange={handleChange} required min="0" step="0.01" className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
                </div>
                 <div>
                  <label htmlFor="stock" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Ana Stok Adedi</label>
                  <input type="number" id="stock" name="stock" value={formData.stock} onChange={handleChange} required min="0" className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
                </div>
                <div>
                  <label htmlFor="stockThreshold" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Alarm Seviyesi</label>
                  <input type="number" id="stockThreshold" name="stockThreshold" value={formData.stockThreshold} onChange={handleChange} required min="0" className="mt-1 block w-full rounded-md border-slate-300 dark:bg-slate-700 dark:border-slate-600" />
                </div>
             </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300 dark:bg-slate-600 dark:text-slate-200 dark:hover:bg-slate-500 transition-colors">İptal</button>
            <button type="submit" disabled={isSaving} className="w-28 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 disabled:bg-primary-400 disabled:cursor-wait">
                {isSaving ? <Loader2 className="w-5 h-5 animate-spin"/> : <><Save className="w-5 h-5"/> Kaydet</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductFormModal;
