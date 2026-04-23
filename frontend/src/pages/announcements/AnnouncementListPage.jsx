// AnnouncementListPage.jsx — Vishal
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { api } from '../../lib/api.js';

export default function AnnouncementListPage() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [announcements, setAnnouncements] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => { api.get('/announcements').then(r => setAnnouncements(r.data)).catch(() => {}).finally(() => setLoading(false)); }, []);

    async function handleDelete(id) {
        if (!confirm('Delete this announcement?')) return;
        try { await api.delete(`/announcements/${id}`); setAnnouncements(a => a.filter(x => x._id !== id)); }
        catch(err) { alert(err.message); }
    }

    return (
        <div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
                <h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:400, color:'#1A1008' }}>Announcements</h1>
                {user?.role === 'manager' && (
                    <button onClick={() => navigate('/announcements/new')} style={{ background:'#C05A2A', color:'#fff', padding:'10px 20px', borderRadius:8, fontSize:14, fontWeight:500, cursor:'pointer' }}>
                        📢 Post Announcement
                    </button>
                )}
            </div>
            {loading ? <div>Loading...</div> : (
                <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                    {announcements.map(a => (
                        <div key={a._id} style={{ background:'#fff', borderRadius:12, border:'1.5px solid #E8DDD4', padding:24, boxShadow:'0 2px 8px rgba(139,58,15,0.06)' }}>
                            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start' }}>
                                <div style={{ flex:1 }}>
                                    <h3 style={{ fontSize:16, fontWeight:600, color:'#1A1008', marginBottom:8 }}>{a.title}</h3>
                                    <p style={{ fontSize:14, color:'#4A3020', lineHeight:1.6, marginBottom:12 }}>{a.body}</p>
                                    <span style={{ fontSize:12, color:'#7A6050' }}>{new Date(a.createdAt).toLocaleDateString()}</span>
                                </div>
                                {user?.role === 'manager' && (
                                    <button onClick={() => handleDelete(a._id)} style={{ background:'#FEE2E2', color:'#991B1B', padding:'6px 12px', borderRadius:6, fontSize:12, fontWeight:500, cursor:'pointer', border:'none', marginLeft:16, flexShrink:0 }}>Delete</button>
                                )}
                            </div>
                        </div>
                    ))}
                    {announcements.length === 0 && <p style={{ color:'#7A6050', textAlign:'center', padding:40 }}>No announcements yet.</p>}
                </div>
            )}
        </div>
    );
}
