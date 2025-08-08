
import React from 'react';
import { useData } from '../../hooks/useData';
import { Package, ShoppingCart, DollarSign, CheckCircle } from 'lucide-react';
import { OrderStatus } from '../../constants';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6 flex items-center space-x-4">
        <div className={`rounded-full p-3 ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
        </div>
    </div>
);

const SupplierDashboard: React.FC = () => {
    const { products, orders, authUser } = useData();

    if (!authUser) return null;

    const myProducts = products.filter(p => p.supplierId === authUser.id);
    const myOrders = orders.filter(order => order.items.some(item => item.product.supplierId === authUser.id));

    const totalProducts = myProducts.length;
    const totalOrders = myOrders.length;
    const totalRevenue = myOrders.reduce((sum, order) => {
        const myItemsTotal = order.items
            .filter(item => item.product.supplierId === authUser.id)
            .reduce((itemSum, item) => itemSum + item.product.price * item.quantity, 0);
        return sum + myItemsTotal;
    }, 0).toFixed(2);
    const completedOrders = myOrders.filter(order => order.status === OrderStatus.Delivered).length;

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Tedarikçi Paneli</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Ürünlerim" value={totalProducts} icon={<Package className="w-6 h-6 text-white" />} color="bg-green-500" />
                <StatCard title="Gelen Siparişler" value={totalOrders} icon={<ShoppingCart className="w-6 h-6 text-white" />} color="bg-yellow-500" />
                <StatCard title="Toplam Kazanç" value={`₺${totalRevenue}`} icon={<DollarSign className="w-6 h-6 text-white" />} color="bg-purple-500" />
                <StatCard title="Tamamlanan Siparişler" value={completedOrders} icon={<CheckCircle className="w-6 h-6 text-white" />} color="bg-blue-500" />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-white">Son Siparişler</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                            <tr>
                                <th scope="col" className="px-6 py-3">Sipariş ID</th>
                                <th scope="col" className="px-6 py-3">Tarih</th>
                                <th scope="col" className="px-6 py-3">Tutar</th>
                                <th scope="col" className="px-6 py-3">Durum</th>
                            </tr>
                        </thead>
                        <tbody>
                            {myOrders.slice(0, 5).map(order => (
                                <tr key={order.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700">
                                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">{order.id.substring(0, 8)}...</td>
                                    <td className="px-6 py-4">{new Date(order.createdAt).toLocaleDateString('tr-TR')}</td>
                                    <td className="px-6 py-4">₺{order.totalAmount.toFixed(2)}</td>
                                    <td className="px-6 py-4">{order.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SupplierDashboard;
