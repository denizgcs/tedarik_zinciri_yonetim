
import React, { useState, useEffect } from 'react';
import { useData } from '../../hooks/useData';
import { Role } from '../../constants';
import { User } from '../../types';
import { Save, UserCog, KeyRound, Building, Briefcase, AlertCircle, CheckCircle } from 'lucide-react';

const AccountManagement: React.FC = () => {
    const { authUser, updateUser } = useData();
    
    const [formData, setFormData] = useState<Partial<User>>({});
    const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
    const [successMessage, setSuccessMessage] = useState('');
    const [errorMessage, setErrorMessage] = useState('');

    useEffect(() => {
        if (authUser) {
            setFormData({
                name: authUser.name,
                title: authUser.title,
                companyName: authUser.companyName,
                taxNumber: authUser.taxNumber,
                address: authUser.address,
                phone: authUser.phone
            });
        }
    }, [authUser]);

    const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setPasswordData(prev => ({ ...prev, [name]: value }));
    };
    
    const showSuccess = (message: string) => {
        setSuccessMessage(message);
        setTimeout(() => setSuccessMessage(''), 3000);
    };
    
    const showError = (message: string) => {
        setErrorMessage(message);
        setTimeout(() => setErrorMessage(''), 3000);
    };

    const handleProfileSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!authUser) return;
        updateUser(authUser.id, formData);
        showSuccess('Profil bilgileriniz başarıyla güncellendi.');
    };

    const handlePasswordSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!authUser) return;
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            showError('Yeni şifreler eşleşmiyor.');
            return;
        }
        if (passwordData.currentPassword !== authUser.password) {
            showError('Mevcut şifre yanlış.');
            return;
        }
        if (passwordData.newPassword.length < 3) {
            showError('Yeni şifre en az 3 karakter olmalıdır.');
            return;
        }
        updateUser(authUser.id, { password: passwordData.newPassword });
        setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
        showSuccess('Şifreniz başarıyla değiştirildi.');
    };

    if (!authUser) return <div>Yükleniyor...</div>;

    return (
        <div className="space-y-8">
            <div className="flex items-center gap-4">
                <UserCog className="w-8 h-8 text-primary-600" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Hesap Yönetimi</h1>
            </div>

            {successMessage && (
                <div className="bg-green-100 border-l-4 border-green-500 text-green-700 p-4 rounded-lg flex items-center gap-3 animate-fade-in" role="alert">
                    <CheckCircle className="w-5 h-5"/>
                    <p>{successMessage}</p>
                </div>
            )}
            {errorMessage && (
                 <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-lg flex items-center gap-3 animate-fade-in" role="alert">
                    <AlertCircle className="w-5 h-5"/>
                    <p>{errorMessage}</p>
                </div>
            )}
            
            {/* Role-specific Profile Information */}
            <form onSubmit={handleProfileSubmit} className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
                 <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        {authUser.role === Role.Supplier ? <Building className="w-5 h-5 text-primary-500"/> : <Briefcase className="w-5 h-5 text-primary-500"/>}
                        Profil Bilgileri
                    </h2>
                 </div>
                 <div className="p-6 space-y-4">
                     <div>
                        <label htmlFor="name" className="block text-sm font-medium text-slate-700 dark:text-slate-300">İsim Soyisim</label>
                        <input type="text" id="name" name="name" value={formData.name || ''} onChange={handleFormChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                     </div>
                     <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 dark:text-slate-300">E-posta (Değiştirilemez)</label>
                        <input type="email" id="email" name="email" value={authUser.email} readOnly className="mt-1 block w-full rounded-md border-slate-300 shadow-sm sm:text-sm bg-slate-100 dark:bg-slate-700 dark:border-slate-600 cursor-not-allowed" />
                     </div>

                    {authUser.role === Role.PurchasingSpecialist && (
                        <div className="animate-fade-in">
                            <label htmlFor="title" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Unvan</label>
                            <input type="text" id="title" name="title" value={formData.title || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                        </div>
                    )}

                    {authUser.role === Role.Supplier && (
                         <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-slate-700 animate-fade-in">
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label htmlFor="companyName" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Şirket Adı</label>
                                    <input type="text" id="companyName" name="companyName" value={formData.companyName || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700" />
                                </div>
                                <div>
                                    <label htmlFor="taxNumber" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Vergi Numarası</label>
                                    <input type="text" id="taxNumber" name="taxNumber" value={formData.taxNumber || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700" />
                                </div>
                                <div>
                                    <label htmlFor="phone" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Telefon</label>
                                    <input type="tel" id="phone" name="phone" value={formData.phone || ''} onChange={handleFormChange} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700" />
                                </div>
                                <div className="md:col-span-2">
                                    <label htmlFor="address" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Adres</label>
                                    <textarea id="address" name="address" value={formData.address || ''} onChange={handleFormChange} rows={3} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm dark:bg-slate-700"></textarea>
                                </div>
                             </div>
                         </div>
                    )}
                 </div>
                 <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex justify-end">
                    <button type="submit" className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                        <Save className="w-5 h-5"/> Bilgileri Kaydet
                    </button>
                 </div>
            </form>

            {/* Password Change */}
            <form onSubmit={handlePasswordSubmit} className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
                 <div className="p-6 border-b border-slate-200 dark:border-slate-700">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <KeyRound className="w-5 h-5 text-primary-500"/>
                        Şifre Değiştir
                    </h2>
                 </div>
                 <div className="p-6 space-y-4">
                    <div>
                        <label htmlFor="currentPassword" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Mevcut Şifre</label>
                        <input type="password" id="currentPassword" name="currentPassword" value={passwordData.currentPassword} onChange={handlePasswordChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                    <div>
                        <label htmlFor="newPassword" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Yeni Şifre</label>
                        <input type="password" id="newPassword" name="newPassword" value={passwordData.newPassword} onChange={handlePasswordChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                     <div>
                        <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700 dark:text-slate-300">Yeni Şifre (Tekrar)</label>
                        <input type="password" id="confirmPassword" name="confirmPassword" value={passwordData.confirmPassword} onChange={handlePasswordChange} required className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-primary-500 focus:ring-primary-500 sm:text-sm dark:bg-slate-700 dark:border-slate-600" />
                    </div>
                 </div>
                 <div className="p-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-700 flex justify-end">
                    <button type="submit" className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors">
                       <Save className="w-5 h-5"/> Şifreyi Kaydet
                    </button>
                 </div>
            </form>

        </div>
    );
};

export default AccountManagement;
