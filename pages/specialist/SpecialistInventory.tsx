

import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { ClipboardList, AlertTriangle, Plus, Minus, Pencil, Check } from 'lucide-react';
import { Product } from '../../types';
import InventoryAdjustmentModal from '../../components/InventoryAdjustmentModal';
import { useProjectInventory } from '../../hooks/useProjectInventory';

const SpecialistInventory: React.FC = () => {
    const { authUser, activeProjectId, users, addInventoryAdjustment, updateProduct } = useData();
    
    const [isModalOpen, setModalOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [adjustmentType, setAdjustmentType] = useState<'add' | 'subtract'>('add');
    const [editingThreshold, setEditingThreshold] = useState<{ [productId: string]: string }>({});

    const projectInventory = useProjectInventory(activeProjectId);

    if (!authUser || !authUser.companyId || !activeProjectId) {
        return <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md"><h1 className="text-2xl font-bold">Aktif Proje Seçilmemiş</h1><p className="text-slate-500 dark:text-slate-400 mt-1">Lütfen bir proje seçin.</p></div>;
    }

    const handleOpenModal = (product: Product, type: 'add' | 'subtract') => {
        setSelectedProduct(product);
        setAdjustmentType(type);
        setModalOpen(true);
    };

    const handleSaveAdjustment = (productId: string, quantity: number, reason: string) => {
        if (!activeProjectId) return;
        addInventoryAdjustment({
            productId,
            projectId: activeProjectId,
            quantity,
            reason
        });
        setModalOpen(false);
    };
    
    const handleThresholdChange = (productId: string, value: string) => {
        setEditingThreshold(prev => ({ ...prev, [productId]: value }));
    };

    const handleThresholdSave = (productId: string) => {
        const value = editingThreshold[productId];
        if (value === undefined) return;
        
        const newThreshold = parseInt(value, 10);
        if (!isNaN(newThreshold) && newThreshold >= 0) {
            updateProduct(productId, { stockThreshold: newThreshold });
        }
        const newEditingState = { ...editingThreshold };
        delete newEditingState[productId];
        setEditingThreshold(newEditingState);
    };
    
    const getSupplierName = (supplierId: string) => {
        const supplier = users.find(u => u.id === supplierId);
        return supplier?.companyName || supplier?.name || 'Bilinmeyen Tedarikçi';
    };

    return (
        <>
            <InventoryAdjustmentModal
                isOpen={isModalOpen}
                onClose={() => setModalOpen(false)}
                onSave={handleSaveAdjustment}
                product={selectedProduct}
                adjustmentType={adjustmentType}
            />
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center gap-3">
                    <ClipboardList className="w-7 h-7 text-primary-600" />
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Proje Envanteri</h1>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                            <tr>
                                <th scope="col" className="px-6 py-3">Ürün</th>
                                <th scope="col" className="px-6 py-3">Tedarikçi</th>
                                <th scope="col" className="px-6 py-3 text-center">Alarm Seviyesi</th>
                                <th scope="col" className="px-6 py-3 text-center">Proje Stoku</th>
                            </tr>
                        </thead>
                        <tbody>
                            {projectInventory.map(({ product, quantity }) => {
                                const isLowStock = quantity < product.stockThreshold;
                                const isEditing = editingThreshold[product.id] !== undefined;
                                return (
                                    <tr key={product.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600/30">
                                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white flex items-center gap-3">
                                            <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-md object-cover" />
                                            <span>{product.name}</span>
                                        </td>
                                        <td className="px-6 py-4">{getSupplierName(product.supplierId)}</td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                {isEditing ? (
                                                    <>
                                                        <input
                                                            type="number"
                                                            value={editingThreshold[product.id]}
                                                            onChange={(e) => handleThresholdChange(product.id, e.target.value)}
                                                            className="w-20 p-1.5 text-center rounded-md border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-700 focus:ring-primary-500 focus:border-primary-500"
                                                            onBlur={() => handleThresholdSave(product.id)}
                                                            autoFocus
                                                        />
                                                        <button onClick={() => handleThresholdSave(product.id)} className="p-1.5 rounded-full hover:bg-green-100 dark:hover:bg-green-900/50">
                                                            <Check className="w-4 h-4 text-green-600" />
                                                        </button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span>{product.stockThreshold}</span>
                                                        <button onClick={() => handleThresholdChange(product.id, String(product.stockThreshold))} className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700">
                                                            <Pencil className="w-4 h-4 text-slate-500" />
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center justify-center gap-2">
                                                <button onClick={() => handleOpenModal(product, 'subtract')} className="p-1 rounded-full bg-red-100 hover:bg-red-200 dark:bg-red-900/50 dark:hover:bg-red-900/80 text-red-600">
                                                    <Minus className="w-4 h-4" />
                                                </button>
                                                <div className="flex flex-col items-center">
                                                    <span className={`font-bold text-lg ${isLowStock ? 'text-red-500' : 'text-slate-800 dark:text-slate-100'}`}>{quantity}</span>
                                                    {isLowStock && <AlertTriangle className="w-4 h-4 text-red-500" title="Stok kritik seviyede!" />}
                                                </div>
                                                <button onClick={() => handleOpenModal(product, 'add')} className="p-1 rounded-full bg-green-100 hover:bg-green-200 dark:bg-green-900/50 dark:hover:bg-green-900/80 text-green-600">
                                                    <Plus className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                            {projectInventory.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="text-center p-8 text-slate-500">
                                        Bu projeye henüz ürün atanmamış.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default SpecialistInventory;