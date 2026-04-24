// UnitListPage.jsx — Denzel Mbaki
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../lib/api.js';

export default function UnitListPage() {
    const [units, setUnits] = useState([]);
    const [buildings, setBuildings] = useState([]);
    const [selectedBuildingId, setSelectedBuildingId] = useState('');
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        api.get('/buildings').then(r => setBuildings(r.data)).catch(() => {});
    }, []);

    useEffect(() => {
        setLoading(true);
        const query = selectedBuildingId ? `?buildingId=${selectedBuildingId}` : '';
        api.get(`/units${query}`)
            .then(r => setUnits(r.data))
            .catch(() => {})
            .finally(() => setLoading(false));
    }, [selectedBuildingId]);

    function getBuildingName(buildingId) {
        const b = buildings.find(b => b._id === buildingId?.toString());
        return b ? b.name : '—';
    }

    async function handleDelete(id) {
        if (!confirm('Delete this unit?')) return;
        try {
            await api.delete(`/units/${id}`);
            setUnits(u => u.filter(x => x._id !== id));
        } catch (err) { alert(err.message); }
    }

    return (
        <div>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
                <h1 style={{ fontFamily:'var(--font-display)', fontSize:26, fontWeight:400, color:'#1A1008' }}>Units</h1>
                <button onClick={() => navigate('/units/new')} style={{
                    background:'#C05A2A', color:'#fff', padding:'10px 20px',
                    borderRadius:8, fontSize:14, fontWeight:500, cursor:'pointer', border:'none'
                }}>➕ Add Unit</button>
            </div>

            <div style={{ marginBottom:20, display:'flex', alignItems:'center', gap:12 }}>
                <label style={{ fontSize:14, color:'#4A3020', fontWeight:500 }}>Filter by Building:</label>
                <select value={selectedBuildingId} onChange={e => setSelectedBuildingId(e.target.value)}
                    style={{ padding:'8px 12px', border:'1.5px solid #E8DDD4', borderRadius:8, fontSize:14, color:'#1A1008' }}>
                    <option value="">All Buildings</option>
                    {buildings.map(b => <option key={b._id} value={b._id}>{b.name}</option>)}
                </select>
            </div>

            <div style={{ background:'#fff', borderRadius:12, border:'1.5px solid #E8DDD4', overflow:'hidden' }}>
                <table style={{ width:'100%', borderCollapse:'collapse' }}>
                    <thead>
                        <tr style={{ background:'#FAFAF7' }}>
                            {['Unit Number','Floor','Building','Resident','Actions'].map(h => (
                                <th key={h} style={{ padding:'12px 16px', textAlign:'left', fontSize:12, fontWeight:600, color:'#7A6050', textTransform:'uppercase', letterSpacing:'0.05em' }}>{h}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={5} style={{ padding:32, textAlign:'center', color:'#7A6050' }}>Loading...</td></tr>
                        ) : units.length === 0 ? (
                            <tr><td colSpan={5} style={{ padding:32, textAlign:'center', color:'#7A6050' }}>No units found.</td></tr>
                        ) : units.map(u => (
                            <tr key={u._id} style={{ borderTop:'1px solid #F0E8E0' }}>
                                <td style={{ padding:'12px 16px', fontSize:14, fontWeight:500, color:'#1A1008' }}>{u.unitNumber}</td>
                                <td style={{ padding:'12px 16px', fontSize:14, color:'#4A3020' }}>{u.floor || '—'}</td>
                                <td style={{ padding:'12px 16px', fontSize:14, color:'#4A3020' }}>{getBuildingName(u.buildingId)}</td>
                                <td style={{ padding:'12px 16px' }}>
                                    {u.residentId
                                        ? <span style={{ background:'#EEF8F3', color:'#2D7A4F', borderRadius:20, padding:'3px 10px', fontSize:12, fontWeight:500 }}>Occupied</span>
                                        : <span style={{ background:'#F3F4F6', color:'#6B7280', borderRadius:20, padding:'3px 10px', fontSize:12, fontWeight:500 }}>Vacant</span>
                                    }
                                </td>
                                <td style={{ padding:'12px 16px', display:'flex', gap:8 }}>
                                    <button onClick={() => navigate(`/units/${u._id}/edit`)} style={{
                                        background:'#EEF0FF', color:'#3730A3', padding:'5px 12px',
                                        borderRadius:6, fontSize:12, fontWeight:500, cursor:'pointer', border:'none'
                                    }}>Edit</button>
                                    <button onClick={() => handleDelete(u._id)} style={{
                                        background:'#FEE2E2', color:'#991B1B', padding:'5px 12px',
                                        borderRadius:6, fontSize:12, fontWeight:500, cursor:'pointer', border:'none'
                                    }}>Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}