

import React from 'react';
import { useData } from '../../hooks/useData';
import { AlertTriangle } from 'lucide-react';
import { useProjectInventory } from '../../hooks/useProjectInventory';

const SpecialistAlerts: React.FC = () => {
    const { authUser, users, activeProjectId } = useData();
    const projectInventory = useProjectInventory(activeProjectId);

    if (!authUser || !authUser.companyId || !activeProjectId) {
        return <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md"><h1 className="text-2xl font-bold">Aktif Proje Seçilmemiş</h1><p className="text-slate-500 dark:text-slate-400 mt-1">Lütfen bir proje seçin.</p></div>;
    }

    const alertProducts = projectInventory.filter(({ product, quantity }) => 
        quantity < product.stockThreshold
    );

    const getSupplierName = (supplierId: string) => {
        const supplier = users.find(u => u.id === supplierId);
        return supplier?.companyName || supplier?.name || 'Bilinmeyen Tedarikçi';
    };

    return (
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center gap-3">
                <AlertTriangle className="w-7 h-7 text-orange-500" />
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Proje Stok Alarmları</h1>
            </div>
            {alertProducts.length > 0 ? (
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                            <tr>
                                <th scope="col" className="px-6 py-3">Ürün</th>
                                <th scope="col" className="px-6 py-3">Tedarikçi</th>
                                <th scope="col" className="px-6 py-3">Mevcut Proje Stoku</th>
                                <th scope="col" className="px-6 py-3">Alarm Seviyesi</th>
                            </tr>
                        </thead>
                        <tbody>
                            {alertProducts.map(({ product, quantity }) => (
                                <tr key={product.id} className="bg-orange-50 dark:bg-orange-900/20 border-b dark:border-slate-700 hover:bg-orange-100 dark:hover:bg-orange-900/30">
                                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white flex items-center gap-3">
                                        <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-md object-cover" />
                                        <span>{product.name}</span>
                                    </td>
                                    <td className="px-6 py-4">{getSupplierName(product.supplierId)}</td>
                                    <td className="px-6 py-4 font-bold text-red-600 dark:text-red-400">{quantity}</td>
                                    <td className="px-6 py-4">{product.stockThreshold}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="p-10 text-center">
                    <h2 className="text-xl font-semibold text-slate-600 dark:text-slate-300">Harika!</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">Bu projedeki hiçbir ürünün stok seviyesi kritik düzeyde değil.</p>
                </div>
            )}
        </div>
    );
};

export default SpecialistAlerts;