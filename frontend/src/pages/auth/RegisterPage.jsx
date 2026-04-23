// RegisterPage.jsx — Jake Tran
// Self-registration for residents
// Managers and technicians are created by admin, so role is locked to 'resident' here

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { api } from '../../lib/api.js';

const s = {
    page: {
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        fontFamily: 'var(--font-sans)',
    },
    left: {
        background: 'linear-gradient(160deg, #8B3A0F 0%, #C05A2A 60%, #E8762A 100%)',
        display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', padding: '48px',
        color: '#fff', position: 'relative', overflow: 'hidden',
    },
    leftPattern: {
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(circle at 20% 80%, rgba(255,255,255,0.06) 0%, transparent 50%)`,
    },
    logo: {
        display: 'flex', alignItems: 'center', gap: 10,
        fontSize: 22, fontWeight: 600, letterSpacing: '-0.5px',
        position: 'relative', zIndex: 1,
    },
    logoBox: {
        width: 36, height: 36,
        background: 'rgba(255,255,255,0.2)',
        borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18,
    },
    steps: {
        position: 'relative', zIndex: 1,
        display: 'flex', flexDirection: 'column', gap: 20,
    },
    step: {
        display: 'flex', gap: 14, alignItems: 'flex-start',
    },
    stepNum: {
        width: 28, height: 28, borderRadius: '50%',
        background: 'rgba(255,255,255,0.2)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: 600, flexShrink: 0,
    },
    stepText: { fontSize: 14, opacity: 0.85, lineHeight: 1.5 },
    leftHeading: {
        fontFamily: 'var(--font-display)',
        fontSize: 36, lineHeight: 1.2, fontWeight: 400,
        marginBottom: 32, position: 'relative', zIndex: 1,
    },
    tagline: { fontSize: 13, opacity: 0.6, letterSpacing: '0.05em', position: 'relative', zIndex: 1 },
    right: {
        background: '#FAFAF7',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px',
    },
    form: { width: '100%', maxWidth: 420 },
    heading: {
        fontFamily: 'var(--font-display)',
        fontSize: 30, fontWeight: 400, color: '#1A1008', marginBottom: 6,
    },
    sub: { fontSize: 14, color: '#7A6050', marginBottom: 28 },
    row: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 },
    label: { display: 'block', fontSize: 13, fontWeight: 500, color: '#4A3020', marginBottom: 6 },
    input: {
        width: '100%', padding: '11px 14px',
        border: '1.5px solid #E8DDD4', borderRadius: 10,
        fontSize: 14, color: '#1A1008', background: '#fff',
        transition: 'border-color 0.2s', marginBottom: 14,
    },
    badge: {
        display: 'inline-flex', alignItems: 'center', gap: 6,
        background: '#F7EEE4', border: '1px solid #E8C8A8',
        borderRadius: 20, padding: '4px 12px',
        fontSize: 13, color: '#8B3A0F', fontWeight: 500,
        marginBottom: 20,
    },
    btn: {
        width: '100%', padding: '12px',
        background: '#C05A2A', color: '#fff',
        fontSize: 15, fontWeight: 500,
        borderRadius: 10, border: 'none', cursor: 'pointer',
        transition: 'background 0.2s', marginBottom: 20,
    },
    error:   { background: '#FEF0EE', border: '1px solid #F4C1BB', borderRadius: 6, padding: '10px 14px', fontSize: 13, color: '#C0392B', marginBottom: 14 },
    success: { background: '#EEF8F3', border: '1px solid #A8DAC0', borderRadius: 6, padding: '10px 14px', fontSize: 13, color: '#2D7A4F', marginBottom: 14 },
    footer: { textAlign: 'center', fontSize: 13, color: '#7A6050' },
    link: { color: '#C05A2A', fontWeight: 500 },
};

export default function RegisterPage() {
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', phone: '' });
    const [error, setError]     = useState('');
    const [success, setSuccess] = useState('');
    const [loading, setLoading] = useState(false);

    function update(field) {
        return e => setForm(prev => ({ ...prev, [field]: e.target.value }));
    }

    async function handleSubmit(e) {
        e.preventDefault();
        setError(''); setSuccess(''); setLoading(true);
        try {
            await api.post('/auth/register', { ...form, role: 'resident' });
            setSuccess('Account created! Redirecting to login...');
            setTimeout(() => navigate('/login'), 1500);
        } catch (err) {
            setError(err.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    }

    const inp = (field, type='text', placeholder='') => (
        <input
            style={s.input} type={type} required placeholder={placeholder}
            value={form[field]} onChange={update(field)}
            onFocus={e => e.target.style.borderColor = '#C05A2A'}
            onBlur={e  => e.target.style.borderColor = '#E8DDD4'}
        />
    );

    return (
        <div style={s.page}>
            <div style={s.left}>
                <div style={s.leftPattern} />
                <div style={s.logo}><div style={s.logoBox}>R</div> Relay</div>
                <div>
                    <h2 style={s.leftHeading}>Get started in<br />under a minute</h2>
                    <div style={s.steps}>
                        {[
                            ['1', 'Create your account with your unit details'],
                            ['2', 'Submit maintenance requests directly from the app'],
                            ['3', 'Track status from NEW to DONE in real time'],
                        ].map(([num, text]) => (
                            <div style={s.step} key={num}>
                                <div style={s.stepNum}>{num}</div>
                                <p style={s.stepText}>{text}</p>
                            </div>
                        ))}
                    </div>
                </div>
                <p style={s.tagline}>Built for Canada, starting with Toronto.</p>
            </div>

            <div style={s.right}>
                <div style={s.form}>
                    <h2 style={s.heading}>Create an account</h2>
                    <p style={s.sub}>Join as a resident to start submitting requests</p>

                    <div style={s.badge}>
                        <span>🏠</span> Resident account
                    </div>

                    {error   && <div style={s.error}>{error}</div>}
                    {success && <div style={s.success}>{success}</div>}

                    <form onSubmit={handleSubmit}>
                        <div style={s.row}>
                            <div>
                                <label style={s.label}>Full name</label>
                                {inp('name', 'text', 'Alice Nguyen')}
                            </div>
                            <div>
                                <label style={s.label}>Phone</label>
                                {inp('phone', 'tel', '416-555-0101')}
                            </div>
                        </div>
                        <label style={s.label}>Email address</label>
                        {inp('email', 'email', 'alice@example.com')}
                        <label style={s.label}>Password</label>
                        {inp('password', 'password', 'Min. 6 characters')}

                        <button
                            type="submit"
                            style={{ ...s.btn, opacity: loading ? 0.7 : 1 }}
                            disabled={loading}
                            onMouseEnter={e => { if (!loading) e.target.style.background = '#8B3A0F'; }}
                            onMouseLeave={e => e.target.style.background = '#C05A2A'}
                        >
                            {loading ? 'Creating account...' : 'Create account'}
                        </button>
                    </form>

                    <p style={s.footer}>
                        Already have an account?{' '}
                        <Link to="/login" style={s.link}>Sign in</Link>
                    </p>
                </div>
            </div>

            <style>{`input:focus { border-color: #C05A2A !important; box-shadow: 0 0 0 3px rgba(192,90,42,0.1); }`}</style>
        </div>
    );
}
