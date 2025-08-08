
import React, { useState, useEffect, useMemo } from 'react';
import { X, Save, Loader2 } from 'lucide-react';
import { Role } from '../constants';
import { User, Company } from '../types';

interface UserFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (user: Omit<User, 'id'>) => Promise<void>;
  creatableRoles: Role[];
  companies: Company[];
  userToEdit?: User;
  authUser: User | null;
}

const UserFormModal: React.FC<UserFormModalProps> = ({ isOpen, onClose, onSave, creatableRoles, companies, userToEdit, authUser }) => {
  const [formData, setFormData] = useState<Partial<User>>({
    name: '',
    email: '',
    password: '',
    role: creatableRoles[0],
    title: '',
    companyName: '',
    taxNumber: '',
    address: '',
    phone: '',
    companyId: '',
  });
  const [isSaving, setIsSaving] = useState(false);
  
  const isManager = authUser?.role === Role.Yonetici;

  const managerCompanyName = useMemo(() => {
    if (isManager && authUser?.companyId) {
        return companies.find(c => c.id === authUser.companyId)?.name || 'Şirket Bulunamadı';
    }
    return '';
  }, [isManager, authUser, companies]);

  useEffect(() => {
    if (userToEdit) {
      setFormData(userToEdit);
    } else {
      let defaultCompanyId = companies[0]?.id || '';
      if (isManager && authUser?.companyId) {
        defaultCompanyId = authUser.companyId;
      }
      setFormData({
        name: '',
        email: '',
        password: '123', // Default password for new users
        role: creatableRoles[0] || Role.PurchasingSpecialist,
        title: '',
        companyName: '',
        taxNumber: '',
        address: '',
        phone: '',
        companyId: defaultCompanyId,
      });
    }
  }, [userToEdit, isOpen, creatableRoles, companies, authUser, isManager]);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;
    
    if (!formData.name || !formData.email || !formData.role || !formData.password) {
      alert('Lütfen tüm zorunlu alanları doldurun.');
      return;
    }
    if ((formData.role === Role.Yonetici || formData.role === Role.PurchasingSpecialist) && !formData.companyId) {
      alert('Yönetici ve Uzman rolleri için şirket seçimi zorunludur.');
      return;
    }

    setIsSaving(true);
    try {
      const { id, ...userData } = formData;
      await onSave(userData as Omit<User, 'id'>);
      onClose();
    } catch (error) {
      console.error("Failed to save user", error);
      alert("Kullanıcı kaydedilirken bir hata oluştu.");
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
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">{userToEdit ? 'Kullanıcıyı Düzenle' : 'Yeni Kullanıcı Oluştur'}</h2>
            <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700">
              <X className="w-6 h-6 text-slate-500" />
            </button>
          </div>

          <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="role" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Rol</label>
                <select id="role" name="role" value={formData.role} onChange={handleChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600">
                  {creatableRoles.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
               <div>
                <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">İsim Soyisim</label>
                <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
              </div>
               <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">E-posta</label>
                <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
              </div>
               <div>
                <label htmlFor="password" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Geçici Şifre</label>
                <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
              </div>
            </div>

            {(formData.role === Role.Yonetici || formData.role === Role.PurchasingSpecialist) && (
              <div className="animate-fade-in">
                  <label htmlFor="companyId" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Şirket</label>
                  {isManager ? (
                      <input 
                          type="text" 
                          value={managerCompanyName} 
                          disabled 
                          className="mt-1 block w-full rounded-md border-slate-300 shadow-sm sm:text-sm bg-slate-100 dark:bg-slate-700/50 dark:border-slate-600 cursor-not-allowed" 
                      />
                  ) : (
                      <select id="companyId" name="companyId" value={formData.companyId || ''} onChange={handleChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600">
                         <option value="" disabled>Bir şirket seçin...</option>
                         {companies.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                  )}
              </div>
            )}

            {formData.role === Role.PurchasingSpecialist && (
                <div className="animate-fade-in">
                    <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Unvan</label>
                    <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} placeholder="Örn: Satın Alma Müdürü" className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                </div>
            )}
            
            {formData.role === Role.Supplier && (
                <div className="pt-4 border-t border-slate-200 dark:border-slate-700 space-y-4 animate-fade-in">
                     <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-200">Tedarikçi Firma Bilgileri</h3>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="companyName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Şirket Adı</label>
                            <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                        </div>
                         <div>
                            <label htmlFor="taxNumber" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Vergi Numarası</label>
                            <input type="text" id="taxNumber" name="taxNumber" value={formData.taxNumber} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                        </div>
                         <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Telefon</label>
                            <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                        </div>
                        <div className="md:col-span-2">
                           <label htmlFor="address" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Adres</label>
                           <textarea id="address" name="address" value={formData.address || ''} onChange={handleChange} rows={3} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600"></textarea>
                        </div>
                     </div>
                </div>
            )}
            
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300 dark:bg-slate-600 dark:text-slate-200 dark:hover:bg-slate-500 transition-colors">İptal</button>
            <button type="submit" disabled={isSaving} className="w-28 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors flex items-center justify-center gap-2 disabled:bg-primary-400 disabled:cursor-wait">
                {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5"/> Kaydet</>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserFormModal;
