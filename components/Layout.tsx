

import React, { useMemo } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useData } from '../hooks/useData';
import { Role } from '../constants';
import { Home, Users, Package, LogOut, BarChart2, FolderKanban, ClipboardList, AlertTriangle, ShoppingCart, ShoppingBag, UserCog, Building2, FileText, BookOpen, FileDown } from 'lucide-react';

const icons = {
  Dashboard: <Home className="w-5 h-5" />,
  Kullanıcılar: <Users className="w-5 h-5" />,
  Siparişler: <Package className="w-5 h-5" />,
  Raporlama: <BarChart2 className="w-5 h-5" />,
  Projeler: <FolderKanban className="w-5 h-5" />,
  Ürünlerim: <Package className="w-5 h-5" />,
  Envanter: <ClipboardList className="w-5 h-5" />,
  Alarmlar: <AlertTriangle className="w-5 h-5" />,
  Tedarikçiler: <Users className="w-5 h-5" />,
  SatınAl: <ShoppingBag className="w-5 h-5" />,
  Sepetim: <ShoppingCart className="w-5 h-5" />,
  YoneticiDashboard: <UserCog className="w-5 h-5" />,
  Şirket: <Building2 className="w-5 h-5" />,
  Hesabım: <UserCog className="w-5 h-5" />,
  Faturalar: <FileText className="w-5 h-5" />,
  Muhasebe: <BookOpen className="w-5 h-5" />,
  Excel: <FileDown className="w-5 h-5" />,
};

const getNavLinks = (role: Role) => {
  switch (role) {
    case Role.Admin:
      return [
        { path: '/admin', label: 'Dashboard', icon: icons.Dashboard },
        { path: '/admin/users', label: 'Kullanıcılar', icon: icons.Kullanıcılar },
        { path: '/admin/companies', label: 'Şirket Yönetimi', icon: icons.Şirket },
        { path: '/admin/projects', label: 'Projeler', icon: icons.Projeler },
        { path: '/admin/orders', label: 'Siparişler', icon: icons.Siparişler },
        { path: '/admin/reporting', label: 'Raporlama', icon: icons.Raporlama },
        { path: '/admin/account', label: 'Hesabım', icon: icons.Hesabım },
      ];
    case Role.Yonetici:
       return [
        { path: '/yonetici', label: 'Dashboard', icon: icons.YoneticiDashboard },
        { path: '/yonetici/users', label: 'Kullanıcılar', icon: icons.Kullanıcılar },
        { path: '/yonetici/projects', label: 'Projeler', icon: icons.Projeler },
        { path: '/yonetici/orders', label: 'Siparişler', icon: icons.Siparişler },
        { path: '/yonetici/invoices', label: 'Faturalar', icon: icons.Faturalar },
        { path: '/yonetici/accounting', label: 'Muhasebe', icon: icons.Muhasebe },
        { path: '/yonetici/company', label: 'Şirket Bilgileri', icon: icons.Şirket },
        { path: '/yonetici/reporting', label: 'Raporlama', icon: icons.Raporlama },
        { path: '/yonetici/account', label: 'Hesabım', icon: icons.Hesabım },
      ];
    case Role.Supplier:
      return [
        { path: '/supplier', label: 'Dashboard', icon: icons.Dashboard },
        { path: '/supplier/products', label: 'Ürünlerim', icon: icons.Ürünlerim },
        { path: '/supplier/orders', label: 'Siparişler', icon: icons.Siparişler },
        { path: '/supplier/invoices', label: 'Faturalarım', icon: icons.Faturalar },
        { path: '/supplier/account', label: 'Hesabım', icon: icons.Hesabım },
      ];
    case Role.PurchasingSpecialist:
      return [
        { path: '/specialist', label: 'Dashboard', icon: icons.Dashboard },
        { path: '/specialist/shop', label: 'Ürün Satın Al', icon: icons.SatınAl },
        { path: '/specialist/cart', label: 'Sepetim', icon: icons.Sepetim },
        { path: '/specialist/inventory', label: 'Envanter', icon: icons.Envanter },
        { path: '/specialist/alerts', label: 'Stok Alarmları', icon: icons.Alarmlar },
        { path: '/specialist/suppliers', label: 'Tedarikçiler', icon: icons.Tedarikçiler },
        { path: '/specialist/orders', label: 'Sipariş Geçmişim', icon: icons.Siparişler },
        { path: '/specialist/project', label: 'Proje Yönetimi', icon: icons.Projeler },
        { path: '/specialist/reporting', label: 'Raporlama', icon: icons.Raporlama },
        { path: '/specialist/account', label: 'Hesabım', icon: icons.Hesabım },
      ];
    default:
      return [];
  }
};


const Header: React.FC = () => {
    const { authUser, logout, cart, projects, activeProjectId, setActiveProjectId } = useData();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };
    
    const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    const assignedProjects = useMemo(() => {
        if (!authUser || !authUser.projectIds) return [];
        return projects.filter(p => authUser.projectIds!.includes(p.id));
    }, [authUser, projects]);

    return (
        <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-700/80 sticky top-0 z-40">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Package className="h-8 w-8 text-primary-600" />
                        <h1 className="ml-3 text-2xl font-bold text-slate-800 dark:text-white">ZincirYönet</h1>
                    </div>
                    <div className="flex items-center space-x-4">
                        {authUser ? (
                            <>
                                {authUser.role === Role.PurchasingSpecialist && assignedProjects.length > 1 && (
                                    <div className="relative hidden sm:block">
                                        <select
                                            value={activeProjectId || ''}
                                            onChange={(e) => setActiveProjectId(e.target.value)}
                                            className="bg-slate-100 dark:bg-slate-700 border-slate-200 dark:border-slate-600 rounded-md py-1.5 pl-3 pr-8 text-sm font-medium text-slate-700 dark:text-slate-200 focus:ring-primary-500 focus:border-primary-500"
                                            aria-label="Proje değiştir"
                                        >
                                            {assignedProjects.map(p => (
                                                <option key={p.id} value={p.id}>{p.name}</option>
                                            ))}
                                        </select>
                                    </div>
                                )}
                                {authUser.role === Role.PurchasingSpecialist && (
                                    <NavLink 
                                      to="/specialist/cart" 
                                      className="relative p-2 rounded-full text-slate-500 hover:text-primary-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-primary-400 dark:hover:bg-slate-700"
                                      aria-label="Shopping Cart"
                                    >
                                        <ShoppingCart className="w-6 h-6" />
                                        {cartItemCount > 0 && (
                                            <span className="absolute top-0 right-0 block h-5 w-5 rounded-full bg-primary-600 text-white text-xs flex items-center justify-center transform -translate-y-1/2 translate-x-1/2">
                                                {cartItemCount}
                                            </span>
                                        )}
                                    </NavLink>
                                )}
                                <span className="text-slate-700 dark:text-slate-200 hidden sm:block">
                                    Hoşgeldin, <span className="font-semibold">{authUser.name}</span> ({authUser.role})
                                </span>
                                <button
                                    onClick={handleLogout}
                                    className="p-2 rounded-full text-slate-500 hover:text-primary-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-primary-400 dark:hover:bg-slate-700"
                                    aria-label="Logout"
                                >
                                    <LogOut className="w-6 h-6" />
                                </button>
                            </>
                        ) : (
                           <NavLink to="/login" className="text-sm font-medium text-primary-600 hover:text-primary-500 dark:text-primary-400 dark:hover:text-primary-300">
                                Giriş Yap
                            </NavLink>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

const Sidebar: React.FC = () => {
    const { authUser } = useData();
    if (!authUser) return null;

    const navLinks = getNavLinks(authUser.role);

    return (
        <aside className="w-64 bg-white dark:bg-slate-800 shadow-lg flex-shrink-0">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
                <h2 className="text-lg font-semibold text-slate-700 dark:text-slate-200">Menü</h2>
            </div>
            <nav className="mt-2 flex-1 px-2 space-y-1">
                {navLinks.map(({ path, label, icon }) => (
                    <NavLink
                        key={path}
                        to={path}
                        end={path.endsWith('/account') ? false : (path === '/admin' || path === '/yonetici' || path === '/supplier' || path === '/specialist')}
                        className={({ isActive }) =>
                            `group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors duration-150 ${
                                isActive
                                    ? 'bg-primary-500/10 text-primary-600 dark:bg-primary-500/20 dark:text-primary-200 font-semibold'
                                    : 'text-slate-600 hover:bg-primary-500/5 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-700 dark:hover:text-white'
                            }`
                        }
                    >
                        {icon}
                        <span className="ml-3">{label}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    );
};


export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { authUser } = useData();
    if (!authUser) {
        return <div className="min-h-screen bg-slate-100 dark:bg-slate-900">{children}</div>;
    }

    return (
        <div className="min-h-screen bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-50">
            <Header />
            <div className="flex">
                <Sidebar />
                <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto animate-fade-in">
                    {children}
                </main>
            </div>
        </div>
    );
};