// LoginPage.jsx — Jake Tran
// Login page with JWT form + Keycloak SSO button
// Color scheme matches the Relay brand from the slide deck

import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { redirectToKeycloak } from '../../lib/auth.js';

const styles = {
    page: {
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        fontFamily: 'var(--font-sans)',
    },
    left: {
        background: 'linear-gradient(160deg, #8B3A0F 0%, #C05A2A 60%, #E8762A 100%)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '48px',
        color: '#fff',
        position: 'relative',
        overflow: 'hidden',
    },
    leftPattern: {
        position: 'absolute', inset: 0,
        backgroundImage: `radial-gradient(circle at 20% 80%, rgba(255,255,255,0.06) 0%, transparent 50%),
                          radial-gradient(circle at 80% 20%, rgba(255,255,255,0.04) 0%, transparent 50%)`,
    },
    logo: {
        display: 'flex', alignItems: 'center', gap: 10,
        fontSize: 22, fontWeight: 600, letterSpacing: '-0.5px',
        position: 'relative', zIndex: 1,
    },
    logoBox: {
        width: 36, height: 36,
        background: 'rgba(255,255,255,0.2)',
        borderRadius: 8,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18,
    },
    leftContent: {
        position: 'relative', zIndex: 1,
    },
    leftHeading: {
        fontFamily: 'var(--font-display)',
        fontSize: 42, lineHeight: 1.15,
        marginBottom: 16,
        fontWeight: 400,
    },
    leftSub: {
        fontSize: 16, opacity: 0.8, lineHeight: 1.6, maxWidth: 360,
    },
    tagline: {
        position: 'relative', zIndex: 1,
        fontSize: 13, opacity: 0.6, letterSpacing: '0.05em',
    },
    right: {
        background: '#FAFAF7',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '48px',
    },
    form: {
        width: '100%', maxWidth: 400,
    },
    formHeading: {
        fontFamily: 'var(--font-display)',
        fontSize: 32, fontWeight: 400,
        color: '#1A1008',
        marginBottom: 8,
    },
    formSub: {
        fontSize: 14, color: '#7A6050', marginBottom: 32,
    },
    label: {
        display: 'block', fontSize: 13, fontWeight: 500,
        color: '#4A3020', marginBottom: 6,
    },
    input: {
        width: '100%', padding: '11px 14px',
        border: '1.5px solid #E8DDD4',
        borderRadius: 'var(--radius-md)',
        fontSize: 14, color: '#1A1008',
        background: '#fff',
        transition: 'border-color 0.2s',
        marginBottom: 16,
    },
    btn: {
        width: '100%', padding: '12px',
        background: '#C05A2A',
        color: '#fff', fontSize: 15, fontWeight: 500,
        borderRadius: 'var(--radius-md)',
        border: 'none', cursor: 'pointer',
        transition: 'background 0.2s, transform 0.1s',
        marginBottom: 12,
    },
    btnKeycloak: {
        width: '100%', padding: '12px',
        background: '#fff',
        color: '#1A1008', fontSize: 14, fontWeight: 500,
        borderRadius: 'var(--radius-md)',
        border: '1.5px solid #E8DDD4',
        cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
        transition: 'border-color 0.2s, background 0.2s',
        marginBottom: 24,
    },
    divider: {
        display: 'flex', alignItems: 'center', gap: 12,
        color: '#B09080', fontSize: 12, marginBottom: 12,
    },
    dividerLine: { flex: 1, height: 1, background: '#E8DDD4' },
    error: {
        background: '#FEF0EE', border: '1px solid #F4C1BB',
        borderRadius: 'var(--radius-sm)',
        padding: '10px 14px', fontSize: 13, color: '#C0392B',
        marginBottom: 16,
    },
    footer: {
        textAlign: 'center', fontSize: 13, color: '#7A6050',
    },
    link: { color: '#C05A2A', fontWeight: 500 },
};

export default function LoginPage() {
    const { login } = useAuth();
    const navigate  = useNavigate();
    const [email, setEmail]       = useState('');
    const [password, setPassword] = useState('');
    const [error, setError]       = useState('');
    const [loading, setLoading]   = useState(false);

    async function handleSubmit(e) {
        e.preventDefault();
        setError(''); setLoading(true);
        try {
            const user = await login(email, password);
            // redirect based on role
            if (user.role === 'manager')    navigate('/dashboard');
            else if (user.role === 'technician') navigate('/work-orders');
            else navigate('/work-orders');
        } catch (err) {
            setError(err.message || 'Invalid email or password');
        } finally {
            setLoading(false);
        }
    }

    return (
        <div style={styles.page}>
            {/* Left panel */}
            <div style={styles.left}>
                <div style={styles.leftPattern} />
                <div style={styles.logo}>
                    <div style={styles.logoBox}>R</div>
                    Relay
                </div>
                <div style={styles.leftContent}>
                    <h1 style={styles.leftHeading}>
                        Maintenance,<br />finally organized.
                    </h1>
                    <p style={styles.leftSub}>
                        One platform for residents, managers, and technicians.
                        Every request tracked from submission to completion.
                    </p>
                </div>
                <p style={styles.tagline}>Built for Canada, starting with Toronto.</p>
            </div>

            {/* Right panel */}
            <div style={styles.right}>
                <div style={styles.form}>
                    <h2 style={styles.formHeading}>Welcome back</h2>
                    <p style={styles.formSub}>Sign in to your account to continue</p>

                    {error && <div style={styles.error}>{error}</div>}

                    <form onSubmit={handleSubmit}>
                        <label style={styles.label}>Email address</label>
                        <input
                            style={styles.input}
                            type="email" required
                            placeholder="you@example.com"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            onFocus={e => e.target.style.borderColor = '#C05A2A'}
                            onBlur={e  => e.target.style.borderColor = '#E8DDD4'}
                        />
                        <label style={styles.label}>Password</label>
                        <input
                            style={styles.input}
                            type="password" required
                            placeholder="••••••••"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            onFocus={e => e.target.style.borderColor = '#C05A2A'}
                            onBlur={e  => e.target.style.borderColor = '#E8DDD4'}
                        />
                        <button
                            type="submit"
                            style={{ ...styles.btn, opacity: loading ? 0.7 : 1 }}
                            disabled={loading}
                            onMouseEnter={e => { if (!loading) e.target.style.background = '#8B3A0F'; }}
                            onMouseLeave={e => e.target.style.background = '#C05A2A'}
                        >
                            {loading ? 'Signing in...' : 'Sign in'}
                        </button>
                    </form>

                    <div style={styles.divider}>
                        <div style={styles.dividerLine} /> or continue with <div style={styles.dividerLine} />
                    </div>

                    <button
                        style={styles.btnKeycloak}
                        onClick={redirectToKeycloak}
                        onMouseEnter={e => { e.currentTarget.style.borderColor = '#C05A2A'; e.currentTarget.style.background = '#FBF4EE'; }}
                        onMouseLeave={e => { e.currentTarget.style.borderColor = '#E8DDD4'; e.currentTarget.style.background = '#fff'; }}
                    >
                        <span style={{ fontSize: 18 }}>🔐</span>
                        Sign in with Keycloak SSO
                    </button>

                    <p style={styles.footer}>
                        No account?{' '}
                        <Link to="/register" style={styles.link}>Create one</Link>
                    </p>
                </div>
            </div>

            <style>{`
                @keyframes spin { to { transform: rotate(360deg); } }
                input:focus { border-color: #C05A2A !important; box-shadow: 0 0 0 3px rgba(192,90,42,0.1); }
            `}</style>
        </div>
    );
}
