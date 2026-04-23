// AnnouncementCreatePage.jsx — Vishal
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../lib/api.js';

const inp = { width:'100%', padding:'10px 14px', border:'1.5px solid #E8DDD4', borderRadius:8, fontSize:14, color:'#1A1008', background:'#fff', marginBottom:16 };
const lbl = { fontSize:13, fontWeight:500, color:'#4A3020', display:'block', marginBottom:6 };

export default function AnnouncementCreatePage() {
    const navigate = useNavigate();
    const [buildings, setBuildings] = useState([]);
    const [form, setForm] = useState({ title:'', body:'', buildingId:'' });
    const [error, setError] = useState(''); const [loading, setLoading] = useState(false);

    useEffect(() => { api.get('/buildings').then(r => setBuildings(r.data)).catch(() => {}); }, []);

    function update(f) { return e => setForm(p=>({...p,[f]:e.target.value})); }

    async function handleSubmit(e) {
        e.preventDefault(); setError(''); setLoading(true);
        try { await api.post('/announcements', form); navigate('/announcements'); }
        catch(err) { setError(err.message); } finally { setLoading(false); }
    }

    return (
        <div style={{ maxWidth:560 }}>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:400, marginBottom:24, color:'#1A1008' }}>Post Announcement</h1>
            {error && <div style={{ background:'#FEF0EE', borderRadius:6, padding:'10px 14px', fontSize:13, color:'#C0392B', marginBottom:16 }}>{error}</div>}
            <div style={{ background:'#fff', borderRadius:12, border:'1.5px solid #E8DDD4', padding:28 }}>
                <form onSubmit={handleSubmit}>
                    <label style={lbl}>Title *</label>
                    <input style={inp} required placeholder="e.g. Water shut-off notice" value={form.title} onChange={update('title')} />
                    <label style={lbl}>Message *</label>
                    <textarea style={{ ...inp, height:120, resize:'vertical' }} required placeholder="Write your announcement here..." value={form.body} onChange={update('body')} />
                    <label style={lbl}>Building *</label>
                    <select style={inp} required value={form.buildingId} onChange={update('buildingId')}>
                        <option value="">Select building...</option>
                        {buildings.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                    </select>
                    <div style={{ display:'flex', gap:12 }}>
                        <button type="submit" disabled={loading} style={{ background:'#C05A2A', color:'#fff', padding:'11px 24px', borderRadius:8, fontSize:14, fontWeight:500, cursor:'pointer', opacity:loading?0.7:1 }}>
                            {loading ? 'Posting...' : 'Post Announcement'}
                        </button>
                        <button type="button" onClick={() => navigate('/announcements')} style={{ background:'#fff', color:'#7A6050', padding:'11px 24px', borderRadius:8, fontSize:14, border:'1.5px solid #E8DDD4', cursor:'pointer' }}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    );
}
