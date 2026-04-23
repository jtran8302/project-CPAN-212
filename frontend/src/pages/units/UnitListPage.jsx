// UnitListPage.jsx — Denzel Mbaki
//
// Lists units, optionally filtered by building.
// Accessible to managers only.
//
// What to implement:
//   - Fetch units from GET /api/units or GET /api/units?buildingId=xxx
//   - Building filter dropdown at the top (fetch buildings from GET /api/buildings)
//   - Display as table: unit number, floor, building name, resident name (if occupied) or "Vacant"
//   - "Add Unit" button in the header
//   - Edit button on each row → navigate to UnitFormPage
//   - Delete button on each row (DELETE /api/units/:id)
//     If unit has work orders, delete will fail — show error from backend
//
// API calls:
//   GET /api/units?buildingId=xxx
//   GET /api/buildings
//   DELETE /api/units/:id
//
// Only accessible to managers (use ProtectedRoute roles={['manager']})

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../lib/api.js';

export default function UnitListPage() {
    const [units, setUnits] = useState([]);
    const [buildings, setBuildings] = useState([]);
    const [selectedBuildingId, setSelectedBuildingId] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchBuildings();
    }, []);

    useEffect(() => {
        fetchUnits();
    }, [selectedBuildingId]);

    async function fetchBuildings() {
        try {
            const { data } = await api.get('/buildings');
            setBuildings(data);
        } catch (err) {
            setError('Failed to load buildings');
        }
    }

    async function fetchUnits() {
        try {
            setLoading(true);
            const query = selectedBuildingId ? `?buildingId=${selectedBuildingId}` : '';
            const { data } = await api.get(`/units${query}`);
            setUnits(data);
        } catch (err) {
            setError('Failed to load units');
        } finally {
            setLoading(false);
        }
    }

    async function handleDelete(unitId) {
        if (!confirm('Are you sure you want to delete this unit?')) return;

        try {
            await api.delete(`/units/${unitId}`);
            setUnits(units.filter(u => u.id !== unitId));
        } catch (err) {
            alert(`Failed to delete unit: ${err.message}`);
        }
    }

    if (loading) return <div>Loading...</div>;
    if (error) return <div style={{ color: 'var(--color-error)' }}>{error}</div>;

    return (
        <div style={{ padding: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
                <h1>Units</h1>
                <button
                    onClick={() => navigate('/units/new')}
                    style={{
                        background: 'var(--color-primary)',
                        color: 'white',
                        padding: '10px 20px',
                        borderRadius: 'var(--radius-md)',
                        fontWeight: 'bold'
                    }}
                >
                    Add Unit
                </button>
            </div>

            <div style={{ marginBottom: '20px' }}>
                <label style={{ marginRight: '10px' }}>Filter by Building:</label>
                <select
                    value={selectedBuildingId}
                    onChange={(e) => setSelectedBuildingId(e.target.value)}
                    style={{
                        padding: '8px',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-sm)'
                    }}
                >
                    <option value="">All Buildings</option>
                    {buildings.map(building => (
                        <option key={building.id} value={building.id}>
                            {building.name}
                        </option>
                    ))}
                </select>
            </div>

            <table style={{
                width: '100%',
                borderCollapse: 'collapse',
                background: 'white',
                borderRadius: 'var(--radius-md)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-sm)'
            }}>
                <thead>
                    <tr style={{ background: 'var(--color-cream)' }}>
                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--color-border)' }}>Unit Number</th>
                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--color-border)' }}>Floor</th>
                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--color-border)' }}>Building</th>
                        <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid var(--color-border)' }}>Resident</th>
                        <th style={{ padding: '12px', textAlign: 'center', borderBottom: '1px solid var(--color-border)' }}>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {units.map(unit => (
                        <tr key={unit.id} style={{ borderBottom: '1px solid var(--color-border)' }}>
                            <td style={{ padding: '12px' }}>{unit.unitNumber}</td>
                            <td style={{ padding: '12px' }}>{unit.floor || '-'}</td>
                            <td style={{ padding: '12px' }}>{unit.building?.name || 'Unknown'}</td>
                            <td style={{ padding: '12px' }}>{unit.resident ? `${unit.resident.firstName} ${unit.resident.lastName}` : 'Vacant'}</td>
                            <td style={{ padding: '12px', textAlign: 'center' }}>
                                <button
                                    onClick={() => navigate(`/units/${unit.id}/edit`)}
                                    style={{
                                        background: 'var(--color-primary-lt)',
                                        color: 'white',
                                        padding: '6px 12px',
                                        borderRadius: 'var(--radius-sm)',
                                        marginRight: '8px',
                                        fontSize: '14px'
                                    }}
                                >
                                    Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(unit.id)}
                                    style={{
                                        background: 'var(--color-error)',
                                        color: 'white',
                                        padding: '6px 12px',
                                        borderRadius: 'var(--radius-sm)',
                                        fontSize: '14px'
                                    }}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {units.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px', color: 'var(--color-text-muted)' }}>
                    No units found.
                </div>
            )}
        </div>
    );
}
