
import React, { useState } from 'react';
import { useData } from '../../hooks/useData';
import { Product } from '../../types';
import { PlusCircle, Search } from 'lucide-react';

const ProductCard: React.FC<{ product: Product; onAddToCart: (productId: string) => void }> = ({ product, onAddToCart }) => (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md overflow-hidden group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
        <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover" />
        <div className="p-4">
            <h3 className="text-lg font-semibold text-slate-800 dark:text-white">{product.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">{product.category}</p>
            <div className="mt-4 flex justify-between items-center">
                <span className="text-xl font-bold text-primary-600 dark:text-primary-400">₺{product.price.toFixed(2)}</span>
                <button
                    onClick={() => onAddToCart(product.id)}
                    className="flex items-center gap-2 bg-primary-500 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-primary-600 transition-colors"
                >
                    <PlusCircle className="w-4 h-4" />
                    Sepete Ekle
                </button>
            </div>
        </div>
    </div>
);


const CustomerHome: React.FC = () => {
    const { products, addToCart } = useData();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="bg-white dark:bg-slate-800 p-4 rounded-lg shadow-md">
                 <div className="relative">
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
                <div className="text-center py-16">
                    <h2 className="text-2xl font-semibold text-slate-600 dark:text-slate-300">Aramanızla eşleşen ürün bulunamadı.</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">Farklı bir anahtar kelime deneyin.</p>
                </div>
            )}
        </div>
    );
};

export default CustomerHome;
