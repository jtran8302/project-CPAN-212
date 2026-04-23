// BuildingListPage.jsx — Jayden Clark
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../lib/api.js';

export default function BuildingListPage() {
    const [buildings, setBuildings] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => { api.get('/buildings').then(r => setBuildings(r.data)).catch(() => setError('Failed to load')).finally(() => setLoading(false)); }, []);

    async function handleDelete(id) {
        if (!confirm('Delete this building?')) return;
        try { await api.delete(`/buildings/${id}`); setBuildings(b => b.filter(x => x._id !== id)); }
        catch(err) { alert(err.message); }
    }

    return (
        <div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
                <h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:400, color:'#1A1008' }}>Buildings</h1>
                <button onClick={() => navigate('/buildings/new')} style={{ background:'#C05A2A', color:'#fff', padding:'10px 20px', borderRadius:8, fontSize:14, fontWeight:500, cursor:'pointer' }}>
                    ➕ Register Building
                </button>
            </div>
            {error && <div style={{ color:'#C0392B', marginBottom:16 }}>{error}</div>}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(300px, 1fr))', gap:16 }}>
                {loading ? <div>Loading...</div> : buildings.map(b => (
                    <div key={b._id} style={{ background:'#fff', borderRadius:12, border:'1.5px solid #E8DDD4', padding:20, boxShadow:'0 2px 8px rgba(139,58,15,0.06)' }}>
                        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                            <div>
                                <h3 style={{ fontSize:16, fontWeight:600, color:'#1A1008', marginBottom:4 }}>{b.name}</h3>
                                <p style={{ fontSize:13, color:'#7A6050', marginBottom:8 }}>{b.address}</p>
                                <span style={{ background:'#F7EEE4', color:'#8B3A0F', borderRadius:20, padding:'3px 10px', fontSize:12, fontWeight:500 }}>{b.floors || '?'} floors</span>
                            </div>
                            <div style={{ display:'flex', gap:8 }}>
                                <button onClick={() => navigate(`/buildings/${b._id}/edit`)} style={{ background:'#EEF0FF', color:'#3730A3', padding:'6px 12px', borderRadius:6, fontSize:12, fontWeight:500, cursor:'pointer', border:'none' }}>Edit</button>
                                <button onClick={() => handleDelete(b._id)} style={{ background:'#FEE2E2', color:'#991B1B', padding:'6px 12px', borderRadius:6, fontSize:12, fontWeight:500, cursor:'pointer', border:'none' }}>Delete</button>
                            </div>
                        </div>
                    </div>
                ))}
                {!loading && buildings.length === 0 && <p style={{ color:'#7A6050' }}>No buildings yet.</p>}
            </div>
        </div>
    );
}
