// BuildingFormPage.jsx — Jayden Clark
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../lib/api.js';

const inp = { width:'100%', padding:'10px 14px', border:'1.5px solid #E8DDD4', borderRadius:8, fontSize:14, color:'#1A1008', background:'#fff', marginBottom:16 };
const lbl = { fontSize:13, fontWeight:500, color:'#4A3020', display:'block', marginBottom:6 };

export default function BuildingFormPage() {
    const { id } = useParams(); const isEdit = !!id;
    const navigate = useNavigate();
    const [form, setForm] = useState({ name:'', address:'', floors:'', managerId:'' });
    const [managers, setManagers] = useState([]);
    const [error, setError] = useState(''); const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get('/users?role=manager').then(r => setManagers(r.data)).catch(() => {});
        if (isEdit) api.get(`/buildings/${id}`).then(r => setForm({ name:r.data.name, address:r.data.address, floors:r.data.floors||'', managerId:r.data.managerId||'' })).catch(() => {});
    }, [id]);

    function update(f) { return e => setForm(p => ({...p, [f]:e.target.value})); }

    async function handleSubmit(e) {
        e.preventDefault(); setError(''); setLoading(true);
        try {
            const payload = { ...form, floors: form.floors ? parseInt(form.floors) : null, managerId: form.managerId || null };
            if (isEdit) await api.put(`/buildings/${id}`, payload); else await api.post('/buildings', payload);
            navigate('/buildings');
        } catch(err) { setError(err.message); } finally { setLoading(false); }
    }

    return (
        <div style={{ maxWidth:560 }}>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:400, marginBottom:24, color:'#1A1008' }}>{isEdit ? 'Edit Building' : 'Register Building'}</h1>
            {error && <div style={{ background:'#FEF0EE', borderRadius:6, padding:'10px 14px', fontSize:13, color:'#C0392B', marginBottom:16 }}>{error}</div>}
            <div style={{ background:'#fff', borderRadius:12, border:'1.5px solid #E8DDD4', padding:28 }}>
                <form onSubmit={handleSubmit}>
                    <label style={lbl}>Building Name *</label>
                    <input style={inp} required placeholder="e.g. Maple Tower" value={form.name} onChange={update('name')} />
                    <label style={lbl}>Address *</label>
                    <input style={inp} required placeholder="e.g. 100 King St W, Toronto, ON" value={form.address} onChange={update('address')} />
                    <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
                        <div>
                            <label style={lbl}>Floors</label>
                            <input style={inp} type="number" placeholder="e.g. 20" value={form.floors} onChange={update('floors')} />
                        </div>
                        <div>
                            <label style={lbl}>Manager</label>
                            <select style={inp} value={form.managerId} onChange={update('managerId')}>
                                <option value="">Unassigned</option>
                                {managers.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
                            </select>
                        </div>
                    </div>
                    <div style={{ display:'flex', gap:12 }}>
                        <button type="submit" disabled={loading} style={{ background:'#C05A2A', color:'#fff', padding:'11px 24px', borderRadius:8, fontSize:14, fontWeight:500, cursor:'pointer', opacity:loading?0.7:1 }}>
                            {loading ? 'Saving...' : isEdit ? 'Update Building' : 'Register Building'}
                        </button>
                        <button type="button" onClick={() => navigate('/buildings')} style={{ background:'#fff', color:'#7A6050', padding:'11px 24px', borderRadius:8, fontSize:14, border:'1.5px solid #E8DDD4', cursor:'pointer' }}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
