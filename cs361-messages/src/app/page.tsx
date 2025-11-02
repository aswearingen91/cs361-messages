'use client'; // 👈 Required for using browser APIs and event handlers
import { useRouter } from 'next/navigation'

export default function Home() {
    const message = "SELECT AN OPTION BELOW";
    const router = useRouter()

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
            justifyContent: 'center',
            padding: '2rem',
            backgroundColor: '#f9fafb',
            fontFamily: 'sans-serif'
        }}>
            <h1 style={{ fontSize: '2.5rem', color: '#374151' }}>Create, View or Delete</h1>
            <h1 style={{ fontSize: '2rem', color: '#374151' }}>Secret Messages! </h1>

            <p style={{ marginTop: '1rem', fontSize: '1.25rem', color: '#2563eb' }}>
                {message}
            </p>

            <p style={{ marginTop: '1rem', fontSize: '1.5rem', color: '#374151' }}>Embed a message into an image:</p>
            <button
                onClick={goToCreate}
                style={{
                    marginTop: '2rem',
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

            <p style={{ marginTop: '1rem', fontSize: '1.5rem', color: '#374151' }}>Unlock a message using an image:</p>
            <button
                onClick={goToView}
                style={{
                    marginTop: '2rem',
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

            <p style={{ marginTop: '1rem', fontSize: '1.5rem', color: '#374151' }}>Manage your existing images/messages:</p>
            <button
                onClick={goToDelete}
                style={{
                    marginTop: '2rem',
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


            <p style={{ marginTop: '1rem', fontSize: '1.5rem', color: '#374151' }}>After embedding your message, use a platform of your choice to share the associated image for others to unlock your message!</p>

        </main>
    );
}