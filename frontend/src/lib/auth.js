// auth.js — Jake Tran
// Client-side auth helpers: token storage, user session, Keycloak SSO redirect

const TOKEN_KEY = 'relay_token';
const USER_KEY  = 'relay_user';
const MODE_KEY  = 'relay_auth_mode'; // 'jwt' | 'keycloak'

export function saveToken(token) { localStorage.setItem(TOKEN_KEY, token); }
export function getToken()       { return localStorage.getItem(TOKEN_KEY); }
export function clearToken()     { localStorage.removeItem(TOKEN_KEY); }

export function saveUser(user) { localStorage.setItem(USER_KEY, JSON.stringify(user)); }
export function getStoredUser() {
    try { const r = localStorage.getItem(USER_KEY); return r ? JSON.parse(r) : null; }
    catch { return null; }
}
export function clearUser() { localStorage.removeItem(USER_KEY); }

export function saveAuthMode(mode) { localStorage.setItem(MODE_KEY, mode); }
export function getAuthMode()      { return localStorage.getItem(MODE_KEY) || 'jwt'; }

export function saveAuth(token, user) {
    saveToken(token); saveUser(user); saveAuthMode('jwt');
}

export function saveKeycloakSession(user) {
    saveUser(user); saveAuthMode('keycloak');
    // token managed via httpOnly cookie by backend
}

export function clearAuth() {
    clearToken(); clearUser(); localStorage.removeItem(MODE_KEY);
}

// Redirect browser to Keycloak SSO login page
// Backend handles OAuth2 callback at /api/auth/keycloak/callback
export function redirectToKeycloak() {
    const keycloakUrl = import.meta.env.VITE_KEYCLOAK_URL;
    const realm       = import.meta.env.VITE_KEYCLOAK_REALM;
    const clientId    = import.meta.env.VITE_KEYCLOAK_CLIENT_ID;
    const redirectUri = encodeURIComponent(`${window.location.origin}/api/auth/keycloak/callback`);
    const ssoUrl = `${keycloakUrl}/realms/${realm}/protocol/openid-connect/auth` +
        `?client_id=${clientId}&redirect_uri=${redirectUri}&response_type=code&scope=openid`;
    window.location.href = ssoUrl;
}
