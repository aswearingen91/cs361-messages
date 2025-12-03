'use client';

import { useEffect, useState, useCallback } from 'react';

export function useSession() {
    const [session, setSession] = useState({
        authenticated: false,
        username: null as string | null,
        loading: true,
    });

    const loadSession = useCallback(async () => {
        setSession(prev => ({ ...prev, loading: true }));
        try {
            const res = await fetch('/api/auth/session', { cache: 'no-store' });
            const data = await res.json();
            setSession({ ...data, loading: false });
        } catch {
            setSession({ authenticated: false, username: null, loading: false });
        }
    }, []);

    useEffect(() => {
        loadSession();
    }, [loadSession]);

    return { ...session, refresh: loadSession };
}
