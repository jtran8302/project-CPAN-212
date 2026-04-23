// App.jsx — Christian Kiyimba
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext.jsx';
import ProtectedRoute from './components/guards/ProtectedRoute.jsx';
import AppLayout from './components/layout/AppLayout.jsx';

import LoginPage from './pages/auth/LoginPage.jsx';
import RegisterPage from './pages/auth/RegisterPage.jsx';
import UnauthorizedPage from './pages/UnauthorizedPage.jsx';
import DashboardPage from './pages/dashboard/DashboardPage.jsx';
import WorkOrderListPage from './pages/work-orders/WorkOrderListPage.jsx';
import WorkOrderCreatePage from './pages/work-orders/WorkOrderCreatePage.jsx';
import WorkOrderDetailPage from './pages/work-orders/WorkOrderDetailPage.jsx';
import BuildingListPage from './pages/buildings/BuildingListPage.jsx';
import BuildingFormPage from './pages/buildings/BuildingFormPage.jsx';
import UnitListPage from './pages/units/UnitListPage.jsx';
import UnitFormPage from './pages/units/UnitFormPage.jsx';
import CategoryListPage from './pages/categories/CategoryListPage.jsx';
import AnnouncementListPage from './pages/announcements/AnnouncementListPage.jsx';
import AnnouncementCreatePage from './pages/announcements/AnnouncementCreatePage.jsx';

function AuthRoute({ children, roles }) {
    return (
        <ProtectedRoute roles={roles}>
            <AppLayout>{children}</AppLayout>
        </ProtectedRoute>
    );
}

export default function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <Routes>
                    {/* Public */}
                    <Route path="/login"        element={<LoginPage />} />
                    <Route path="/register"     element={<RegisterPage />} />
                    <Route path="/unauthorized" element={<UnauthorizedPage />} />

                    {/* Authenticated */}
                    <Route path="/dashboard"   element={<AuthRoute><DashboardPage /></AuthRoute>} />
                    <Route path="/work-orders" element={<AuthRoute><WorkOrderListPage /></AuthRoute>} />
                    <Route path="/work-orders/new" element={<AuthRoute roles={['resident']}><WorkOrderCreatePage /></AuthRoute>} />
                    <Route path="/work-orders/:id" element={<AuthRoute><WorkOrderDetailPage /></AuthRoute>} />

                    <Route path="/buildings"          element={<AuthRoute roles={['manager']}><BuildingListPage /></AuthRoute>} />
                    <Route path="/buildings/new"      element={<AuthRoute roles={['manager']}><BuildingFormPage /></AuthRoute>} />
                    <Route path="/buildings/:id/edit" element={<AuthRoute roles={['manager']}><BuildingFormPage /></AuthRoute>} />

                    <Route path="/units"          element={<AuthRoute roles={['manager']}><UnitListPage /></AuthRoute>} />
                    <Route path="/units/new"      element={<AuthRoute roles={['manager']}><UnitFormPage /></AuthRoute>} />
                    <Route path="/units/:id/edit" element={<AuthRoute roles={['manager']}><UnitFormPage /></AuthRoute>} />

                    <Route path="/categories"       element={<AuthRoute roles={['manager']}><CategoryListPage /></AuthRoute>} />
                    <Route path="/announcements"    element={<AuthRoute><AnnouncementListPage /></AuthRoute>} />
                    <Route path="/announcements/new" element={<AuthRoute roles={['manager']}><AnnouncementCreatePage /></AuthRoute>} />

                    <Route path="/" element={<Navigate to="/dashboard" replace />} />
                    <Route path="*" element={<Navigate to="/dashboard" replace />} />
                </Routes>
            </AuthProvider>
        </BrowserRouter>
    );
}
