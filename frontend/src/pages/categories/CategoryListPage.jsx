// CategoryListPage.jsx — Vishal
import { useState, useEffect } from 'react';
import { api } from '../../lib/api.js';

const CATEGORIES = ['plumbing','electrical','hvac','appliance','structural','other'];

export default function CategoryListPage() {
    const [cats, setCats] = useState([]);
    const [form, setForm] = useState({ name:'', description:'' });
    const [error, setError] = useState(''); const [loading, setLoading] = useState(false);

    useEffect(() => { api.get('/categories').then(r => setCats(r.data)).catch(() => {}); }, []);

    async function handleAdd(e) {
        e.preventDefault(); setError(''); setLoading(true);
        try {
            const { data } = await api.post('/categories', form);
            setCats(c => [...c, data]);
            setForm({ name:'', description:'' });
        } catch(err) { setError(err.message); } finally { setLoading(false); }
    }

    async function handleDelete(id) {
        if (!confirm('Delete this category?')) return;
        try { await api.delete(`/categories/${id}`); setCats(c => c.filter(x => x._id !== id)); }
        catch(err) { alert(err.message); }
    }

    return (
        <div style={{ maxWidth:700 }}>
            <h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:400, marginBottom:24, color:'#1A1008' }}>Maintenance Categories</h1>

            <div style={{ background:'#fff', borderRadius:12, border:'1.5px solid #E8DDD4', padding:24, marginBottom:24 }}>
                <h3 style={{ fontSize:15, fontWeight:600, marginBottom:16, color:'#1A1008' }}>Add Category</h3>
                {error && <div style={{ background:'#FEF0EE', borderRadius:6, padding:'8px 12px', fontSize:13, color:'#C0392B', marginBottom:12 }}>{error}</div>}
                <form onSubmit={handleAdd} style={{ display:'flex', gap:12, flexWrap:'wrap' }}>
                    <select required value={form.name} onChange={e => setForm(p=>({...p,name:e.target.value}))}
                        style={{ padding:'10px 12px', border:'1.5px solid #E8DDD4', borderRadius:8, fontSize:13, flex:1 }}>
                        <option value="">Select category...</option>
                        {CATEGORIES.filter(c => !cats.find(x => x.name===c)).map(c => <option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}
                    </select>
                    <input placeholder="Description (optional)" value={form.description} onChange={e => setForm(p=>({...p,description:e.target.value}))}
                        style={{ padding:'10px 12px', border:'1.5px solid #E8DDD4', borderRadius:8, fontSize:13, flex:2 }} />
                    <button type="submit" disabled={loading} style={{ background:'#C05A2A', color:'#fff', padding:'10px 20px', borderRadius:8, fontSize:13, fontWeight:500, cursor:'pointer' }}>
                        Add
                    </button>
                </form>
            </div>

            <div style={{ background:'#fff', borderRadius:12, border:'1.5px solid #E8DDD4', overflow:'hidden' }}>
                <table style={{ width:'100%', borderCollapse:'collapse' }}>
                    <thead><tr style={{ background:'#FAFAF7' }}>
                        {['Name','Description','Actions'].map(h => <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontSize:12, fontWeight:600, color:'#7A6050', textTransform:'uppercase', letterSpacing:'0.05em' }}>{h}</th>)}
                    </tr></thead>
                    <tbody>
                        {cats.map(c => (
                            <tr key={c._id} style={{ borderTop:'1px solid #F0E8E0' }}>
                                <td style={{ padding:'12px 16px', fontSize:14, fontWeight:500, color:'#1A1008', textTransform:'capitalize' }}>{c.name}</td>
                                <td style={{ padding:'12px 16px', fontSize:13, color:'#7A6050' }}>{c.description || '—'}</td>
                                <td style={{ padding:'12px 16px' }}>
                                    <button onClick={() => handleDelete(c._id)} style={{ background:'#FEE2E2', color:'#991B1B', padding:'5px 12px', borderRadius:6, fontSize:12, fontWeight:500, cursor:'pointer', border:'none' }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                        {cats.length === 0 && <tr><td colSpan={3} style={{ padding:32, textAlign:'center', color:'#7A6050', fontSize:14 }}>No categories yet.</td></tr>}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
