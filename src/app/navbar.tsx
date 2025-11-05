'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const pathname = usePathname();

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
        </nav>
    );
}
