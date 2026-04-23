// api.js — Jake Tran
// Central API client — attaches JWT token to every request automatically
// All components call these functions instead of fetch() directly

import { getToken, getAuthMode } from './auth.js';

const BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export async function apiRequest(path, { method = 'GET', body, useAuthHeader = true } = {}) {
    const headers = { 'Content-Type': 'application/json' };

    // attach JWT for embedded auth mode
    if (useAuthHeader && getAuthMode() === 'jwt') {
        const token = getToken();
        if (token) headers['Authorization'] = `Bearer ${token}`;
    }

    const res = await fetch(`${BASE}${path}`, {
        method,
        headers,
        credentials: 'include', // needed for Keycloak cookie-based session
        body: body ? JSON.stringify(body) : undefined,
    });

    const data = await res.json().catch(() => null);

    if (!res.ok) {
        const message = data?.error || `Request failed: ${res.status}`;
        throw new Error(message);
    }

    return { data, status: res.status };
}

// Convenience helpers
export const api = {
    get:    (path)         => apiRequest(path),
    post:   (path, body)   => apiRequest(path, { method: 'POST',   body }),
    put:    (path, body)   => apiRequest(path, { method: 'PUT',    body }),
    patch:  (path, body)   => apiRequest(path, { method: 'PATCH',  body }),
    delete: (path)         => apiRequest(path, { method: 'DELETE' }),
};
