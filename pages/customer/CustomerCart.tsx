
import React from 'react';
import { useData } from '../../hooks/useData';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const CustomerCart: React.FC = () => {
  const { cart, products, updateCartQuantity, removeFromCart, placeOrder } = useData();
  const navigate = useNavigate();

  const cartDetails = cart.map(item => {
    const product = products.find(p => p.id === item.productId);
    return { ...product, ...item };
  }).filter(item => item.name);

  const totalAmount = cartDetails.reduce((sum, item) => sum + (item.price || 0) * item.quantity, 0);

  const handlePlaceOrder = () => {
    placeOrder();
    // In a real app, you might show an order confirmation message
    navigate('/orders');
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Alışveriş Sepetim</h1>
      </div>
      
      {cartDetails.length === 0 ? (
        <div className="p-6 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-slate-400" />
            <h2 className="mt-4 text-xl font-semibold text-slate-700 dark:text-slate-200">Sepetiniz boş</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Hemen alışverişe başlayın!</p>
            <Link to="/" className="mt-4 inline-block bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors">Mağazaya Git</Link>
        </div>
      ) : (
        <>
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                <tr>
                    <th scope="col" className="px-6 py-3">Ürün</th>
                    <th scope="col" className="px-6 py-3">Fiyat</th>
                    <th scope="col" className="px-6 py-3">Adet</th>
                    <th scope="col" className="px-6 py-3">Toplam</th>
                    <th scope="col" className="px-6 py-3">Kaldır</th>
                </tr>
                </thead>
                <tbody>
                {cartDetails.map(item => (
                    <tr key={item.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                        <td className="px-6 py-4 font-medium text-slate-900 dark:text-white flex items-center gap-3">
                            <img src={item.imageUrl} alt={item.name} className="w-12 h-12 rounded-md object-cover" />
                            <span>{item.name}</span>
                        </td>
                        <td className="px-6 py-4">₺{item.price?.toFixed(2)}</td>
                        <td className="px-6 py-4">
                            <div className="flex items-center gap-2">
                                <button onClick={() => updateCartQuantity(item.productId, item.quantity - 1)} className="p-1 rounded-full bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500"><Minus className="w-4 h-4" /></button>
                                <span>{item.quantity}</span>
                                <button onClick={() => updateCartQuantity(item.productId, item.quantity + 1)} className="p-1 rounded-full bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500"><Plus className="w-4 h-4" /></button>
                            </div>
                        </td>
                        <td className="px-6 py-4 font-semibold">₺{((item.price || 0) * item.quantity).toFixed(2)}</td>
                        <td className="px-6 py-4">
                            <button onClick={() => removeFromCart(item.productId)} className="text-red-500 hover:text-red-700">
                                <Trash2 className="w-5 h-5" />
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
        <div className="p-6 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50 dark:bg-slate-700/50 rounded-b-lg">
            <div className="text-xl font-bold text-slate-800 dark:text-white">
                Toplam Tutar: <span>₺{totalAmount.toFixed(2)}</span>
            </div>
            <button
                onClick={handlePlaceOrder}
                className="w-full sm:w-auto bg-green-600 text-white px-8 py-3 rounded-lg hover:bg-green-700 transition-colors font-semibold"
            >
                Siparişi Tamamla
            </button>
        </div>
        </>
      )}
    </div>
  );
};

export default CustomerCart;
