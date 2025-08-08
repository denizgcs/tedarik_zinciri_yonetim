

import React from 'react';
import { useData } from '../../hooks/useData';
import { Users, Mail, Phone, MapPin } from 'lucide-react';

const SpecialistSupplierManagement: React.FC = () => {
    const { authUser, projects, users, activeProjectId } = useData();

    if (!authUser || !activeProjectId) {
        return <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md"><h1 className="text-2xl font-bold">Aktif Proje Seçilmemiş</h1></div>;
    }

    const myProject = projects.find(p => p.id === activeProjectId);
    if (!myProject) return <div className="text-center p-8 bg-white dark:bg-slate-800 rounded-lg shadow-md">Proje bulunamadı.</div>;

    const projectSuppliers = users.filter(u => myProject.supplierIds.includes(u.id));

    return (
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center gap-3">
                <Users className="w-7 h-7 text-primary-600" />
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Proje Tedarikçileri ({myProject.name})</h1>
            </div>
             <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                        <tr>
                            <th scope="col" className="px-6 py-3">Tedarikçi Firma</th>
                            <th scope="col" className="px-6 py-3">İletişim</th>
                            <th scope="col" className="px-6 py-3">Adres</th>
                        </tr>
                    </thead>
                    <tbody>
                        {projectSuppliers.map(supplier => (
                            <tr key={supplier.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                                    {supplier.companyName}
                                    <div className="text-xs text-slate-500 font-normal">Vergi No: {supplier.taxNumber}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2 mb-1">
                                        <Mail className="w-4 h-4 text-slate-400" />
                                        <a href={`mailto:${supplier.email}`} className="hover:underline">{supplier.email}</a>
                                    </div>
                                     <div className="flex items-center gap-2">
                                        <Phone className="w-4 h-4 text-slate-400" />
                                        <span>{supplier.phone}</span>
                                    </div>
                                </td>
                                 <td className="px-6 py-4">
                                     <div className="flex items-start gap-2">
                                        <MapPin className="w-4 h-4 text-slate-400 mt-0.5 flex-shrink-0" />
                                        <span>{supplier.address}</span>
                                     </div>
                                </td>
                            </tr>
                        ))}
                        {projectSuppliers.length === 0 && (
                            <tr>
                                <td colSpan={3} className="text-center p-8 text-slate-500">
                                    Bu projeye henüz tedarikçi atanmamış.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SpecialistSupplierManagement;