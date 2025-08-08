
import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { Building2, PlusCircle, UserCog, Hash, MapPin, Phone } from 'lucide-react';
import { Role } from '../../constants';
import { Company } from '../../types';

const AdminCompanyManagement: React.FC = () => {
    const { companies, users, addCompany } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    const getCompanyManagers = (companyId: string) => {
        return users.filter(u => u.role === Role.Yonetici && u.companyId === companyId);
    };

    return (
        <>
            <CompanyFormModal 
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={(companyData) => {
                    addCompany(companyData);
                    setIsModalOpen(false);
                }}
            />
            <div className="space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                    <div className="flex items-center gap-4">
                        <Building2 className="w-8 h-8 text-primary-600" />
                        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Şirket Yönetimi</h1>
                    </div>
                    <button 
                        onClick={() => setIsModalOpen(true)}
                        className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-md hover:shadow-lg"
                    >
                        <PlusCircle className="w-5 h-5" />
                        Yeni Şirket Ekle
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {companies.map(company => (
                        <div key={company.id} className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 animate-fade-in">
                            <h2 className="text-xl font-bold text-primary-700 dark:text-primary-300 mb-4">{company.name}</h2>
                            
                            <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
                                <p className="flex items-center gap-2"><MapPin className="w-4 h-4 text-slate-400"/> {company.address}, {company.city}</p>
                                <p className="flex items-center gap-2"><Phone className="w-4 h-4 text-slate-400"/> {company.phone}</p>
                                <p className="flex items-center gap-2"><Hash className="w-4 h-4 text-slate-400"/> {company.taxNumber}</p>
                            </div>

                            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700">
                                <h3 className="text-lg font-semibold flex items-center gap-2 mb-2"><UserCog className="w-5 h-5"/> Atanmış Yöneticiler</h3>
                                <div className="flex flex-wrap gap-2">
                                    {getCompanyManagers(company.id).map(manager => (
                                        <span key={manager.id} className="bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300 px-3 py-1 rounded-full text-sm font-medium">
                                            {manager.name}
                                        </span>
                                    ))}
                                    {getCompanyManagers(company.id).length === 0 && (
                                        <span className="text-slate-500 text-sm">Bu şirkete henüz yönetici atanmamış.</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
};


// Simple modal form for adding a new company
interface CompanyFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (company: Omit<Company, 'id'>) => void;
}
const CompanyFormModal: React.FC<CompanyFormModalProps> = ({ isOpen, onClose, onSave }) => {
    const [formData, setFormData] = useState({
        name: '',
        address: '',
        city: '',
        country: 'Türkiye',
        taxNumber: '',
        phone: '',
    });

    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData(prev => ({...prev, [e.target.name]: e.target.value }));
    }
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    }

    return (
         <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4 animate-fade-in" onClick={onClose}>
            <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-2xl animate-fade-in-down" onClick={(e) => e.stopPropagation()}>
                <form onSubmit={handleSubmit}>
                    <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                        <h2 className="text-xl font-bold">Yeni Şirket Oluştur</h2>
                    </div>
                    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                       <input name="name" value={formData.name} onChange={handleChange} placeholder="Şirket Adı" required className="p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" />
                       <input name="taxNumber" value={formData.taxNumber} onChange={handleChange} placeholder="Vergi Numarası" required className="p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" />
                       <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Telefon" required className="p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" />
                       <input name="address" value={formData.address} onChange={handleChange} placeholder="Adres" required className="p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" />
                       <input name="city" value={formData.city} onChange={handleChange} placeholder="Şehir" required className="p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" />
                       <input name="country" value={formData.country} onChange={handleChange} placeholder="Ülke" required className="p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                     <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t flex justify-end gap-3">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 rounded-md">İptal</button>
                        <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-md">Kaydet</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default AdminCompanyManagement;
