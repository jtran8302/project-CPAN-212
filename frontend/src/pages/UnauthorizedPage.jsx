// UnauthorizedPage.jsx — Jake Tran
// Shown when a user tries to access a route they don't have permission for

import { Link } from 'react-router-dom';

export default function UnauthorizedPage() {
    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'var(--font-sans)', background: '#FAFAF7',
            flexDirection: 'column', gap: 16, textAlign: 'center', padding: 24,
        }}>
            <div style={{ fontSize: 64 }}>🔒</div>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 400, color: '#1A1008' }}>
                Access Denied
            </h1>
            <p style={{ color: '#7A6050', fontSize: 15, maxWidth: 360 }}>
                You don't have permission to view this page.
            </p>
            <Link to="/" style={{
                background: '#C05A2A', color: '#fff', padding: '10px 24px',
                borderRadius: 8, fontSize: 14, fontWeight: 500,
            }}>
                Go home
            </Link>
        </div>
    );
}
