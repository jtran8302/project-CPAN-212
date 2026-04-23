// Sidebar.jsx — Christian Kiyimba
import { NavLink } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const navByRole = {
    resident: [
        { to: '/work-orders',    label: 'My Requests',    icon: '📋' },
        { to: '/work-orders/new',label: 'Submit Request', icon: '➕' },
        { to: '/announcements',  label: 'Announcements',  icon: '📢' },
    ],
    manager: [
        { to: '/dashboard',      label: 'Dashboard',      icon: '📊' },
        { to: '/work-orders',    label: 'Work Orders',    icon: '📋' },
        { to: '/buildings',      label: 'Buildings',      icon: '🏢' },
        { to: '/units',          label: 'Units',          icon: '🚪' },
        { to: '/categories',     label: 'Categories',     icon: '🏷️' },
        { to: '/announcements',  label: 'Announcements',  icon: '📢' },
    ],
    technician: [
        { to: '/work-orders',    label: 'My Assignments', icon: '🔧' },
    ],
};

export default function Sidebar({ collapsed }) {
    const { user } = useAuth();
    const links = navByRole[user?.role] || navByRole.resident;

    return (
        <aside style={{
            width: collapsed ? 0 : 220,
            minWidth: collapsed ? 0 : 220,
            background: '#FAFAF7',
            borderRight: '1.5px solid #E8DDD4',
            overflow: 'hidden',
            transition: 'width 0.25s, min-width 0.25s',
            display: 'flex', flexDirection: 'column',
            paddingTop: 16,
        }}>
            {links.map(({ to, label, icon }) => (
                <NavLink key={to} to={to} style={({ isActive }) => ({
                    display: 'flex', alignItems: 'center', gap: 10,
                    padding: '10px 20px',
                    fontSize: 14, fontWeight: 500,
                    color: isActive ? '#C05A2A' : '#4A3020',
                    background: isActive ? '#F7EEE4' : 'transparent',
                    borderLeft: isActive ? '3px solid #C05A2A' : '3px solid transparent',
                    textDecoration: 'none',
                    transition: 'all 0.15s',
                })}
                onMouseEnter={e => { if (!e.currentTarget.className.includes('active')) e.currentTarget.style.background='#F7EEE4'; }}
                onMouseLeave={e => { if (!e.currentTarget.getAttribute('aria-current')) e.currentTarget.style.background='transparent'; }}
                end={to === '/work-orders'}>
                    <span>{icon}</span>
                    <span style={{ whiteSpace: 'nowrap' }}>{label}</span>
                </NavLink>
            ))}
        </aside>
    );
}
