

import React, { useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { FileText, DollarSign, ShoppingCart, Package, Users, BarChart, LineChart as LineChartIcon, PieChart as PieChartIcon, FolderKanban } from 'lucide-react';
import { Bar, BarChart as RechartsBarChart, Line, LineChart as RechartsLineChart, Pie, PieChart as RechartsPieChart, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale/tr';
import { OrderStatus } from '../../constants';
import { StatCard, ChartContainer, COLORS, parseDateString } from '../reporting/ReportingComponents';


const SpecialistReporting: React.FC = () => {
    const { users, orders, authUser, projects, activeProjectId } = useData();
    
    const myProject = useMemo(() => {
        if (!activeProjectId) return null;
        return projects.find(p => p.id === activeProjectId);
    }, [projects, activeProjectId]);

    const filteredOrders = useMemo(() => {
        if (!activeProjectId) return [];
        return orders.filter(o => o.projectId === activeProjectId);
    }, [orders, activeProjectId]);

    // --- Chart Data Calculations ---
    const revenueOverTimeData = useMemo(() => {
        const last30Days = new Date();
        last30Days.setDate(last30Days.getDate() - 30);

        const dailyTotals: { [key: string]: number } = {};
        
        filteredOrders
            .filter(o => new Date(o.createdAt) >= last30Days)
            .forEach(order => {
                const day = format(new Date(order.createdAt), 'yyyy-MM-dd');
                dailyTotals[day] = (dailyTotals[day] || 0) + order.totalAmount;
            });
            
        return Object.entries(dailyTotals)
            .sort(([dateA], [dateB]) => parseDateString(dateA).getTime() - parseDateString(dateB).getTime())
            .map(([date, total]) => ({ date: format(parseDateString(date), 'd MMM', { locale: tr }), Tutar: total }));

    }, [filteredOrders]);
    
     const topProductsData = useMemo(() => {
        const productSpending: { [key: string]: { name: string, total: number } } = {};
        filteredOrders.flatMap(o => o.items).forEach(item => {
            const id = item.product.id;
            if (!productSpending[id]) {
                productSpending[id] = { name: item.product.name, total: 0 };
            }
            productSpending[id].total += item.product.price * item.quantity;
        });
        return Object.values(productSpending)
            .sort((a, b) => b.total - a.total)
            .slice(0, 5)
            .map(p => ({ name: p.name, Harcama: p.total }));
    }, [filteredOrders]);
    
    const orderStatusData = useMemo(() => {
        const statusCounts: { [key: string]: number } = {};
        Object.values(OrderStatus).forEach(s => statusCounts[s] = 0); // Initialize all statuses
        filteredOrders.forEach(o => {
            statusCounts[o.status] = (statusCounts[o.status] || 0) + 1;
        });
        return Object.entries(statusCounts)
          .map(([name, value]) => ({ name, value }))
          .filter(item => item.value > 0);
    }, [filteredOrders]);

    const topSuppliersData = useMemo(() => {
      const supplierSpending: { [key: string]: number } = {};
      filteredOrders.flatMap(o => o.items).forEach(item => {
        const supplierId = item.product.supplierId;
        supplierSpending[supplierId] = (supplierSpending[supplierId] || 0) + item.product.price * item.quantity;
      });
      const supplierDetails = new Map(users.map(u => [u.id, u.companyName || u.name]));
      return Object.entries(supplierSpending)
        .map(([id, value]) => ({ name: supplierDetails.get(id) || 'Bilinmeyen', value }))
        .sort((a,b) => b.value - a.value)
        .slice(0, 5);
    }, [filteredOrders, users]);
    
    const kpiData = useMemo(() => {
      const supplierIds = new Set(filteredOrders.flatMap(o => o.items.map(i => i.product.supplierId)));
      const productIds = new Set(filteredOrders.flatMap(o => o.items.map(i => i.product.id)));
      return {
        totalSpending: filteredOrders.reduce((sum, o) => sum + o.totalAmount, 0),
        totalOrders: filteredOrders.length,
        supplierCount: supplierIds.size,
        productCount: productIds.size
      }
    }, [filteredOrders]);

    if (!authUser || !activeProjectId || !myProject) {
        return (
             <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                <h2 className="text-2xl font-semibold text-slate-600 dark:text-slate-300">Rapor Görüntülenemiyor</h2>
                <p className="text-slate-500 dark:text-slate-400 mt-2">Lütfen analiz edilecek bir proje seçtiğinizden emin olun.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <FolderKanban className="w-8 h-8 text-primary-600" />
                <div>
                     <h1 className="text-3xl font-bold text-slate-800 dark:text-white">"{myProject.name}" Rapor Paneli</h1>
                     <p className="text-slate-500 dark:text-slate-400">Aktif projenizin performansını analiz edin.</p>
                </div>
            </div>
            
            {filteredOrders.length === 0 ? (
                <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold text-slate-600 dark:text-slate-300">Raporlanacak Veri Bulunamadı</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">Bu proje için henüz sipariş verisi mevcut değil.</p>
                </div>
            ) : (
             <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard title="Toplam Harcama" value={`₺${kpiData.totalSpending.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`} icon={<DollarSign />} />
                    <StatCard title="Toplam Sipariş" value={kpiData.totalOrders} icon={<ShoppingCart />} />
                    <StatCard title="Tedarikçi Sayısı" value={kpiData.supplierCount} icon={<Users />} />
                    <StatCard title="Ürün Çeşidi" value={kpiData.productCount} icon={<Package />} />
                </div>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                   <ChartContainer title="Son 30 Günlük Harcama Trendi" icon={<LineChartIcon />}>
                       <ResponsiveContainer>
                           <RechartsLineChart data={revenueOverTimeData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                               <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)"/>
                               <XAxis dataKey="date" stroke="rgb(100 116 139)" fontSize={12} />
                               <YAxis stroke="rgb(100 116 139)" fontSize={12} tickFormatter={(value) => `₺${(value as number / 1000)}k`}/>
                               <Tooltip
                                 formatter={(value: number) => [`₺${value.toFixed(2)}`, 'Tutar']}
                                 contentStyle={{ backgroundColor: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(4px)', borderColor: 'rgba(128, 128, 128, 0.2)', borderRadius: '0.5rem' }}
                                 wrapperClassName="dark:!bg-slate-700/80 dark:!border-slate-600"
                                />
                               <Legend />
                               <Line type="monotone" dataKey="Tutar" stroke="#14b8a6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                           </RechartsLineChart>
                       </ResponsiveContainer>
                   </ChartContainer>
                   
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ChartContainer title="Sipariş Durumları" icon={<PieChartIcon />}>
                            <ResponsiveContainer>
                                <RechartsPieChart>
                                    <Pie data={orderStatusData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}>
                                        {orderStatusData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                                    </Pie>
                                    <Tooltip formatter={(value, name) => [value, name]}/>
                                </RechartsPieChart>
                            </ResponsiveContainer>
                        </ChartContainer>

                        <ChartContainer title="En İyi 5 Tedarikçi" icon={<Users />}>
                            <ResponsiveContainer>
                                <RechartsPieChart>
                                    <Pie data={topSuppliersData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={40} outerRadius={80} fill="#82ca9d" paddingAngle={5}>
                                         {topSuppliersData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS.slice().reverse()[index % COLORS.length]} />)}
                                    </Pie>
                                    <Tooltip formatter={(value: number) => [`₺${value.toFixed(2)}`, 'Harcama']}/>
                                </RechartsPieChart>
                            </ResponsiveContainer>
                        </ChartContainer>
                   </div>
                </div>

                {topProductsData.length > 0 && (
                     <ChartContainer title="En Çok Harcama Yapılan 5 Ürün" icon={<Package />}>
                        <ResponsiveContainer>
                            <RechartsBarChart data={topProductsData} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
                               <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)"/>
                               <XAxis type="number" stroke="rgb(100 116 139)" fontSize={12} tickFormatter={(value) => `₺${(value as number / 1000)}k`} />
                               <YAxis type="category" dataKey="name" stroke="rgb(100 116 139)" width={150} fontSize={12} />
                               <Tooltip formatter={(value: number) => `₺${value.toFixed(2)}`} />
                               <Legend />
                               <Bar dataKey="Harcama" fill="#3b82f6" radius={[0, 4, 4, 0]} />
                            </RechartsBarChart>
                        </ResponsiveContainer>
                    </ChartContainer>
                )}
             </>
            )}
        </div>
    );
};

export default SpecialistReporting;