

import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { PlusCircle, Edit, Trash2 } from 'lucide-react';
import ProductFormModal from '../../components/ProductFormModal';
import { Product } from '../../types';

const SupplierProductManagement: React.FC = () => {
    const { products, authUser, removeProduct, addProduct, updateProduct } = useData();
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);

    const myProducts = authUser ? products.filter(p => p.supplierId === authUser.id) : [];

    const handleOpenModal = (product: Product | null) => {
        setEditingProduct(product);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingProduct(null);
    };

    const handleSaveProduct = async (productData: Omit<Product, 'id' | 'supplierId'>) => {
        if (editingProduct) {
            await updateProduct(editingProduct.id, productData);
        } else {
            await addProduct(productData);
        }
    };

    return (
        <>
            <ProductFormModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveProduct}
                productToEdit={editingProduct}
            />
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Ürün Yönetimi</h1>
                    <button
                        onClick={() => handleOpenModal(null)}
                        className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors"
                    >
                        <PlusCircle className="w-5 h-5" />
                        Yeni Ürün Ekle
                    </button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                            <tr>
                                <th scope="col" className="px-6 py-3">Ürün</th>
                                <th scope="col" className="px-6 py-3">Kategori</th>
                                <th scope="col" className="px-6 py-3">Fiyat</th>
                                <th scope="col" className="px-6 py-3">Ana Stok</th>
                                <th scope="col" className="px-6 py-3">Alarm Seviyesi</th>
                                <th scope="col" className="px-6 py-3">İşlemler</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myProducts.map(product => (
                                <tr key={product.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white flex items-center gap-3">
                                       <img src={product.imageUrl} alt={product.name} className="w-10 h-10 rounded-md object-cover" />
                                       <span>{product.name}</span>
                                    </td>
                                    <td className="px-6 py-4">{product.category}</td>
                                    <td className="px-6 py-4">₺{product.price.toFixed(2)}</td>
                                    <td className="px-6 py-4">{product.stock}</td>
                                    <td className="px-6 py-4">{product.stockThreshold}</td>
                                    <td className="px-6 py-4 flex items-center space-x-3">
                                        <button onClick={() => handleOpenModal(product)} className="text-primary-600 hover:text-primary-800 dark:text-primary-400 dark:hover:text-primary-200">
                                            <Edit className="w-5 h-5" />
                                        </button>
                                        <button onClick={() => removeProduct(product.id)} className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200">
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    );
};

export default SupplierProductManagement;
