// WorkOrderListPage.jsx — Silas Kajinaki
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../lib/api.js';

const STATUS_COLORS = {
    NEW:        { bg: '#F3F4F6', color: '#374151' },
    IN_PROCESS: { bg: '#DBEAFE', color: '#1D4ED8' },
    BLOCKED:    { bg: '#FEF3C7', color: '#92400E' },
    DONE:       { bg: '#D1FAE5', color: '#065F46' },
};
const PRIORITY_COLORS = {
    LOW:    { bg: '#F3F4F6', color: '#6B7280' },
    MEDIUM: { bg: '#DBEAFE', color: '#1D4ED8' },
    HIGH:   { bg: '#FEF3C7', color: '#92400E' },
    URGENT: { bg: '#FEE2E2', color: '#991B1B' },
};

export default function WorkOrderListPage() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [filter, setFilter] = useState('ALL');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const params = new URLSearchParams();
        if (filter !== 'ALL') params.set('status', filter);
        if (user?.role === 'resident') params.set('residentId', user._id);
        if (user?.role === 'technician') params.set('technicianId', user._id);
        api.get(`/work-orders?${params}`).then(r => setOrders(r.data)).catch(() => {}).finally(() => setLoading(false));
    }, [filter, user]);

    const statuses = ['ALL','NEW','IN_PROCESS','BLOCKED','DONE'];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 400, color: '#1A1008' }}>
                    {user?.role === 'resident' ? 'My Requests' : user?.role === 'technician' ? 'My Assignments' : 'All Work Orders'}
                </h1>
                {user?.role === 'resident' && (
                    <Link to="/work-orders/new" style={{
                        background: '#C05A2A', color: '#fff',
                        padding: '10px 20px', borderRadius: 8,
                        fontSize: 14, fontWeight: 500,
                    }}>➕ Submit Request</Link>
                )}
            </div>

            <div style={{ display: 'flex', gap: 8, marginBottom: 20 }}>
                {statuses.map(s => (
                    <button key={s} onClick={() => setFilter(s)} style={{
                        padding: '6px 16px', borderRadius: 20,
                        border: '1.5px solid',
                        borderColor: filter === s ? '#C05A2A' : '#E8DDD4',
                        background: filter === s ? '#C05A2A' : '#fff',
                        color: filter === s ? '#fff' : '#4A3020',
                        fontSize: 13, fontWeight: 500, cursor: 'pointer',
                    }}>{s}</button>
                ))}
            </div>

            <div style={{ background: '#fff', borderRadius: 12, border: '1.5px solid #E8DDD4', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ background: '#FAFAF7' }}>
                            {['Title','Category','Priority','Status','Date',''].map(h => (
                                <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontSize: 12, fontWeight: 600, color: '#7A6050', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={6} style={{ padding: 32, textAlign: 'center', color: '#7A6050' }}>Loading...</td></tr>
                        ) : orders.length === 0 ? (
                            <tr><td colSpan={6} style={{ padding: 32, textAlign: 'center', color: '#7A6050' }}>No work orders found.</td></tr>
                        ) : orders.map(wo => {
                            const sc = STATUS_COLORS[wo.status] || STATUS_COLORS.NEW;
                            const pc = PRIORITY_COLORS[wo.priority] || PRIORITY_COLORS.MEDIUM;
                            return (
                                <tr key={wo._id} style={{ borderTop: '1px solid #F0E8E0', cursor: 'pointer' }}
                                    onClick={() => navigate(`/work-orders/${wo._id}`)}>
                                    <td style={{ padding: '12px 16px', fontSize: 14, fontWeight: 500, color: '#1A1008' }}>{wo.title}</td>
                                    <td style={{ padding: '12px 16px', fontSize: 13, color: '#7A6050', textTransform: 'capitalize' }}>{wo.category}</td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ background: pc.bg, color: pc.color, borderRadius: 20, padding: '3px 10px', fontSize: 12, fontWeight: 500 }}>{wo.priority}</span>
                                    </td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ background: sc.bg, color: sc.color, borderRadius: 20, padding: '3px 10px', fontSize: 12, fontWeight: 500 }}>{wo.status}</span>
                                    </td>
                                    <td style={{ padding: '12px 16px', fontSize: 13, color: '#7A6050' }}>{new Date(wo.createdAt).toLocaleDateString()}</td>
                                    <td style={{ padding: '12px 16px' }}>
                                        <span style={{ color: '#C05A2A', fontSize: 13, fontWeight: 500 }}>View →</span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
