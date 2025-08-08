

import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { Product } from '../../types';
import { PlusCircle, Search, ShoppingBag } from 'lucide-react';

const ProductCard: React.FC<{ product: Product; onAddToCart: (productId: string) => void }> = ({ product, onAddToCart }) => (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1 animate-fade-in">
        <div className="relative">
            <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute top-2 right-2 bg-primary-500/80 text-white text-xs font-bold px-2 py-1 rounded-full">
                Stok: {product.stock}
            </div>
        </div>
        <div className="p-4">
            <p className="text-sm text-slate-500 dark:text-slate-400">{product.category}</p>
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white truncate">{product.name}</h3>
            
            <div className="mt-4 flex justify-between items-center">
                <span className="text-xl font-bold text-primary-600 dark:text-primary-400">₺{product.price.toFixed(2)}</span>
                <button
                    onClick={() => onAddToCart(product.id)}
                    disabled={product.stock === 0}
                    className="flex items-center gap-2 bg-primary-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-primary-700 transition-colors disabled:bg-slate-400 disabled:cursor-not-allowed"
                >
                    <PlusCircle className="w-5 h-5" />
                    Sepete Ekle
                </button>
            </div>
        </div>
    </div>
);


const SpecialistShop: React.FC = () => {
    const { authUser, projects, products, addToCart, activeProjectId } = useData();
    const [searchTerm, setSearchTerm] = useState('');
    
    if (!authUser || !activeProjectId) {
        return <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md"><h1 className="text-2xl font-bold">Aktif Proje Seçilmemiş</h1></div>;
    }

    const myProject = projects.find(p => p.id === activeProjectId);
    if (!myProject) return <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md">Proje bulunamadı.</div>;
    
    const projectProducts = products.filter(p => myProject.productIds.includes(p.id));

    const filteredProducts = projectProducts.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                 <div className="flex items-center gap-3">
                    <ShoppingBag className="w-8 h-8 text-primary-600" />
                    <div>
                        <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Ürün Satın Al</h1>
                        <p className="text-slate-500 dark:text-slate-400">{myProject.name} için ürünler</p>
                    </div>
                </div>
                 <div className="relative flex-grow md:flex-grow-0 md:w-72">
                    <input
                        type="text"
                        placeholder="Ürün veya kategori ara..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full p-3 pl-10 border border-slate-300 rounded-lg focus:ring-primary-500 focus:border-primary-500 dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                </div>
            </div>
            
            {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold text-slate-600 dark:text-slate-300">Ürün bulunamadı.</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">
                        {projectProducts.length === 0 
                            ? "Bu projeye henüz ürün atanmamış veya tedarikçileri mevcut değil."
                            : "Aramanızla eşleşen ürün bulunamadı. Farklı bir anahtar kelime deneyin."
                        }
                    </p>
                </div>
            )}
        </div>
    );
};

export default SpecialistShop;