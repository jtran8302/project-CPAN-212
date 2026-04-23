// WorkOrderCreatePage.jsx — Silas Kajinaki
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../lib/api.js';

const inputStyle = {
    width: '100%', padding: '10px 14px',
    border: '1.5px solid #E8DDD4', borderRadius: 8,
    fontSize: 14, color: '#1A1008', background: '#fff',
    marginBottom: 16,
};

export default function WorkOrderCreatePage() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [units, setUnits] = useState([]);
    const [form, setForm] = useState({ title:'', description:'', category:'other', priority:'MEDIUM', unitId:'' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get('/units').then(r => setUnits(r.data)).catch(() => {});
    }, []);

    function update(f) { return e => setForm(p => ({ ...p, [f]: e.target.value })); }

    async function handleSubmit(e) {
        e.preventDefault(); setError(''); setLoading(true);
        try {
            await api.post('/work-orders', { ...form, residentId: user._id });
            navigate('/work-orders');
        } catch (err) {
            setError(err.message);
        } finally { setLoading(false); }
    }

    return (
        <div style={{ maxWidth: 600 }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 400, marginBottom: 24, color: '#1A1008' }}>Submit Maintenance Request</h1>

            {error && <div style={{ background: '#FEF0EE', border: '1px solid #F4C1BB', borderRadius: 6, padding: '10px 14px', fontSize: 13, color: '#C0392B', marginBottom: 16 }}>{error}</div>}

            <div style={{ background: '#fff', borderRadius: 12, border: '1.5px solid #E8DDD4', padding: 28 }}>
                <form onSubmit={handleSubmit}>
                    <label style={{ fontSize: 13, fontWeight: 500, color: '#4A3020', display: 'block', marginBottom: 6 }}>Issue Title *</label>
                    <input style={inputStyle} required placeholder="e.g. Leaking kitchen faucet" value={form.title} onChange={update('title')} />

                    <label style={{ fontSize: 13, fontWeight: 500, color: '#4A3020', display: 'block', marginBottom: 6 }}>Description *</label>
                    <textarea style={{ ...inputStyle, height: 100, resize: 'vertical' }} required placeholder="Describe the issue in detail..." value={form.description} onChange={update('description')} />

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                        <div>
                            <label style={{ fontSize: 13, fontWeight: 500, color: '#4A3020', display: 'block', marginBottom: 6 }}>Category</label>
                            <select style={inputStyle} value={form.category} onChange={update('category')}>
                                {['plumbing','electrical','hvac','appliance','structural','other'].map(c => (
                                    <option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label style={{ fontSize: 13, fontWeight: 500, color: '#4A3020', display: 'block', marginBottom: 6 }}>Priority</label>
                            <select style={inputStyle} value={form.priority} onChange={update('priority')}>
                                {['LOW','MEDIUM','HIGH','URGENT'].map(p => (
                                    <option key={p} value={p}>{p}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <label style={{ fontSize: 13, fontWeight: 500, color: '#4A3020', display: 'block', marginBottom: 6 }}>Unit *</label>
                    <select style={inputStyle} required value={form.unitId} onChange={update('unitId')}>
                        <option value="">Select your unit</option>
                        {units.map(u => <option key={u._id} value={u._id}>Unit {u.unitNumber} — Floor {u.floor}</option>)}
                    </select>

                    <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
                        <button type="submit" disabled={loading} style={{
                            background: '#C05A2A', color: '#fff', padding: '11px 24px',
                            borderRadius: 8, fontSize: 14, fontWeight: 500,
                            opacity: loading ? 0.7 : 1, cursor: loading ? 'not-allowed' : 'pointer',
                        }}>{loading ? 'Submitting...' : 'Submit Request'}</button>
                        <button type="button" onClick={() => navigate('/work-orders')} style={{
                            background: '#fff', color: '#7A6050', padding: '11px 24px',
                            borderRadius: 8, fontSize: 14, fontWeight: 500,
                            border: '1.5px solid #E8DDD4', cursor: 'pointer',
                        }}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
