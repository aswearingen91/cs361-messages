'use client'; // 👈 Required for using browser APIs and event handlers
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';


export default function Home() {
    //const { data: session } = useSession()
    const router = useRouter()
    const handleLogout = async () => {
        await fetch("/logout", { method: "POST" });
        router.push("/login");
    };

    const goToCreate = () => {
        router.push('/create')
    }

    const goToView = () => {
        router.push('/view')
    }
    const goToDelete = () => {
        router.push('/delete')
    }
    return (
        <main style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',

            padding: '0rem',
            justifyContent: 'flex-start',
            paddingTop: '4rem', // or smaller, like '2rem'
            backgroundColor: '#f9fafb',
            fontFamily: 'sans-serif'
        }}>
            <h1 style={{ fontSize: '2rem', color: '#374151'}}>Create, View or Delete Secret Messages!</h1>

            <p style={{ marginTop: '1rem', fontSize: '1.5rem', color: '#2563eb' }}>SELECT AN AN OPTION BELOW</p>
            <h2 style={{ marginTop: '1.5rem', fontSize: '1.5rem', color: '#374151' }}>To embed a message into an image:</h2>

            <button
                onClick={goToCreate}
                style={{
                    marginTop: '0rem',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    cursor: 'pointer',
                    fontSize: '1rem'
                }}
            >
                CREATE
            </button>


            <h2 style={{ marginTop: '3rem', fontSize: '1.5rem', color: '#374151' }}>To unlock a message using an image:</h2>

            <button
                onClick={goToView}
                style={{
                    marginTop: '0rem',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    cursor: 'pointer',
                    fontSize: '1rem'
                }}
            >
                VIEW
            </button>

            <h2 style={{ marginTop: '3rem', fontSize: '1.5rem', color: '#374151' }}>To manage your existing images/messages:</h2>

            <button
                onClick={goToDelete}
                style={{
                    marginTop: '0rem',
                    backgroundColor: '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    cursor: 'pointer',
                    fontSize: '1rem'
                }}
            >
                DELETE
            </button>


            <p style={{ marginTop: '3rem', fontSize: '1.5rem', color: '#2563eb', textAlign: 'center'}}>After embedding your message, use a platform of your choice to share the associated image for others to unlock your message!</p>

        </main>
    );
}