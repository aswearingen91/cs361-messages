'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from '@/hooks/useSession';

export default function CreateAccountPage() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [statusMessage, setStatusMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();
    const { refresh } = useSession();

    const handleCreateAccount = async () => {
        if (!username.trim() || !password.trim()) {
            setStatusMessage('❌ Please enter both username and password.');
            return;
        }

        setLoading(true);
        setStatusMessage('');

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Account creation failed');
            }

            setStatusMessage('✅ Account created! Logging you in...');
            await refresh(); // immediately update session
            router.push('/');
            window.location.reload(); // optional, ensures UI fully updates

        } catch (err: any) {
            console.error(err);
            setStatusMessage(`❌ ${err.message}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <main style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-start', padding: '4rem 1.5rem 2rem', backgroundColor: '#f9fafb', fontFamily: 'sans-serif' }}>
            <h1 style={{ marginTop: '0.5rem', fontSize: '2.25rem', color: '#374151' }}>Create Account</h1>
            <p style={{ marginTop: '1rem', fontSize: '1.25rem', color: '#2563eb', textAlign: 'center' }}>
                Enter a username and password to create your account
            </p>

            <h2 style={{ marginTop: '2rem', fontSize: '1.25rem', color: '#374151' }}>Username:</h2>
            <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Enter your username"
                   style={{ marginTop: '0.75rem', padding: '0.5rem 1rem', fontSize: '1rem', color: '#374151', borderRadius: '0.5rem', border: '1px solid #d1d5db', width: '300px' }} />

            <h2 style={{ marginTop: '1.5rem', fontSize: '1.25rem', color: '#374151' }}>Password:</h2>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password"
                   style={{ marginTop: '0.75rem', padding: '0.5rem 1rem', fontSize: '1rem', color: '#374151', borderRadius: '0.5rem', border: '1px solid #d1d5db', width: '300px' }} />

            <button onClick={handleCreateAccount} disabled={loading}
                    style={{ marginTop: '2rem', backgroundColor: '#10b981', color: 'white', border: 'none', borderRadius: '0.5rem', padding: '0.75rem 1.5rem', cursor: loading ? 'not-allowed' : 'pointer', fontSize: '1rem', opacity: loading ? 0.7 : 1 }}>
                {loading ? 'Creating Account...' : 'Create Account'}
            </button>

            {statusMessage && (
                <p style={{ marginTop: '1rem', fontSize: '1rem', textAlign: 'center', color: statusMessage.startsWith('✅') ? '#16a34a' : '#dc2626' }}>
                    {statusMessage}
                </p>
            )}
        </main>
    );
}
