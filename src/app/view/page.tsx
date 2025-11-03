'use client'; // 👈 Required for using browser APIs and event handlers
import { useRouter } from 'next/navigation'
import FileUploader from "@/app/components/FileUploader";

export default function Home() {

    const router = useRouter()

    const goToDelete = () => {
        router.push('/delete')
    }
    const goToHome = () => {
        router.push('/')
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

            <button
                onClick={goToHome}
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
                RETURN HOME
            </button>

            <h1 style={{ marginTop: '4rem', fontSize: '2.5rem', color: '#374151' }}>View an Existing Message</h1>

            <div>
                <h1 style={{marginTop: '2rem', fontSize: '1.5rem', color: '#374151'}}>1) Select an image:</h1>
                <FileUploader/>
            </div>

            <p style={{ marginTop: '2rem', fontSize: '1.5rem', color: '#374151' }}>2) Click view:</p>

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
                VIEW
            </button>

            <p style={{ marginTop: '2rem', fontSize: '1.5rem', color: '#374151' }}>3) View secret message output:</p>

        </main>
    );
}