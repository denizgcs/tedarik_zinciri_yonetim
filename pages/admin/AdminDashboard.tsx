import React from 'react';
import { useData } from '../../hooks/useData';
import { Users, Package, ShoppingCart, DollarSign } from 'lucide-react';
import { Role } from '../../constants';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode; gradient: string }> = ({ title, value, icon, gradient }) => (
    <div className={`relative ${gradient} rounded-xl shadow-lg p-6 text-white overflow-hidden animate-fade-in`}>
        <div className="relative z-10">
            <div className="flex items-center justify-between">
                <p className="font-medium opacity-90">{title}</p>
                <div className="opacity-90">
                    {React.cloneElement(icon as React.ReactElement, { className: "w-7 h-7" })}
                </div>
            </div>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </div>
        <div className="absolute -bottom-6 -right-4 opacity-15 text-white">
           {React.cloneElement(icon as React.ReactElement, { className: "w-20 h-20" })}
        </div>
    </div>
);

const AdminDashboard: React.FC = () => {
    const { users, products, orders } = useData();

    const totalUsers = users.length;
    const totalProducts = products.length;
    const totalOrders = orders.length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0).toFixed(2);

    const supplierSales = orders.flatMap(order => order.items).reduce((acc, item) => {
        const supplier = users.find(u => u.id === item.product.supplierId);
        if (supplier) {
            acc[supplier.name] = (acc[supplier.name] || 0) + (item.product.price * item.quantity);
        }
        return acc;
    }, {} as Record<string, number>);

    const chartData = Object.entries(supplierSales).map(([name, sales]) => ({ name, 'Satış': sales }));


    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Admin Paneli</h1>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Toplam Kullanıcı" value={totalUsers} icon={<Users />} gradient="bg-gradient-to-br from-blue-500 to-indigo-600" />
                <StatCard title="Toplam Ürün" value={totalProducts} icon={<Package />} gradient="bg-gradient-to-br from-green-500 to-emerald-600" />
                <StatCard title="Toplam Sipariş" value={totalOrders} icon={<ShoppingCart />} gradient="bg-gradient-to-br from-amber-500 to-orange-600" />
                <StatCard title="Toplam Gelir" value={`₺${totalRevenue}`} icon={<DollarSign />} gradient="bg-gradient-to-br from-purple-500 to-violet-600" />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-white">Tedarikçi Satış Performansı</h2>
                 <ResponsiveContainer width="100%" height={400}>
                    <BarChart data={chartData} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                        <XAxis dataKey="name" stroke="rgb(100 116 139)" />
                        <YAxis stroke="rgb(100 116 139)" />
                        <Tooltip
                            cursor={{ fill: 'rgba(14, 165, 233, 0.1)' }}
                            contentStyle={{
                                backgroundColor: 'rgba(255, 255, 255, 0.8)',
                                backdropFilter: 'blur(4px)',
                                borderColor: 'rgba(128, 128, 128, 0.2)',
                                color: '#000',
                                borderRadius: '0.75rem',
                                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)'
                            }}
                             wrapperClassName="dark:!bg-slate-700/80 dark:!border-slate-600 dark:text-white"
                        />
                        <Legend />
                        <Bar dataKey="Satış" fill="#14b8a6" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default AdminDashboard;