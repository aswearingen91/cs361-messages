import './globals.css';
import Navbar from './navbar'; // Import the client-side navbar

export const metadata = {
    title: 'Upload App',
    description: 'Manage and view uploaded messages',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
        <body>
        <Navbar />
        <main>{children}</main>
        </body>
        </html>
    );
}
