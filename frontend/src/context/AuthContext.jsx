// AuthContext.jsx — Jake Tran
// Global auth state: current user, login, logout, Keycloak SSO
// Wrap the entire app with <AuthProvider> so every component can access auth state

import { createContext, useContext, useEffect, useState } from 'react';
import { api } from '../lib/api.js';
import { saveAuth, saveKeycloakSession, clearAuth, getStoredUser, getAuthMode } from '../lib/auth.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser]   = useState(null);
    const [ready, setReady] = useState(false);

    // Bootstrap: restore session from localStorage or Keycloak cookie
    useEffect(() => {
        async function bootstrap() {
            try {
                const stored = getStoredUser();
                if (stored) { setUser(stored); return; }

                // If keycloak mode, try restoring from backend cookie
                if (getAuthMode() === 'keycloak') {
                    const { data } = await api.get('/auth/me');
                    if (data) { saveKeycloakSession(data); setUser(data); }
                }
            } catch {
                clearAuth();
            } finally {
                setReady(true);
            }
        }
        bootstrap();
    }, []);

    async function login(email, password) {
        const { data } = await api.post('/auth/login', { email, password });
        // decode id from JWT, then fetch full profile
        const payload = parseJwt(data.token);
        const { data: profile } = await api.get('/users/' + payload.id);
        saveAuth(data.token, profile);
        setUser(profile);
        return profile;
    }

    async function logout() {
        try { await api.post('/auth/logout', {}); } catch { /* ignore */ }
        clearAuth();
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, ready, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be inside AuthProvider');
    return ctx;
}

function parseJwt(token) {
    try { return JSON.parse(atob(token.split('.')[1])); }
    catch { return {}; }
}
