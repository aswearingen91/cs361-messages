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
            <h1 style={{ marginTop: '0rem', fontSize: '2rem', color: '#374151'}}>
                Welcome to the Secret Message Service!
            </h1>

            <p style={{ marginTop: '0rem', fontSize: '1.25rem', color: '#4b5563', textAlign: 'center' }}>
            <strong> Before You Start: </strong> Please Login.
            </p>

            <p style={{ marginTop: '0rem', fontSize: '1.25rem', color: '#4b5563', textAlign: 'center' }}>
                <strong> Then:</strong> Select An Option Below.
            </p>

            <h2 style={{ marginTop: '1rem', marginBottom: '0rem', fontSize: '1.5rem', color: '#2563eb' }}>
                To create a secret message:
            </h2>
            <p style={{ fontSize: '1rem', color: '#4b5563', textAlign: 'center' }}>
                Choose an image from your device and enter the message you want to hide. <br/>
                Once your message is created, the image can be shared with others, who can unlock the message using our service.
            </p>

            <button
                onClick={goToCreate}
                style={{
                    marginTop: '0rem',
                    backgroundColor: '#10b981',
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

            <h2 style={{ marginTop: '3rem', marginBottom: '0rem', fontSize: '1.5rem', color: '#2563eb' }}>
                To unlock a secret message:
            </h2>
            <p style={{ fontSize: '1rem', color: '#4b5563', textAlign: 'center' }}>
                Select an image that has an existing hidden message and choose the decoding method you want to use. <br/>
                This allows you to reveal the hidden message securely and safely.
            </p>

            <button
                onClick={goToView}
                style={{
                    marginTop: '0rem',
                    backgroundColor: '#10b981',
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

            <h2 style={{ marginTop: '3rem', marginBottom: '0rem', fontSize: '1.5rem', color: '#2563eb' }}>
                To manage your existing messages:
            </h2>
            <p style={{ fontSize: '1rem', color: '#4b5563', textAlign: 'center' }}>
                View a list of all the "Regular Method" images and messages you have uploaded. <br/>
                Delete messages and images that are no longer needed.
            </p>
            <button
                onClick={goToDelete}
                style={{
                    marginTop: '0rem',
                    backgroundColor: '#10b981',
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

        </main>
    );
}