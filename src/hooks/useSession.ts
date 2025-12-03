'use client';

import { useEffect, useState } from 'react';

export function useSession() {
    const [session, setSession] = useState({
        authenticated: false,
        username: null as string | null,
        loading: true,
    });

    useEffect(() => {
        async function load() {
            try {
                const res = await fetch('/api/auth/session', { cache: 'no-store' });
                const data = await res.json();
                setSession({ ...data, loading: false });
            } catch {
                setSession({ authenticated: false, username: null, loading: false });
            }
        }
        //setSession({ authenticated: true, username: null, loading: false });

        load();
    }, []);

    return session;
}
