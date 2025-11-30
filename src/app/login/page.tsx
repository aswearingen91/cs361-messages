'use client';

import { useState } from 'react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [statusMessage, setStatusMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const AUTH_URL = process.env.NEXT_PUBLIC_AUTH_URL;

    const handleLogin = async () => {
        if (!email.trim() || !password.trim()) {
            setStatusMessage('❌ Please enter both username and password.');
            return;
        }

        setLoading(true);
        setStatusMessage('');


        try {
            const res = await fetch(AUTH_URL!, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            if (!res.ok) {
                const text = await res.text();
                console.error('Login failed response:', text);
                throw new Error('Login failed');
            }

            setStatusMessage('✅ Login successful! Redirecting...');

            // you can redirect here if needed:
            // router.push('/dashboard');

        } catch (err) {
            console.error(err);
            setStatusMessage('❌ Login failed. Check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <main
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                padding: '4rem 1.5rem 2rem',
                backgroundColor: '#f9fafb',
                fontFamily: 'sans-serif',
            }}
        >
            <h1 style={{ marginTop: '0.5rem', fontSize: '2.25rem', color: '#374151' }}>
                Login
            </h1>

            <p style={{ marginTop: '1rem', fontSize: '1.25rem', color: '#2563eb', textAlign: 'center' }}>
                Enter your credentials to continue
            </p>

            {/* username */}
            <h2 style={{ marginTop: '2rem', fontSize: '1.25rem', color: '#374151' }}>
                Username:
            </h2>
            <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your username"
                style={{
                    marginTop: '0.75rem',
                    padding: '0.5rem 1rem',
                    fontSize: '1rem',
                    color: '#374151',
                    borderRadius: '0.5rem',
                    border: '1px solid #d1d5db',
                    width: '300px',
                }}
            />

            {/* Password */}
            <h2 style={{ marginTop: '1.5rem', fontSize: '1.25rem', color: '#374151' }}>
                Password:
            </h2>
            <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                style={{
                    marginTop: '0.75rem',
                    padding: '0.5rem 1rem',
                    fontSize: '1rem',
                    color: '#374151',
                    borderRadius: '0.5rem',
                    border: '1px solid #d1d5db',
                    width: '300px',
                }}
            />

            <button
                onClick={handleLogin}
                disabled={loading}
                style={{
                    marginTop: '2rem',
                    backgroundColor: '#10b981',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    fontSize: '1rem',
                    opacity: loading ? 0.7 : 1,
                }}
            >
                {loading ? 'Logging in...' : 'Login'}
            </button>

            {statusMessage && (
                <p
                    style={{
                        marginTop: '1rem',
                        fontSize: '1rem',
                        textAlign: 'center',
                        color: statusMessage.startsWith('✅') ? '#16a34a' : '#dc2626',
                    }}
                >
                    {statusMessage}
                </p>
            )}
        </main>
    );
}
