// Navbar.jsx — Christian Kiyimba
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';

const roleBadge = {
    resident:   { bg: '#F7EEE4', color: '#8B3A0F' },
    manager:    { bg: '#EEF0FF', color: '#3730A3' },
    technician: { bg: '#EEF8F3', color: '#2D7A4F' },
};

export default function Navbar({ onMenuClick }) {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const badge = roleBadge[user?.role] || roleBadge.resident;

    async function handleLogout() {
        await logout();
        navigate('/login');
    }

    return (
        <nav style={{
            height: 60, background: '#fff',
            borderBottom: '1.5px solid #E8DDD4',
            display: 'flex', alignItems: 'center',
            padding: '0 24px', justifyContent: 'space-between',
            position: 'sticky', top: 0, zIndex: 100,
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <button onClick={onMenuClick} style={{
                    background: 'none', border: 'none', cursor: 'pointer',
                    fontSize: 20, color: '#7A6050', display: 'none',
                }} className="menu-btn">☰</button>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{
                        width: 30, height: 30, background: '#C05A2A',
                        borderRadius: 7, display: 'flex', alignItems: 'center',
                        justifyContent: 'center', color: '#fff', fontSize: 15, fontWeight: 700,
                    }}>R</div>
                    <span style={{ fontFamily: 'var(--font-sans)', fontWeight: 600, fontSize: 17, color: '#1A1008' }}>Relay</span>
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                {user && (
                    <>
                        <span style={{ fontSize: 14, color: '#4A3020', fontWeight: 500 }}>{user.name}</span>
                        <span style={{
                            background: badge.bg, color: badge.color,
                            borderRadius: 20, padding: '3px 10px',
                            fontSize: 12, fontWeight: 500, textTransform: 'capitalize',
                        }}>{user.role}</span>
                        <button onClick={handleLogout} style={{
                            background: 'none', border: '1.5px solid #E8DDD4',
                            borderRadius: 8, padding: '5px 14px',
                            fontSize: 13, color: '#7A6050', cursor: 'pointer',
                            transition: 'all 0.2s',
                        }}
                        onMouseEnter={e => { e.target.style.borderColor='#C05A2A'; e.target.style.color='#C05A2A'; }}
                        onMouseLeave={e => { e.target.style.borderColor='#E8DDD4'; e.target.style.color='#7A6050'; }}>
                            Sign out
                        </button>
                    </>
                )}
            </div>
        </nav>
    );
}
