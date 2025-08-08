

import React from 'react';
import { useData } from '../../hooks/useData';
import { FolderKanban, Users, Package, AlertTriangle } from 'lucide-react';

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

const SpecialistDashboard: React.FC = () => {
    const { authUser, projects, products, users, activeProjectId } = useData();

    if (!authUser || !authUser.companyId) {
        return <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold">Bir Şirkete Atanmamışsınız</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Lütfen bir şirkete atanmak için yöneticinizle iletişime geçin.</p>
        </div>;
    }

    if (!activeProjectId) {
        return <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold">Bir Projeye Atanmamışsınız</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Lütfen bir projeye atanmak için yöneticinizle iletişime geçin.</p>
        </div>;
    }

    const myProject = projects.find(p => p.id === activeProjectId);
    if (!myProject) {
        return <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md">Proje bulunamadı. Lütfen yöneticinizle iletişime geçin.</div>;
    }
    
    if(myProject.companyId !== authUser.companyId) {
         return <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md">
            <h1 className="text-2xl font-bold text-red-500">Yetki Hatası</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Atandığınız proje, şirketinizle eşleşmiyor. Lütfen yöneticinizle iletişime geçin.</p>
        </div>;
    }

    const projectSuppliersCount = myProject.supplierIds.length;
    const projectProductsCount = myProject.productIds.length;
    const projectProducts = products.filter(p => myProject.productIds.includes(p.id));
    const stockAlerts = projectProducts.filter(p => p.stock < p.stockThreshold).length;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <FolderKanban className="w-8 h-8 text-primary-600" />
                <div>
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white">{myProject.name}</h1>
                    <p className="text-slate-500 dark:text-slate-400">Satın Alma Uzmanı Paneli</p>
                </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <StatCard title="Proje Tedarikçileri" value={projectSuppliersCount} icon={<Users />} gradient="bg-gradient-to-br from-blue-500 to-indigo-600" />
                <StatCard title="Proje Ürünleri" value={projectProductsCount} icon={<Package />} gradient="bg-gradient-to-br from-green-500 to-emerald-600" />
                <StatCard title="Kritik Stok Alarmları" value={stockAlerts} icon={<AlertTriangle />} gradient="bg-gradient-to-br from-amber-500 to-orange-600" />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
                 <h2 className="text-xl font-semibold mb-4 text-slate-800 dark:text-white">Proje Tedarikçileri</h2>
                 <ul className="space-y-2">
                    {users.filter(u => myProject.supplierIds.includes(u.id)).map(supplier => (
                        <li key={supplier.id} className="flex items-center gap-3 p-3 bg-slate-50 dark:bg-slate-700/50 rounded-lg">
                            <Users className="w-5 h-5 text-primary-500" />
                            <span className="font-medium text-slate-700 dark:text-slate-200">{supplier.companyName || supplier.name}</span>
                        </li>
                    ))}
                    {projectSuppliersCount === 0 && <p className="text-slate-500">Bu projeye henüz tedarikçi atanmamış.</p>}
                 </ul>
            </div>
        </div>
    );
};

export default SpecialistDashboard;