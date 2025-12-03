'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from '@/hooks/useSession';
import { logout } from '@/lib/logout';

export default function Navbar() {
    const pathname = usePathname();
    const { authenticated, username, loading } = useSession();

    const navItems = [
        { href: '/', label: 'Home' },
        { href: '/create', label: 'Create' },
        { href: '/view', label: 'View' },
        { href: '/delete', label: 'Delete' },
    ];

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

            {/* Right side of nav */}
            <div style={{ marginLeft: 'auto' }}>
                {loading ? (
                    <span>Loading...</span>
                ) : authenticated ? (
                    <>
                        <span>Hello {username}</span>
                        <button onClick={logout} style={{ marginLeft: '1rem' }}>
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
