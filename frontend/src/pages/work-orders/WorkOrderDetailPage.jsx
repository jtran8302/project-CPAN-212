// WorkOrderDetailPage.jsx — Silas Kajinaki
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../lib/api.js';

const STATUS_COLORS = {
    NEW: { bg:'#F3F4F6', color:'#374151' },
    IN_PROCESS: { bg:'#DBEAFE', color:'#1D4ED8' },
    BLOCKED: { bg:'#FEF3C7', color:'#92400E' },
    DONE: { bg:'#D1FAE5', color:'#065F46' },
};
const ALLOWED = { NEW:['IN_PROCESS','BLOCKED'], IN_PROCESS:['DONE','BLOCKED'], BLOCKED:['IN_PROCESS'], DONE:[] };

export default function WorkOrderDetailPage() {
    const { id } = useParams();
    const { user } = useAuth();
    const navigate = useNavigate();
    const [wo, setWo] = useState(null);
    const [technicians, setTechnicians] = useState([]);
    const [statusForm, setStatusForm] = useState({ status:'', reason:'', technicianId:'' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get(`/work-orders/${id}`).then(r => setWo(r.data)).catch(() => navigate('/work-orders'));
        if (user?.role === 'manager') {
            api.get('/users?role=technician').then(r => setTechnicians(r.data)).catch(() => {});
        }
    }, [id]);

    async function updateStatus() {
        if (!statusForm.status) return;
        setError(''); setLoading(true);
        try {
            const { data } = await api.patch(`/work-orders/${id}/status`, statusForm);
            setWo(data);
            setStatusForm({ status:'', reason:'', technicianId:'' });
        } catch(err) { setError(err.message); }
        finally { setLoading(false); }
    }

    async function assignTech() {
        if (!statusForm.technicianId) return;
        setLoading(true);
        try {
            const { data } = await api.patch(`/work-orders/${id}/assign`, { technicianId: statusForm.technicianId });
            setWo(data);
        } catch(err) { setError(err.message); }
        finally { setLoading(false); }
    }

    async function deleteOrder() {
        if (!confirm('Delete this work order?')) return;
        try {
            await api.delete(`/work-orders/${id}`);
            navigate('/work-orders');
        } catch(err) { setError(err.message); }
    }

    if (!wo) return <div style={{ padding: 32, color: '#7A6050' }}>Loading...</div>;

    const sc = STATUS_COLORS[wo.status] || STATUS_COLORS.NEW;
    const allowed = ALLOWED[wo.status] || [];
    const Field = ({ label, value }) => (
        <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: '#7A6050', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 4 }}>{label}</div>
            <div style={{ fontSize: 14, color: '#1A1008' }}>{value || '—'}</div>
        </div>
    );

    return (
        <div style={{ maxWidth: 720 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 24 }}>
                <button onClick={() => navigate('/work-orders')} style={{ background: 'none', border: 'none', color: '#7A6050', cursor: 'pointer', fontSize: 14 }}>← Back</button>
                <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 400, color: '#1A1008', flex: 1 }}>{wo.title}</h1>
                <span style={{ background: sc.bg, color: sc.color, borderRadius: 20, padding: '4px 12px', fontSize: 13, fontWeight: 500 }}>{wo.status}</span>
            </div>

            {error && <div style={{ background: '#FEF0EE', borderRadius: 6, padding: '10px 14px', fontSize: 13, color: '#C0392B', marginBottom: 16 }}>{error}</div>}

            <div style={{ background: '#fff', borderRadius: 12, border: '1.5px solid #E8DDD4', padding: 24, marginBottom: 20 }}>
                <Field label="Description" value={wo.description} />
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
                    <Field label="Category" value={wo.category} />
                    <Field label="Priority" value={wo.priority} />
                    <Field label="Created" value={new Date(wo.createdAt).toLocaleDateString()} />
                </div>
                {wo.status === 'BLOCKED' && <Field label="Blocked Reason" value={wo.blockedReason} />}
                {wo.completedAt && <Field label="Completed" value={new Date(wo.completedAt).toLocaleDateString()} />}
            </div>

            {/* Manager actions */}
            {user?.role === 'manager' && (
                <div style={{ background: '#fff', borderRadius: 12, border: '1.5px solid #E8DDD4', padding: 24, marginBottom: 20 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, color: '#1A1008' }}>Manager Actions</h3>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                        <select value={statusForm.technicianId} onChange={e => setStatusForm(p => ({...p, technicianId: e.target.value}))}
                            style={{ padding: '8px 12px', border: '1.5px solid #E8DDD4', borderRadius: 8, fontSize: 13, color: '#1A1008' }}>
                            <option value="">Select technician...</option>
                            {technicians.map(t => <option key={t._id} value={t._id}>{t.name}</option>)}
                        </select>
                        <button onClick={assignTech} disabled={loading} style={{ background: '#3730A3', color: '#fff', padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                            Assign Technician
                        </button>
                    </div>
                    {allowed.length > 0 && (
                        <div style={{ marginTop: 16, display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
                            <select value={statusForm.status} onChange={e => setStatusForm(p => ({...p, status: e.target.value}))}
                                style={{ padding: '8px 12px', border: '1.5px solid #E8DDD4', borderRadius: 8, fontSize: 13 }}>
                                <option value="">Change status...</option>
                                {allowed.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                            {statusForm.status === 'BLOCKED' && (
                                <input placeholder="Reason for blocking..." value={statusForm.reason}
                                    onChange={e => setStatusForm(p => ({...p, reason: e.target.value}))}
                                    style={{ padding: '8px 12px', border: '1.5px solid #E8DDD4', borderRadius: 8, fontSize: 13, flex: 1 }} />
                            )}
                            <button onClick={updateStatus} disabled={loading} style={{ background: '#C05A2A', color: '#fff', padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                                Update Status
                            </button>
                        </div>
                    )}
                    {wo.status !== 'DONE' && (
                        <button onClick={deleteOrder} style={{ marginTop: 16, background: '#FEE2E2', color: '#991B1B', padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer', border: 'none' }}>
                            Delete Work Order
                        </button>
                    )}
                </div>
            )}

            {/* Technician actions */}
            {user?.role === 'technician' && allowed.length > 0 && (
                <div style={{ background: '#fff', borderRadius: 12, border: '1.5px solid #E8DDD4', padding: 24 }}>
                    <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 16, color: '#1A1008' }}>Update Status</h3>
                    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', alignItems: 'flex-end' }}>
                        <select value={statusForm.status} onChange={e => setStatusForm(p => ({...p, status: e.target.value}))}
                            style={{ padding: '8px 12px', border: '1.5px solid #E8DDD4', borderRadius: 8, fontSize: 13 }}>
                            <option value="">Change status...</option>
                            {allowed.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                        {statusForm.status === 'BLOCKED' && (
                            <input placeholder="Reason..." value={statusForm.reason}
                                onChange={e => setStatusForm(p => ({...p, reason: e.target.value}))}
                                style={{ padding: '8px 12px', border: '1.5px solid #E8DDD4', borderRadius: 8, fontSize: 13, flex: 1 }} />
                        )}
                        <button onClick={updateStatus} disabled={loading} style={{ background: '#C05A2A', color: '#fff', padding: '8px 16px', borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: 'pointer' }}>
                            Update
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}
