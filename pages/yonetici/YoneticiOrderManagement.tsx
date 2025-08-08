

import React, { useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { OrderStatus } from '../../constants';
import { format } from 'date-fns';
import { tr } from 'date-fns/locale/tr';

const getStatusColor = (status: OrderStatus) => {
    switch (status) {
        case OrderStatus.Pending: return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
        case OrderStatus.Confirmed: return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
        case OrderStatus.Preparing: return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300';
        case OrderStatus.Shipped: return 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-300';
        case OrderStatus.Delivered: return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
        case OrderStatus.Cancelled: return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
        default: return 'bg-gray-100 text-gray-800';
    }
}

const YoneticiOrderManagement: React.FC = () => {
  const { orders, users, updateOrderStatus, authUser, projects } = useData();

  const companyOrders = useMemo(() => {
    if(!authUser || !authUser.companyId) return [];
    const companyProjectIds = projects.filter(p => p.companyId === authUser.companyId).map(p => p.id);
    return orders.filter(o => companyProjectIds.includes(o.projectId));
  }, [orders, authUser, projects]);

  const getCustomerName = (customerId: string) => {
    return users.find(u => u.id === customerId)?.name || 'Bilinmeyen Müşteri';
  }

  return (
    <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
      <div className="p-6 border-b border-slate-200 dark:border-slate-700">
        <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Şirket Siparişleri</h1>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
          <thead className="text-xs text-slate-700 uppercase bg-slate-50 dark:bg-slate-700 dark:text-slate-300">
            <tr>
              <th scope="col" className="px-6 py-3">Sipariş ID</th>
              <th scope="col" className="px-6 py-3">Uzman</th>
              <th scope="col" className="px-6 py-3">Tarih</th>
              <th scope="col" className="px-6 py-3">Tutar</th>
              <th scope="col" className="px-6 py-3">Durum</th>
              <th scope="col" className="px-6 py-3">Durumu Güncelle</th>
            </tr>
          </thead>
          <tbody>
            {companyOrders.map((order) => (
              <tr key={order.id} className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-600">
                <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">{order.id.substring(0,8)}...</td>
                <td className="px-6 py-4">{getCustomerName(order.customerId)}</td>
                <td className="px-6 py-4">{format(order.createdAt, 'dd MMM yyyy, HH:mm', { locale: tr })}</td>
                <td className="px-6 py-4">₺{order.totalAmount.toFixed(2)}</td>
                <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                        {order.status}
                    </span>
                </td>
                <td className="px-6 py-4">
                    <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                        className="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2 dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white"
                    >
                        {Object.values(OrderStatus).map(status => (
                            <option key={status} value={status}>{status}</option>
                        ))}
                    </select>
                </td>
              </tr>
            ))}
            {companyOrders.length === 0 && (
              <tr>
                <td colSpan={6} className="text-center p-8 text-slate-500">
                  Şirketinize ait sipariş bulunmamaktadır.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default YoneticiOrderManagement;