




import React, { useState, useMemo } from 'react';
import { useData } from '../../hooks/useData';
import { Trash2, Edit, PlusCircle, ChevronDown, ChevronUp, Briefcase, Star, Calendar, Folder, ShoppingCart, DollarSign } from 'lucide-react';
import { Role } from '../../constants';
import UserFormModal from '../../components/UserFormModal';
import { User, Project, Order } from '../../types';
import { formatDistanceToNow } from 'date-fns';
import tr from 'date-fns/locale/tr';

const SpecialistDetailRow: React.FC<{ user: User, projects: Project[], orders: Order[] }> = ({ user, projects, orders }) => {
  const seniority = user.hireDate ? formatDistanceToNow(new Date(user.hireDate), { addSuffix: true }) : 'Belirtilmemiş';
  const assignedProjects = useMemo(() => user.projectIds?.map(pid => projects.find(p => p.id === pid)?.name || 'Bilinmeyen').join(', ') || 'Atanmamış', [user.projectIds, projects]);
  const performance = useMemo(() => {
    const userOrders = orders.filter(o => o.customerId === user.id);
    const totalSpending = userOrders.reduce((acc, o) => acc + o.totalAmount, 0);
    return {
      totalOrders: userOrders.length,
      totalSpending: totalSpending,
    };
  }, [orders, user.id]);

  return (
    <tr className="bg-slate-50 dark:bg-slate-800/50">
      <td colSpan={5} className="p-0">
        <div className="p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-primary-500 mt-1 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-slate-600 dark:text-slate-300">Kıdem</h4>
              <p className="text-slate-800 dark:text-white font-bold text-lg capitalize">{seniority}</p>
            </div>
          </div>
          
           <div className="lg:col-span-2">
            <h4 className="font-semibold text-slate-600 dark:text-slate-300 mb-2 flex items-center gap-2"><Star className="w-5 h-5 text-primary-500" /> Yetkinlikler</h4>
            <div className="flex flex-wrap gap-2">
              {user.skills && user.skills.length > 0 ? user.skills.map(skill => (
                <span key={skill} className="bg-teal-100 text-teal-800 text-xs font-medium px-2.5 py-1 rounded-full dark:bg-teal-900 dark:text-teal-300">{skill}</span>
              )) : <span className="text-slate-500 italic text-sm">Belirtilmemiş</span>}
            </div>
          </div>

          <div>
             <h4 className="font-semibold text-slate-600 dark:text-slate-300 mb-2 flex items-center gap-2"><Briefcase className="w-5 h-5 text-primary-500" /> Performans</h4>
             <div className="space-y-1">
                <p className="text-sm flex items-center gap-2"><ShoppingCart className="w-4 h-4 text-slate-400" /> Toplam Sipariş: <span className="font-semibold">{performance.totalOrders}</span></p>
                <p className="text-sm flex items-center gap-2"><DollarSign className="w-4 h-4 text-slate-400" /> Toplam Harcama: <span className="font-semibold">₺{performance.totalSpending.toLocaleString('tr-TR', { minimumFractionDigits: 2 })}</span></p>
             </div>
          </div>
          
          <div className="md:col-span-2 lg:col-span-4 pt-4 border-t border-slate-200 dark:border-slate-700">
             <h4 className="font-semibold text-slate-600 dark:text-slate-300 mb-2 flex items-center gap-2"><Folder className="w-5 h-5 text-primary-500" /> Mevcut Projeler</h4>
             <p className="text-sm text-slate-500">{assignedProjects}</p>
           </div>
        </div>
      </td>
    </tr>
  );
};


const AdminUserManagement: React.FC = () => {
  const { users, projects, companies, addUser, removeUser, authUser, updateUserCompany, orders } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [expandedUserId, setExpandedUserId] = useState<string | null>(null);

  const getCompanyName = (companyId?: string) => {
    if (!companyId) return 'N/A';
    return companies.find(c => c.id === companyId)?.name || 'Bilinmeyen Şirket';
  };

  const usersToDisplay = useMemo(() => {
    if (!authUser) return [];
    if (authUser.role === Role.Yonetici) {
      if (!authUser.companyId) return [];
      
      return users.filter(u => {
        if (u.role === Role.PurchasingSpecialist) {
          return u.companyId === authUser.companyId;
        }
        if (u.role === Role.Supplier) {
          return u.onboardingCompanyId === authUser.companyId;
        }
        return false;
      });
    }
    if (authUser.role === Role.Admin) {
      return users.filter(u => u.id !== authUser.id);
    }
    return [];
  }, [users, authUser]);
  
  const handleSaveUser = (user: Omit<User, 'id'>) => {
    let userToAdd: Omit<User, 'id'> = { ...user };
    
    if (authUser?.role === Role.Yonetici && authUser.companyId) {
      if (user.role === Role.PurchasingSpecialist) {
        userToAdd.companyId = authUser.companyId;
      } else if (user.role === Role.Supplier) {
        userToAdd.onboardingCompanyId = authUser.companyId;
      }
    }

    addUser(userToAdd);
    setIsModalOpen(false);
  };
  
  const creatableRoles = useMemo(() => {
      if(authUser?.role === Role.Admin) {
          return [Role.Admin, Role.Yonetici, Role.PurchasingSpecialist, Role.Supplier];
      }
      if(authUser?.role === Role.Yonetici) {
          return [Role.PurchasingSpecialist, Role.Supplier];
      }
      return [];
  }, [authUser]);
  
  const toggleExpand = (userId: string) => {
    setExpandedUserId(prevId => prevId === userId ? null : userId);
  };

  return (
    <>
      <UserFormModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveUser}
        creatableRoles={creatableRoles}
        companies={companies}
        authUser={authUser}
      />
      <div className="bg-white dark:bg-slate-800 rounded-lg shadow-md">
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-800 dark:text-white">Kullanıcı Yönetimi</h1>
          {creatableRoles.length > 0 && (
            <button 
              onClick={() => setIsModalOpen(true)}
              className="flex items-center gap-2 bg-primary-600 text-white px-4 py-2 rounded-lg hover:bg-primary-700 transition-all transform hover:-translate-y-0.5 shadow-md hover:shadow-lg"
            >
              <PlusCircle className="w-5 h-5" />
              Yeni Kullanıcı
            </button>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-slate-500 dark:text-slate-400">
            <thead className="text-xs text-slate-700 uppercase bg-slate-100 dark:bg-slate-700/50 dark:text-slate-300">
              <tr>
                <th scope="col" className="px-6 py-3">İsim / Firma</th>
                <th scope="col" className="px-6 py-3">E-posta</th>
                <th scope="col" className="px-6 py-3">Rol</th>
                <th scope="col" className="px-6 py-3">Şirket</th>
                <th scope="col" className="px-6 py-3">İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {usersToDisplay.map((user) => (
                <React.Fragment key={user.id}>
                  <tr className="bg-white dark:bg-slate-800 border-b dark:border-slate-700 hover:bg-primary-50 dark:hover:bg-primary-900/50 transition-colors duration-150">
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                      {user.role === Role.Supplier ? user.companyName : user.name}
                      {user.role === Role.Supplier && <div className="text-xs text-slate-500">{user.name} (Yetkili)</div>}
                      {user.role === Role.PurchasingSpecialist && <div className="text-xs text-slate-500">{user.title}</div>}
                    </td>
                    <td className="px-6 py-4">{user.email}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        user.role === Role.Admin ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300' :
                        user.role === Role.Yonetici ? 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-300' :
                        user.role === Role.Supplier ? 'bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-300' :
                        'bg-sky-100 text-sky-800 dark:bg-sky-900 dark:text-sky-300'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      {(user.role === Role.Yonetici || user.role === Role.PurchasingSpecialist) ? (
                         authUser?.role === Role.Admin ? (
                           <select
                              value={user.companyId || ''}
                              onChange={(e) => updateUserCompany(user.id, e.target.value)}
                              className="bg-slate-50 border border-slate-300 text-slate-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full p-2 dark:bg-slate-700 dark:border-slate-600 dark:placeholder-slate-400 dark:text-white"
                          >
                              <option value="">Şirket Seç</option>
                              {companies.map(c => (
                                  <option key={c.id} value={c.id}>{c.name}</option>
                              ))}
                          </select>
                         ) : (
                           <span>{getCompanyName(user.companyId)}</span>
                         )
                      ) : 'N/A'}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center space-x-2">
                        {user.role === Role.PurchasingSpecialist && (
                          <button onClick={() => toggleExpand(user.id)} className="p-1.5 rounded-full hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500" title="Detayları Gör">
                            {expandedUserId === user.id ? <ChevronUp className="w-5 h-5"/> : <ChevronDown className="w-5 h-5"/>}
                          </button>
                        )}
                        <button disabled className="text-slate-400 dark:text-slate-500 cursor-not-allowed p-1.5" aria-label="Kullanıcıyı düzenle">
                            <Edit className="w-5 h-5" />
                        </button>
                        <button onClick={() => removeUser(user.id)} className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-200 p-1.5 rounded-full hover:bg-red-50 dark:hover:bg-red-900/50" aria-label="Kullanıcıyı sil">
                            <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                  {expandedUserId === user.id && user.role === Role.PurchasingSpecialist && (
                    <SpecialistDetailRow user={user} projects={projects} orders={orders} />
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
};

export default AdminUserManagement;