

import React, { useMemo, useState } from 'react';
import { useData } from '../../hooks/useData';
import { InvoiceStatus } from '../../constants';
import { format, isPast } from 'date-fns';
import { tr } from 'date-fns/locale/tr';
import { FileText, Trash2, PlusCircle, FileDown } from 'lucide-react';
import { Invoice } from '../../types';
import InvoiceFormModal from '../../components/InvoiceFormModal';
import { exportToCsv } from '../../utils/exportUtils';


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

const YoneticiInvoiceManagement: React.FC = () => {
  const { invoices, users, authUser, updateInvoiceStatus, deleteInvoice, addInvoice } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const companyInvoices = useMemo(() => {
    if (!authUser || !authUser.companyId) return [];
    return invoices
      .filter(inv => inv.companyId === authUser.companyId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [invoices, authUser]);

  const getSupplierName = (supplierId: string) => {
    return users.find(u => u.id === supplierId)?.companyName || 'Bilinmeyen Tedarikçi';
  }

  const handleSaveInvoice = (invoiceData: Omit<Invoice, 'id'|'companyId'|'createdAt'|'status'>) => {
    addInvoice(invoiceData);
    setIsModalOpen(false);
  };
  
  const handleExport = () => {
    const dataToExport = companyInvoices.map(inv => ({
        'Fatura ID': inv.id,
        'Tedarikçi': getSupplierName(inv.supplierId),
        'Sipariş ID': inv.orderId || 'Manuel',
        'Oluşturma Tarihi': format(new Date(inv.createdAt), 'yyyy-MM-dd'),
        'Vade Tarihi': format(new Date(inv.dueDate), 'yyyy-MM-dd'),
        'Tutar': inv.amount.toFixed(2),
        'Durum': (inv.status === InvoiceStatus.Pending && isPast(new Date(inv.dueDate))) ? InvoiceStatus.Overdue : inv.status,
        'Açıklama': inv.description || '',
    }));
    exportToCsv('faturalar', dataToExport);
  };


  return (
    <>
      <InvoiceFormModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveInvoice}
      />
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex flex-wrap justify-between items-center gap-4">
          <div className="flex items-center gap-3">
            <FileText className="w-7 h-7 text-primary-600" />
            <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Fatura Yönetimi</h1>
          </div>
          <div className="flex items-center gap-3">
             <button onClick={handleExport} className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors text-sm">
                <FileDown className="w-4 h-4" />
                Excel'e Aktar
            </button>
            <button onClick={() => setIsModalOpen(true)} className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-colors text-sm">
                <PlusCircle className="w-4 h-4" />
                Yeni Fatura Ekle
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
            <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
              <tr>
                <th scope="col" className="px-6 py-3">Tedarikçi / Açıklama</th>
                <th scope="col" className="px-6 py-3">Tipi</th>
                <th scope="col" className="px-6 py-3">Vade Tarihi</th>
                <th scope="col" className="px-6 py-3">Tutar</th>
                <th scope="col" className="px-6 py-3">Durum</th>
                <th scope="col" className="px-6 py-3">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {companyInvoices.length > 0 ? companyInvoices.map((invoice) => (
                <tr key={invoice.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                  <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">
                      {getSupplierName(invoice.supplierId)}
                      {invoice.description && <p className="text-xs text-slate-500">{invoice.description}</p>}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs">
                    {invoice.orderId ? `Sipariş: ${invoice.orderId.substring(0,8)}...` : 'Manuel'}
                  </td>
                  <td className="px-6 py-4">{format(new Date(invoice.dueDate), 'dd MMM yyyy', { locale: tr })}</td>
                  <td className="px-6 py-4">₺{invoice.amount.toFixed(2)}</td>
                  <td className="px-6 py-4">{getStatusPill(invoice.status, new Date(invoice.dueDate))}</td>
                  <td className="px-6 py-4 flex items-center gap-2">
                      <select
                          value={invoice.status}
                          onChange={(e) => updateInvoiceStatus(invoice.id, e.target.value as InvoiceStatus)}
                          className="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2 dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white"
                      >
                          {Object.values(InvoiceStatus).filter(s => s !== InvoiceStatus.Overdue).map(status => (
                              <option key={status} value={status}>{status}</option>
                          ))}
                      </select>
                       <button onClick={() => deleteInvoice(invoice.id)} className="text-red-600 hover:text-red-800 p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/50" aria-label="Faturayı sil">
                          <Trash2 className="w-5 h-5" />
                      </button>
                  </td>
                </tr>
              )) : (
                  <tr>
                      <td colSpan={6} className="text-center p-8 text-slate-500">
                        Henüz yönetilecek fatura bulunmuyor.
                      </td>
                  </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default YoneticiInvoiceManagement;