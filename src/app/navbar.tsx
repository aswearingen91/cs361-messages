'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useSession } from '@/hooks/useSession';

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();
    const { authenticated, username, loading, refresh } = useSession();

    const navItems = [
        { href: '/', label: 'Home' },
        { href: '/create', label: 'Create' },
        { href: '/view', label: 'View' },
        { href: '/delete', label: 'Delete' },
    ];

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        await refresh();  // reload session immediately
        router.push('/');
    };

    return (
        <nav className="navbar">
            {navItems.map(({ href, label }) => (
                <Link
                    key={href}
                    href={href}
                    className={pathname === href ? 'active' : ''}
                >
                    {label}
                </Link>
            ))}

            <div style={{ marginLeft: 'auto' }}>
                {loading ? (
                    <span>Loading...</span>
                ) : authenticated ? (
                    <>
                        <span>Hello {username}</span>
                        <button onClick={handleLogout} style={{ marginLeft: '1rem' }}>
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link href="/login">Login</Link>
                        <Link href="/create-account" style={{ marginLeft: '1rem' }}>
                            Create Account
                        </Link>
                    </>
                )}
            </div>
        </nav>
    );
}
