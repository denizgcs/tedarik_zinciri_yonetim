
import React, { useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { Building2, MapPin, Phone, Hash } from 'lucide-react';
import { Role } from '../../constants';
import { Company } from '../../types';

const InfoCard: React.FC<{ icon: React.ReactNode; label: string; value: string }> = ({ icon, label, value }) => (
    <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-primary-100 dark:bg-primary-900/50 text-primary-600 dark:text-primary-300">
            {icon}
        </div>
        <div>
            <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{label}</p>
            <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">{value}</p>
        </div>
    </div>
);

const CompanyProfile: React.FC = () => {
    const { authUser, companies } = useData();

    const companyToDisplay = useMemo(() => {
        if (!authUser) return null;
        if (authUser.role === Role.Admin) {
            return companies[0] || null;
        }
        if (authUser.role === Role.Yonetici && authUser.companyId) {
            return companies.find(c => c.id === authUser.companyId) || null;
        }
        return null;
    }, [authUser, companies]);

    if (!companyToDisplay) {
        return (
             <div className="space-y-6">
                 <div className="flex items-center gap-4">
                    <Building2 className="w-8 h-8 text-primary-600" />
                    <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Şirket Bilgileri</h1>
                </div>
                 <div className="text-center py-16 bg-white dark:bg-slate-800 rounded-lg shadow-md">
                    <h2 className="text-2xl font-semibold text-slate-600 dark:text-slate-300">Şirket Bulunamadı</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-2">Görüntülenecek bir şirket bilgisi bulunamadı veya bir şirkete atanmamışsınız.</p>
                </div>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4">
                <Building2 className="w-8 h-8 text-primary-600" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Şirket Bilgileri</h1>
            </div>
            
            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <InfoCard 
                        icon={<Building2 className="w-6 h-6" />}
                        label="Şirket Adı"
                        value={companyToDisplay.name}
                    />
                    <InfoCard 
                        icon={<Hash className="w-6 h-6" />}
                        label="Vergi Numarası"
                        value={companyToDisplay.taxNumber}
                    />
                     <InfoCard 
                        icon={<Phone className="w-6 h-6" />}
                        label="Telefon Numarası"
                        value={companyToDisplay.phone}
                    />
                    <InfoCard 
                        icon={<MapPin className="w-6 h-6" />}
                        label="Adres"
                        value={`${companyToDisplay.address}, ${companyToDisplay.city}, ${companyToDisplay.country}`}
                    />
                </div>
                <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-700 text-right">
                    <button disabled className="bg-slate-300 text-slate-600 px-4 py-2 rounded-lg cursor-not-allowed dark:bg-slate-600 dark:text-slate-400">
                        Bilgileri Düzenle (Yakında)
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CompanyProfile;
