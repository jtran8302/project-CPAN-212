// UnitFormPage.jsx — Denzel Mbaki
//
// Create or edit a unit. Same component handles both cases.
// If :id param in URL → edit mode. Otherwise → create mode.
//
// What to implement:
//   - Form fields:
//       unitNumber (text, required)
//       buildingId (dropdown: fetch from GET /api/buildings)
//       floor (number, optional)
//       residentId (dropdown: fetch residents from GET /api/users?role=resident, optional)
//   - Create: POST /api/units
//   - Edit: GET /api/units/:id to prefill, then PUT /api/units/:id
//   - Duplicate unit number in same building → backend returns 409 → show error
//   - On success: redirect to UnitListPage
//
// API calls:
//   GET /api/units/:id (edit mode)
//   GET /api/buildings
//   GET /api/users?role=resident
//   POST /api/units (create)
//   PUT /api/units/:id (edit)

import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../../lib/api.js';

export default function UnitFormPage() {
    const { id } = useParams();
    const isEdit = !!id;
    const navigate = useNavigate();

    const [form, setForm] = useState({
        unitNumber: '',
        buildingId: '',
        floor: '',
        residentId: ''
    });
    const [buildings, setBuildings] = useState([]);
    const [residents, setResidents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [initialLoading, setInitialLoading] = useState(isEdit);

    useEffect(() => {
        fetchBuildings();
        fetchResidents();
        if (isEdit) {
            fetchUnit();
        }
    }, [id]);

    async function fetchBuildings() {
        try {
            const { data } = await api.get('/buildings');
            setBuildings(data);
        } catch (err) {
            setError('Failed to load buildings');
        }
    }

    async function fetchResidents() {
        try {
            const { data } = await api.get('/users?role=resident');
            setResidents(data);
        } catch (err) {
            setError('Failed to load residents');
        }
    }

    async function fetchUnit() {
        try {
            const { data } = await api.get(`/units/${id}`);
            setForm({
                unitNumber: data.unitNumber || '',
                buildingId: data.buildingId || '',
                floor: data.floor || '',
                residentId: data.residentId || ''
            });
        } catch (err) {
            setError('Failed to load unit');
        } finally {
            setInitialLoading(false);
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const payload = {
                unitNumber: form.unitNumber,
                buildingId: form.buildingId,
                floor: form.floor ? parseInt(form.floor) : null,
                residentId: form.residentId || null
            };

            if (isEdit) {
                await api.put(`/units/${id}`, payload);
            } else {
                await api.post('/units', payload);
            }

            navigate('/units');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    if (initialLoading) return <div>Loading...</div>;

    return (
        <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
            <h1>{isEdit ? 'Edit Unit' : 'Create Unit'}</h1>

            {error && (
                <div style={{
                    color: 'var(--color-error)',
                    background: '#fee',
                    padding: '10px',
                    borderRadius: 'var(--radius-sm)',
                    marginBottom: '20px'
                }}>
                    {error}
                </div>
            )}

            <form onSubmit={handleSubmit} style={{
                background: 'white',
                padding: '20px',
                borderRadius: 'var(--radius-md)',
                boxShadow: 'var(--shadow-sm)'
            }}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        Unit Number *
                    </label>
                    <input
                        type="text"
                        name="unitNumber"
                        value={form.unitNumber}
                        onChange={handleChange}
                        required
                        style={{
                            width: '100%',
                            padding: '10px',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '16px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        Building *
                    </label>
                    <select
                        name="buildingId"
                        value={form.buildingId}
                        onChange={handleChange}
                        required
                        style={{
                            width: '100%',
                            padding: '10px',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '16px'
                        }}
                    >
                        <option value="">Select Building</option>
                        {buildings.map(building => (
                            <option key={building.id} value={building.id}>
                                {building.name}
                            </option>
                        ))}
                    </select>
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        Floor
                    </label>
                    <input
                        type="number"
                        name="floor"
                        value={form.floor}
                        onChange={handleChange}
                        style={{
                            width: '100%',
                            padding: '10px',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '16px'
                        }}
                    />
                </div>

                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
                        Resident
                    </label>
                    <select
                        name="residentId"
                        value={form.residentId}
                        onChange={handleChange}
                        style={{
                            width: '100%',
                            padding: '10px',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            fontSize: '16px'
                        }}
                    >
                        <option value="">Vacant</option>
                        {residents.map(resident => (
                            <option key={resident.id} value={resident.id}>
                                {resident.firstName} {resident.lastName}
                            </option>
                        ))}
                    </select>
                </div>

                <div style={{ display: 'flex', gap: '10px' }}>
                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            background: 'var(--color-primary)',
                            color: 'white',
                            padding: '12px 24px',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: 'bold',
                            cursor: loading ? 'not-allowed' : 'pointer',
                            opacity: loading ? 0.7 : 1
                        }}
                    >
                        {loading ? 'Saving...' : (isEdit ? 'Update Unit' : 'Create Unit')}
                    </button>

                    <button
                        type="button"
                        onClick={() => navigate('/units')}
                        style={{
                            background: 'var(--color-text-muted)',
                            color: 'white',
                            padding: '12px 24px',
                            borderRadius: 'var(--radius-md)',
                            fontWeight: 'bold'
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}
