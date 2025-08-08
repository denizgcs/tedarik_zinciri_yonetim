

import React, { useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { InvoiceStatus } from '../../constants';
import { format, isPast } from 'date-fns';
import { tr } from 'date-fns/locale/tr';
import { FileText } from 'lucide-react';

const getStatusPill = (status: InvoiceStatus, dueDate: Date) => {
    let currentStatus = status;
    if (status === InvoiceStatus.Pending && isPast(dueDate)) {
        currentStatus = InvoiceStatus.Overdue;
    }
    
    const colors: Record<InvoiceStatus, string> = {
        [InvoiceStatus.Pending]: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
        [InvoiceStatus.Paid]: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300',
        [InvoiceStatus.Overdue]: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300',
        [InvoiceStatus.Cancelled]: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300',
    };

    return <span className={`px-2 py-1 rounded-full text-xs font-medium ${colors[currentStatus]}`}>{currentStatus}</span>;
}

const SupplierInvoices: React.FC = () => {
    const { invoices, authUser } = useData();

    const myInvoices = useMemo(() => {
        if (!authUser) return [];
        return invoices
            .filter(inv => inv.supplierId === authUser.id)
            .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    }, [invoices, authUser]);

    return (
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex items-center gap-3">
                <FileText className="w-7 h-7 text-primary-600" />
                <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Faturalarım</h1>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
                    <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
                        <tr>
                            <th scope="col" className="px-6 py-3">Fatura / Açıklama</th>
                            <th scope="col" className="px-6 py-3">Tip</th>
                            <th scope="col" className="px-6 py-3">Vade Tarihi</th>
                            <th scope="col" className="px-6 py-3">Tutar</th>
                            <th scope="col" className="px-6 py-3">Durum</th>
                        </tr>
                    </thead>
                    <tbody>
                        {myInvoices.length > 0 ? myInvoices.map(invoice => (
                            <tr key={invoice.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                                    <span className="font-mono text-xs">{invoice.id.substring(0,8)}...</span>
                                    {invoice.description && <p className="text-xs text-slate-500">{invoice.description}</p>}
                                </td>
                                <td className="px-6 py-4 font-mono text-xs">
                                    {invoice.orderId ? `Sipariş: ${invoice.orderId.substring(0,8)}...` : 'Manuel'}
                                </td>
                                <td className="px-6 py-4">{format(new Date(invoice.dueDate), 'dd MMM yyyy', { locale: tr })}</td>
                                <td className="px-6 py-4 font-semibold">₺{invoice.amount.toFixed(2)}</td>
                                <td className="px-6 py-4">{getStatusPill(invoice.status, new Date(invoice.dueDate))}</td>
                            </tr>
                        )) : (
                             <tr>
                                <td colSpan={5} className="text-center p-8 text-slate-500">
                                    Adınıza kesilmiş fatura bulunmuyor.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default SupplierInvoices;