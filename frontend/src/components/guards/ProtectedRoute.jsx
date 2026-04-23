// ProtectedRoute.jsx — Jake Tran
// Wraps any route that requires authentication
// Redirects unauthenticated users to /login
// Optionally restricts by role: <ProtectedRoute roles={['manager']} />

import { Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

export default function ProtectedRoute({ children, roles }) {
    const { user, ready } = useAuth();

    // Wait until bootstrap completes before making a redirect decision
    if (!ready) return (
        <div style={{ display:'flex', alignItems:'center', justifyContent:'center', height:'100vh' }}>
            <Spinner />
        </div>
    );

    // Not logged in
    if (!user) return <Navigate to="/login" replace />;

    // Logged in but wrong role
    if (roles && !roles.includes(user.role)) return <Navigate to="/unauthorized" replace />;

    return children;
}

function Spinner() {
    return (
        <div style={{
            width: 36, height: 36,
            border: '3px solid #F7EEE4',
            borderTop: '3px solid #C05A2A',
            borderRadius: '50%',
            animation: 'spin 0.7s linear infinite'
        }} />
    );
}
