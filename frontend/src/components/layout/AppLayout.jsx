// AppLayout.jsx — Christian Kiyimba
import { useState } from 'react';
import Navbar from './Navbar.jsx';
import Sidebar from './Sidebar.jsx';

export default function AppLayout({ children }) {
    const [collapsed, setCollapsed] = useState(false);
    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Navbar onMenuClick={() => setCollapsed(c => !c)} />
            <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
                <Sidebar collapsed={collapsed} />
                <main style={{
                    flex: 1, overflow: 'auto',
                    padding: '28px 32px',
                    background: '#FAFAF7',
                }}>
                    {children}
                </main>
            </div>
        </div>
    );
}
