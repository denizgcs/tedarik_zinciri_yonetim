

import React, { useState, useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { BookOpen, DollarSign, TrendingUp, TrendingDown, PlusCircle, FileDown } from 'lucide-react';
import { AccountingRecordType } from '../../constants';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale/tr';
import { exportToCsv } from '../../utils/exportUtils';


const StatCard: React.FC<{ title: string; value: string; icon: React.ReactNode; color: string }> = ({ title, value, icon, color }) => (
    <div className="bg-white dark:bg-slate-800 p-5 rounded-xl shadow-md flex items-center gap-4 animate-fade-in">
        <div className={`flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full ${color}`}>
            {icon}
        </div>
        <div>
            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{title}</p>
            <p className="text-2xl font-bold text-slate-800 dark:text-slate-100">{value}</p>
        </div>
    </div>
);


const YoneticiAccounting: React.FC = () => {
    const { authUser, accountingRecords, addAccountingRecord } = useData();
    const [isFormVisible, setFormVisible] = useState(false);
    const [newRecord, setNewRecord] = useState({
        type: AccountingRecordType.Expense,
        description: '',
        amount: 0,
    });

    const companyRecords = useMemo(() => {
        if (!authUser || !authUser.companyId) return [];
        return accountingRecords
            .filter(r => r.companyId === authUser.companyId)
            .sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [accountingRecords, authUser]);

    const totals = useMemo(() => {
        const totalIncome = companyRecords.filter(r => r.type === AccountingRecordType.Income).reduce((sum, r) => sum + r.amount, 0);
        const totalExpense = companyRecords.filter(r => r.type === AccountingRecordType.Expense).reduce((sum, r) => sum + r.amount, 0);
        return {
            income: totalIncome,
            expense: totalExpense,
            net: totalIncome - totalExpense,
        };
    }, [companyRecords]);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        setNewRecord(prev => ({
            ...prev,
            [name]: type === 'number' ? parseFloat(value) || 0 : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!newRecord.description || newRecord.amount <= 0) {
            alert("Lütfen tüm alanları doldurun.");
            return;
        }
        addAccountingRecord(newRecord);
        setNewRecord({ type: AccountingRecordType.Expense, description: '', amount: 0 });
        setFormVisible(false);
    };

    const handleExport = () => {
        const dataToExport = companyRecords.map(rec => ({
            'Tarih': format(new Date(rec.date), 'yyyy-MM-dd'),
            'Açıklama': rec.description,
            'Tip': rec.type,
            'Tutar': rec.amount.toFixed(2),
            'İlgili Fatura ID': rec.relatedInvoiceId || '',
        }));
        exportToCsv('muhasebe_kayitlari', dataToExport);
    };

    const formatCurrency = (amount: number) => `₺${amount.toLocaleString('tr-TR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-primary-600" />
                <h1 className="text-3xl font-bold text-slate-800 dark:text-white">Muhasebe Paneli</h1>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Toplam Gelir" value={formatCurrency(totals.income)} icon={<TrendingUp className="text-white"/>} color="bg-green-500" />
                <StatCard title="Toplam Gider" value={formatCurrency(totals.expense)} icon={<TrendingDown className="text-white"/>} color="bg-red-500" />
                <StatCard title="Net Kar/Zarar" value={formatCurrency(totals.net)} icon={<DollarSign className="text-white"/>} color={totals.net >= 0 ? 'bg-blue-500' : 'bg-orange-500'} />
            </div>

            <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
                <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex flex-wrap justify-between items-center gap-4">
                    <h2 className="text-xl font-bold text-slate-800 dark:text-white">Hesap Hareketleri</h2>
                    <div className="flex items-center gap-3">
                       <button onClick={handleExport} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
                            <FileDown className="w-4 h-4" />
                            Excel'e Aktar
                        </button>
                        <button onClick={() => setFormVisible(!isFormVisible)} className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors text-sm">
                            <PlusCircle className="w-5 h-5" />
                            Yeni Kayıt Ekle
                        </button>
                    </div>
                </div>
                
                {isFormVisible && (
                     <form onSubmit={handleSubmit} className="p-6 border-b dark:border-slate-700 space-y-4 md:space-y-0 md:flex md:items-end md:gap-4 bg-slate-50 dark:bg-slate-800/50 animate-fade-in">
                        <div className="flex-1">
                            <label htmlFor="type" className="block text-sm font-medium">Tür</label>
                            <select id="type" name="type" value={newRecord.type} onChange={handleInputChange} className="mt-1 w-full p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600">
                                <option value={AccountingRecordType.Expense}>Gider</option>
                                <option value={AccountingRecordType.Income}>Gelir</option>
                            </select>
                        </div>
                         <div className="flex-grow-[3]">
                            <label htmlFor="description" className="block text-sm font-medium">Açıklama</label>
                            <input type="text" id="description" name="description" value={newRecord.description} onChange={handleInputChange} placeholder="Örn: Ofis Kira Ödemesi" className="mt-1 w-full p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" />
                        </div>
                         <div className="flex-1">
                            <label htmlFor="amount" className="block text-sm font-medium">Tutar (₺)</label>
                            <input type="number" id="amount" name="amount" value={newRecord.amount} onChange={handleInputChange} className="mt-1 w-full p-2 border rounded-md dark:bg-slate-700 dark:border-slate-600" />
                        </div>
                        <button type="submit" className="w-full md:w-auto px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">Kaydet</button>
                    </form>
                )}

                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                        <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                            <tr>
                                <th scope="col" className="px-6 py-3">Tarih</th>
                                <th scope="col" className="px-6 py-3">Açıklama</th>
                                <th scope="col" className="px-6 py-3">Tür</th>
                                <th scope="col" className="px-6 py-3 text-right">Tutar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {companyRecords.map((record) => (
                                <tr key={record.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700">
                                    <td className="px-6 py-4">{format(new Date(record.date), 'dd MMM yyyy', { locale: tr })}</td>
                                    <td className="px-6 py-4 font-medium text-slate-800 dark:text-slate-100">{record.description}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${record.type === AccountingRecordType.Income ? 'text-green-800 bg-green-100 dark:text-green-200 dark:bg-green-900' : 'text-red-800 bg-red-100 dark:text-red-200 dark:bg-red-900'}`}>{record.type}</span>
                                    </td>
                                    <td className={`px-6 py-4 text-right font-semibold ${record.type === AccountingRecordType.Income ? 'text-green-600' : 'text-red-600'}`}>
                                        {formatCurrency(record.amount)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default YoneticiAccounting;