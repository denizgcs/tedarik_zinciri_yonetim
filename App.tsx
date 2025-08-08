

import React from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { useData } from './hooks/useData';
import { Role } from './constants';
import { Loader2 } from 'lucide-react';

import { AppLayout } from './components/Layout';
import LoginPage from './pages/LoginPage';
import LandingPage from './pages/LandingPage';

// Shared Pages
import AccountManagement from './pages/shared/AccountManagement';
import CompanyProfile from './pages/shared/CompanyProfile';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminUserManagement from './pages/admin/AdminUserManagement';
import AdminOrderManagement from './pages/admin/AdminOrderManagement';
import AdminReporting from './pages/admin/AdminReporting';
import AdminProjectManagement from './pages/admin/AdminProjectManagement';
import AdminCompanyManagement from './pages/admin/AdminCompanyManagement';

// Yönetici Pages
import YoneticiDashboard from './pages/yonetici/YoneticiDashboard';
import YoneticiOrderManagement from './pages/yonetici/YoneticiOrderManagement';
import YoneticiReporting from './pages/yonetici/YoneticiReporting';
import YoneticiInvoiceManagement from './pages/yonetici/YoneticiInvoiceManagement';
import YoneticiAccounting from './pages/yonetici/YoneticiAccounting';


// Supplier Pages
import SupplierDashboard from './pages/supplier/SupplierDashboard';
import SupplierProductManagement from './pages/supplier/SupplierProductManagement';
import SupplierOrderManagement from './pages/supplier/SupplierOrderManagement';
import SupplierInvoices from './pages/supplier/SupplierInvoices';

// Purchasing Specialist Pages
import SpecialistDashboard from './pages/specialist/SpecialistDashboard';
import SpecialistInventory from './pages/specialist/SpecialistInventory';
import SpecialistAlerts from './pages/specialist/SpecialistAlerts';
import SpecialistSupplierManagement from './pages/specialist/SpecialistSupplierManagement';
import SpecialistOrders from './pages/specialist/SpecialistOrders';
import SpecialistShop from './pages/specialist/SpecialistShop';
import SpecialistCart from './pages/specialist/SpecialistCart';
import SpecialistReporting from './pages/specialist/SpecialistReporting';
import SpecialistProjectManagement from './pages/specialist/SpecialistProjectManagement';


const ProtectedRoute: React.FC<{ allowedRoles: Role[] }> = ({ allowedRoles }) => {
    const { authUser } = useData();

    if (!authUser) {
        return <Navigate to="/" replace />;
    }

    return allowedRoles.includes(authUser.role) ? (
        <AppLayout>
            <Outlet />
        </AppLayout>
    ) : (
        <Navigate to="/unauthorized" replace />
    );
};

const AppRoutes: React.FC = () => {
    const { authUser } = useData();
    
    const getHomePath = () => {
        if (!authUser) return "/";
        switch (authUser.role) {
            case Role.Admin: return "/admin";
            case Role.Yonetici: return "/yonetici";
            case Role.Supplier: return "/supplier";
            case Role.PurchasingSpecialist: return "/specialist";
            default: return "/";
        }
    };

    return (
        <Routes>
            {/* Public Routes */}
            <Route path="/" element={!authUser ? <LandingPage /> : <Navigate to={getHomePath()} replace />} />
            <Route path="/login" element={!authUser ? <LoginPage /> : <Navigate to={getHomePath()} replace />} />
            <Route path="/unauthorized" element={
                <AppLayout>
                    <div className="flex flex-col items-center justify-center h-full text-center">
                        <h1 className="text-4xl font-bold text-slate-800 dark:text-white">Yetkisiz Erişim</h1>
                        <p className="mt-2 text-slate-600 dark:text-slate-300">Bu sayfayı görüntüleme yetkiniz yok.</p>
                    </div>
                </AppLayout>
            } />

            {/* Admin Routes */}
            <Route element={<ProtectedRoute allowedRoles={[Role.Admin]} />}>
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/users" element={<AdminUserManagement />} />
                <Route path="/admin/companies" element={<AdminCompanyManagement />} />
                <Route path="/admin/projects" element={<AdminProjectManagement />} />
                <Route path="/admin/orders" element={<AdminOrderManagement />} />
                <Route path="/admin/reporting" element={<AdminReporting />} />
                <Route path="/admin/account" element={<AccountManagement />} />
            </Route>

            {/* Yönetici Routes (reusing admin components where applicable) */}
            <Route element={<ProtectedRoute allowedRoles={[Role.Yonetici]} />}>
                <Route path="/yonetici" element={<YoneticiDashboard />} />
                <Route path="/yonetici/users" element={<AdminUserManagement />} />
                <Route path="/yonetici/projects" element={<AdminProjectManagement />} />
                <Route path="/yonetici/orders" element={<YoneticiOrderManagement />} />
                <Route path="/yonetici/invoices" element={<YoneticiInvoiceManagement />} />
                <Route path="/yonetici/accounting" element={<YoneticiAccounting />} />
                <Route path="/yonetici/reporting" element={<YoneticiReporting />} />
                <Route path="/yonetici/company" element={<CompanyProfile />} />
                <Route path="/yonetici/account" element={<AccountManagement />} />
            </Route>

            {/* Supplier Routes */}
            <Route element={<ProtectedRoute allowedRoles={[Role.Supplier]} />}>
                <Route path="/supplier" element={<SupplierDashboard />} />
                <Route path="/supplier/products" element={<SupplierProductManagement />} />
                <Route path="/supplier/orders" element={<SupplierOrderManagement />} />
                <Route path="/supplier/invoices" element={<SupplierInvoices />} />
                <Route path="/supplier/account" element={<AccountManagement />} />
            </Route>

            {/* Purchasing Specialist Routes */}
            <Route element={<ProtectedRoute allowedRoles={[Role.PurchasingSpecialist]} />}>
                <Route path="/specialist" element={<SpecialistDashboard />} />
                <Route path="/specialist/shop" element={<SpecialistShop />} />
                <Route path="/specialist/cart" element={<SpecialistCart />} />
                <Route path="/specialist/inventory" element={<SpecialistInventory />} />
                <Route path="/specialist/alerts" element={<SpecialistAlerts />} />
                <Route path="/specialist/suppliers" element={<SpecialistSupplierManagement />} />
                <Route path="/specialist/orders" element={<SpecialistOrders />} />
                <Route path="/specialist/project" element={<SpecialistProjectManagement />} />
                <Route path="/specialist/reporting" element={<SpecialistReporting />} />
                <Route path="/specialist/account" element={<AccountManagement />} />
            </Route>
            
             {/* Fallback Redirect */}
            <Route path="*" element={<Navigate to={getHomePath()} replace />} />
        </Routes>
    );
};

const AppInitializer: React.FC = () => {
    const { isLoading, error } = useData();

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-slate-100 dark:bg-slate-900">
                <div className="flex flex-col items-center gap-4">
                    <Loader2 className="w-12 h-12 text-primary-600 animate-spin" />
                    <p className="text-slate-600 dark:text-slate-300">Veriler yükleniyor...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-red-50 dark:bg-red-900/50">
                <div className="text-center p-8">
                    <h1 className="text-2xl font-bold text-red-600">Bir Hata Oluştu</h1>
                    <p className="text-red-500 mt-2">{error}</p>
                    <p className="mt-4 text-slate-600 dark:text-slate-300">Lütfen sayfayı yenileyin veya daha sonra tekrar deneyin.</p>
                </div>
            </div>
        );
    }

    return <AppRoutes />;
};


const App: React.FC = () => {
    return (
        <DataProvider>
            <HashRouter>
                <AppInitializer />
            </HashRouter>
        </DataProvider>
    );
};

export default App;