
import React, { useState } from 'react';
import { X, Save, Plus, Minus } from 'lucide-react';
import { Product } from '../types';

interface InventoryAdjustmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (productId: string, quantity: number, reason: string) => void;
  product: Product | null;
  adjustmentType: 'add' | 'subtract';
}

const InventoryAdjustmentModal: React.FC<InventoryAdjustmentModalProps> = ({ isOpen, onClose, onSave, product, adjustmentType }) => {
  const [quantity, setQuantity] = useState(1);
  const [reason, setReason] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || quantity <= 0 || !reason.trim()) {
        alert('Lütfen tüm alanları doğru bir şekilde doldurun.');
        return;
    }
    const finalQuantity = adjustmentType === 'add' ? quantity : -quantity;
    onSave(product.id, finalQuantity, reason);
    // Reset form for next time
    setQuantity(1);
    setReason('');
  };

  if (!isOpen) return null;

  const isAdding = adjustmentType === 'add';

  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4 animate-fade-in" onClick={onClose}>
      <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-md animate-fade-in-down" onClick={(e) => e.stopPropagation()}>
        <form onSubmit={handleSubmit}>
          <div className={`p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center`}>
            <div className="flex items-center gap-3">
                 <div className={`flex items-center justify-center w-10 h-10 rounded-full ${isAdding ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                    {isAdding ? <Plus /> : <Minus />}
                 </div>
                 <div>
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                        Stok {isAdding ? 'Ekle' : 'Düş'}
                    </h2>
                    <p className="text-sm text-slate-500">{product?.name}</p>
                 </div>
            </div>
            <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700">
              <X className="w-6 h-6 text-slate-500" />
            </button>
          </div>

          <div className="p-6 space-y-4">
            <div>
              <label htmlFor="quantity" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Miktar</label>
              <input 
                type="number" 
                id="quantity" 
                name="quantity" 
                value={quantity} 
                onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                min="1"
                required 
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" 
              />
            </div>
            <div>
              <label htmlFor="reason" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Neden</label>
              <input 
                type="text" 
                id="reason" 
                name="reason" 
                value={reason} 
                onChange={(e) => setReason(e.target.value)}
                required 
                placeholder={isAdding ? 'Örn: Gelen iade, Stok sayımı fazlası' : 'Örn: Hasarlı ürün, Kayıp, Sayım eksiği'}
                className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" 
              />
            </div>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300 dark:bg-slate-600 dark:text-slate-200 dark:hover:bg-slate-500 transition-colors">İptal</button>
            <button type="submit" className={`px-4 py-2 text-white rounded-md flex items-center gap-2 ${isAdding ? 'bg-green-600 hover:bg-green-700' : 'bg-red-600 hover:bg-red-700'} transition-colors`}>
                <Save className="w-5 h-5"/>
                Düzeltmeyi Kaydet
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default InventoryAdjustmentModal;
