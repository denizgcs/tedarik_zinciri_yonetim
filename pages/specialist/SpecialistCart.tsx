
import React from 'react';
import { useData } from '../../hooks/useData';
import { Trash2, Plus, Minus, ShoppingCart } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';

const SpecialistCart: React.FC = () => {
  const { cart, products, updateCartQuantity, removeFromCart, placeOrder } = useData();
  const navigate = useNavigate();

  const cartDetails = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    // This check ensures that if a product was deleted, it doesn't break the cart
    if (!product) return null; 
    return { ...product, ...item };
  }).filter((item): item is NonNullable<typeof item> => item !== null);

  const totalAmount = cartDetails.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    placeOrder();
    // In a real app, you might show a success toast notification
    navigate('/specialist/orders');
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md animate-fade-in">
      <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center gap-3">
        <ShoppingCart className="w-7 h-7 text-primary-600" />
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Alışveriş Sepetim</h1>
      </div>
      
      {cartDetails.length === 0 ? (
        <div className="p-10 text-center">
            <ShoppingCart className="w-16 h-16 mx-auto text-slate-400" />
            <h2 className="mt-4 text-xl font-semibold text-slate-700 dark:text-slate-200">Sepetiniz şu anda boş</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Projeniz için ürün eklemeye başlayın.</p>
            <NavLink to="/specialist/shop" className="mt-6 inline-block bg-primary-600 text-white px-6 py-3 rounded-lg hover:bg-primary-700 transition-colors font-semibold">
                Alışverişe Başla
            </NavLink>
        </div>
      ) : (
        <>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700/50 dark:text-slate-300">
                <tr>
                    <th scope="col" className="px-6 py-3">Ürün</th>
                    <th scope="col" className="px-6 py-3 text-center">Fiyat</th>
                    <th scope="col" className="px-6 py-3 text-center">Adet</th>
                    <th scope="col" className="px-6 py-3 text-center">Toplam</th>
                    <th scope="col" className="px-6 py-3 text-center">İşlem</th>
                </tr>
                </thead>
                <tbody>
                {cartDetails.map(item => (
                    <tr key={item.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50/50 dark:hover:bg-slate-700/50">
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white flex items-center gap-4">
                            <img src={item.imageUrl} alt={item.name} className="w-14 h-14 rounded-lg object-cover" />
                            <div>
                                <div className="font-semibold">{item.name}</div>
                                <div className="text-xs text-slate-500">{item.category}</div>
                            </div>
                        </td>
                        <td className="px-6 py-4 text-center">₺{item.price.toFixed(2)}</td>
                        <td className="px-6 py-4">
                            <div className="flex items-center justify-center gap-2">
                                <button onClick={() => updateCartQuantity(item.productId, item.quantity - 1)} className="p-1.5 rounded-full bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500 transition-colors"><Minus className="w-4 h-4" /></button>
                                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                                <button onClick={() => updateCartQuantity(item.productId, item.quantity + 1)} disabled={item.quantity >= item.stock} className="p-1.5 rounded-full bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"><Plus className="w-4 h-4" /></button>
                            </div>
                        </td>
                        <td className="px-6 py-4 font-semibold text-center">₺{(item.price * item.quantity).toFixed(2)}</td>
                        <td className="px-6 py-4 text-center">
                            <button onClick={() => removeFromCart(item.productId)} className="text-red-500 hover:text-red-700 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors" aria-label="Ürünü kaldır">
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
        <div className="p-6 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50 dark:bg-slate-800/50 rounded-b-lg border-t dark:border-slate-700">
            <div className="text-xl font-bold text-slate-800 dark:text-white">
                Genel Toplam: <span className="text-primary-600 dark:text-primary-400">₺{totalAmount.toFixed(2)}</span>
            </div>
            <button
                onClick={handlePlaceOrder}
                className="w-full sm:w-auto bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
                Siparişi Tamamla
            </button>
        </div>
        </>
      )}
    </div>
  );
};

export default SpecialistCart;