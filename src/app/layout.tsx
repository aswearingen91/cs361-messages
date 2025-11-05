import "./globals.css";
import Link from "next/link";

export const metadata = {
    title: "Secret Messenger",
    description: "A stealthy message system",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
        <body>
        {/* Navbar */}
        <nav className="navbar">
            <div className="nav-links">
                <Link href="/" className="nav-link">
                    Home
                </Link>
                <Link href="/create" className="nav-link">
                    Create
                </Link>
                <Link href="/view" className="nav-link">
                    View
                </Link>
                <Link href="/delete" className="nav-link">
                    Delete
                </Link>
            </div>
        </nav>

        <main className="page-container">{children}</main>
        </body>
        </html>
    );
}
