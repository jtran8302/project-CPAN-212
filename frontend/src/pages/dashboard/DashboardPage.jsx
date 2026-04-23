// DashboardPage.jsx — Christian Kiyimba
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../lib/api.js';

const STATUS_COLORS = {
    NEW: { bg: '#F3F4F6', color: '#374151' },
    IN_PROCESS: { bg: '#DBEAFE', color: '#1D4ED8' },
    BLOCKED: { bg: '#FEF3C7', color: '#92400E' },
    DONE: { bg: '#D1FAE5', color: '#065F46' },
};

function StatCard({ label, value, accent }) {
    return (
        <div style={{
            background: '#fff', borderRadius: 12,
            border: '1.5px solid #E8DDD4',
            padding: '20px 24px',
            borderTop: `4px solid ${accent}`,
            boxShadow: '0 2px 8px rgba(139,58,15,0.06)',
        }}>
            <div style={{ fontSize: 28, fontWeight: 700, color: '#1A1008', fontFamily: 'var(--font-display)' }}>{value}</div>
            <div style={{ fontSize: 13, color: '#7A6050', marginTop: 4 }}>{label}</div>
        </div>
    );
}

export default function DashboardPage() {
    const { user } = useAuth();
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        api.get('/work-orders').then(r => setOrders(r.data)).catch(() => {});
    }, []);

    const counts = {
        total:      orders.length,
        new:        orders.filter(w => w.status === 'NEW').length,
        inProcess:  orders.filter(w => w.status === 'IN_PROCESS').length,
        done:       orders.filter(w => w.status === 'DONE').length,
    };

    const recent = [...orders].sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);

    return (
        <div>
            <div style={{ marginBottom: 28 }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 400, color: '#1A1008' }}>
                    Welcome back, {user?.name?.split(' ')[0]}
                </h1>
                <p style={{ color: '#7A6050', fontSize: 14, marginTop: 4 }}>
                    Here's what's happening in your building today.
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 32 }}>
                <StatCard label="Total Requests"  value={counts.total}     accent="#C05A2A" />
                <StatCard label="New"             value={counts.new}       accent="#6B7280" />
                <StatCard label="In Progress"     value={counts.inProcess} accent="#1D4ED8" />
                <StatCard label="Completed"       value={counts.done}      accent="#065F46" />
            </div>

            <div style={{ background: '#fff', borderRadius: 12, border: '1.5px solid #E8DDD4', overflow: 'hidden' }}>
                <div style={{ padding: '16px 24px', borderBottom: '1px solid #E8DDD4', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h2 style={{ fontSize: 16, fontWeight: 600, color: '#1A1008' }}>Recent Work Orders</h2>
                    <Link to="/work-orders" style={{ fontSize: 13, color: '#C05A2A', fontWeight: 500 }}>View all →</Link>
                </div>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#FAFAF7' }}>
                            {['Title','Category','Priority','Status','Date'].map(h => (
                                <th key={h} style={{ padding: '10px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#7A6050', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {recent.map(wo => {
                            const sc = STATUS_COLORS[wo.status] || STATUS_COLORS.NEW;
                            return (
                                <tr key={wo._id} style={{ borderTop: '1px solid #F0E8E0' }}>
                                    <td style={{ padding: '12px 16px', fontSize: 14, color: '#1A1008', fontWeight: 500 }}>{wo.title}</td>
                                    <td style={{ padding: '12px 16px', fontSize: 13, color: '#7A6050', textTransform: 'capitalize' }}>{wo.category}</td>
                                    <td style={{ padding: '12px 16px', fontSize: 13, color: '#7A6050' }}>{wo.priority}</td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ background: sc.bg, color: sc.color, borderRadius: 20, padding: '3px 10px', fontSize: 12, fontWeight: 500 }}>{wo.status}</span>
                                    </td>
                                    <td style={{ padding: '12px 16px', fontSize: 13, color: '#7A6050' }}>{new Date(wo.createdAt).toLocaleDateString()}</td>
                                </tr>
                            );
                        })}
                        {recent.length === 0 && (
                            <tr><td colSpan={5} style={{ padding: 32, textAlign: 'center', color: '#7A6050', fontSize: 14 }}>No work orders yet.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>

            {user?.role === 'resident' && (
                <div style={{ marginTop: 24 }}>
                    <Link to="/work-orders/new" style={{
                        display: 'inline-flex', alignItems: 'center', gap: 8,
                        background: '#C05A2A', color: '#fff',
                        padding: '12px 24px', borderRadius: 10,
                        fontSize: 14, fontWeight: 500,
                    }}>➕ Submit New Request</Link>
                </div>
            )}
        </div>
    );
}
