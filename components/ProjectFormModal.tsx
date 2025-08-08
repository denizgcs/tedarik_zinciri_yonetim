
import React, { useState, useEffect, useMemo } from 'react';
import { X, Save, Package, Users } from 'lucide-react';
import { Project, User, Product } from '../types';
import { useData } from '../hooks/useData';
import { Role } from '../constants';

interface ProjectFormModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (project: Omit<Project, 'id' | 'companyId'> & { companyId?: string }) => void;
    projectToEdit: Project | null;
}

const ProjectFormModal: React.FC<ProjectFormModalProps> = ({ isOpen, onClose, onSave, projectToEdit }) => {
    const { users, products, authUser } = useData();

    const [name, setName] = useState('');
    const [selectedSuppliers, setSelectedSuppliers] = useState<string[]>([]);
    const [selectedProducts, setSelectedProducts] = useState<string[]>([]);
    const [selectedSpecialists, setSelectedSpecialists] = useState<string[]>([]);

    useEffect(() => {
        if (projectToEdit) {
            setName(projectToEdit.name);
            setSelectedSuppliers(projectToEdit.supplierIds);
            setSelectedProducts(projectToEdit.productIds);
            setSelectedSpecialists(projectToEdit.assignedUserIds);
        } else {
            setName('');
            setSelectedSuppliers([]);
            setSelectedProducts([]);
            setSelectedSpecialists([]);
        }
    }, [projectToEdit, isOpen]);

    const availableSuppliers = useMemo(() => {
        if (!authUser || authUser.role !== Role.Yonetici || !authUser.companyId) return [];
        return users.filter(u => u.role === Role.Supplier && u.onboardingCompanyId === authUser.companyId);
    }, [users, authUser]);

    const availableProducts = useMemo(() => {
        if (selectedSuppliers.length === 0) return [];
        return products.filter(p => selectedSuppliers.includes(p.supplierId));
    }, [products, selectedSuppliers]);
    
    const availableSpecialists = useMemo(() => {
        if (!authUser || authUser.role !== Role.Yonetici || !authUser.companyId) return [];
        return users.filter(u => u.role === Role.PurchasingSpecialist && u.companyId === authUser.companyId);
    }, [users, authUser]);

    const handleCheckboxChange = (id: string, list: string[], setList: React.Dispatch<React.SetStateAction<string[]>>) => {
        setList(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
    };
    
    const handleSupplierChange = (supplierId: string) => {
        const newSelectedSuppliers = selectedSuppliers.includes(supplierId)
            ? selectedSuppliers.filter(id => id !== supplierId)
            : [...selectedSuppliers, supplierId];
        
        setSelectedSuppliers(newSelectedSuppliers);

        // When a supplier is deselected, also deselect their products
        if (!newSelectedSuppliers.includes(supplierId)) {
            const supplierProducts = products.filter(p => p.supplierId === supplierId).map(p => p.id);
            setSelectedProducts(prev => prev.filter(pId => !supplierProducts.includes(pId)));
        }
    };


    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) {
            alert('Proje adı boş bırakılamaz.');
            return;
        }
        onSave({
            name,
            companyId: projectToEdit?.companyId || authUser?.companyId,
            supplierIds: selectedSuppliers,
            productIds: selectedProducts,
            assignedUserIds: selectedSpecialists
        });
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex justify-center items-center p-4 animate-fade-in" onClick={onClose}>
            <div className="relative bg-white dark:bg-slate-800 rounded-lg shadow-xl w-full max-w-4xl max-h-[90vh] flex flex-col animate-fade-in-down" onClick={(e) => e.stopPropagation()}>
                <form onSubmit={handleSubmit} className="flex flex-col h-full">
                    <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                        <h2 className="text-xl font-bold text-slate-800 dark:text-white">{projectToEdit ? 'Projeyi Düzenle' : 'Yeni Proje Oluştur'}</h2>
                        <button type="button" onClick={onClose} className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-700">
                            <X className="w-6 h-6 text-slate-500" />
                        </button>
                    </div>

                    <div className="p-6 flex-grow overflow-y-auto space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Proje Adı</label>
                            <input type="text" id="name" name="name" value={name} onChange={(e) => setName(e.target.value)} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {/* Suppliers */}
                            <div className="p-4 border rounded-lg dark:border-slate-700">
                                <h3 className="font-semibold flex items-center gap-2 mb-2"><Users /> Tedarikçi Seçimi</h3>
                                <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                                    {availableSuppliers.map(supplier => (
                                        <label key={supplier.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700/50 cursor-pointer">
                                            <input type="checkbox" checked={selectedSuppliers.includes(supplier.id)} onChange={() => handleSupplierChange(supplier.id)} className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"/>
                                            <span>{supplier.companyName || supplier.name}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                            
                            {/* Products */}
                             <div className="p-4 border rounded-lg dark:border-slate-700">
                                <h3 className="font-semibold flex items-center gap-2 mb-2"><Package /> Ürün Seçimi</h3>
                                <div className="space-y-2 max-h-60 overflow-y-auto pr-2">
                                    {selectedSuppliers.length === 0 ? (
                                        <p className="text-sm text-slate-500 italic">Ürünleri görmek için önce bir tedarikçi seçin.</p>
                                    ) : availableProducts.length === 0 ? (
                                        <p className="text-sm text-slate-500 italic">Seçili tedarikçilerin hiç ürünü yok.</p>
                                    ) : (
                                        availableProducts.map(product => (
                                            <label key={product.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700/50 cursor-pointer">
                                                <input type="checkbox" checked={selectedProducts.includes(product.id)} onChange={() => handleCheckboxChange(product.id, selectedProducts, setSelectedProducts)} className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"/>
                                                <span>{product.name} <span className="text-xs text-slate-400">({users.find(u=>u.id === product.supplierId)?.companyName})</span></span>
                                            </label>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                        
                        {/* Specialists */}
                        <div className="p-4 border rounded-lg dark:border-slate-700">
                            <h3 className="font-semibold flex items-center gap-2 mb-2"><Users /> Uzman Atama</h3>
                             <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                                {availableSpecialists.map(specialist => (
                                    <label key={specialist.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-slate-100 dark:hover:bg-slate-700/50 cursor-pointer">
                                        <input type="checkbox" checked={selectedSpecialists.includes(specialist.id)} onChange={() => handleCheckboxChange(specialist.id, selectedSpecialists, setSelectedSpecialists)} className="w-5 h-5 rounded text-primary-600 focus:ring-primary-500"/>
                                        <span>{specialist.name} - <span className="text-xs text-slate-400">{specialist.title}</span></span>
                                    </label>
                                ))}
                            </div>
                        </div>

                    </div>

                    <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex justify-end gap-3 mt-auto">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-slate-200 text-slate-800 rounded-md hover:bg-slate-300 dark:bg-slate-600 dark:text-slate-200 dark:hover:bg-slate-500 transition-colors">İptal</button>
                        <button type="submit" className="px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors flex items-center gap-2">
                            <Save className="w-5 h-5" />
                            Projeyi Kaydet
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ProjectFormModal;
