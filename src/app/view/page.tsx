'use client';
import { useRouter } from 'next/navigation'
import { useState } from 'react';
import FileUploader from "@/app/components/FileUploader";

export default function Home() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');

    const goToDelete = () => router.push('/delete');
    const goToHome = () => router.push('/');

    const handleView = async () => {
        if (!file) {
            setStatusMessage('❌ Please select a file first.');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);

        setUploading(true);
        setStatusMessage('');

        try {
            const res = await fetch('/api/view', {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) throw new Error('Upload failed');
            const data = await res.json();
            const message = data.message;
            setStatusMessage(`✅ Retrieved message: ${message}`);
        } catch (err) {
            console.error(err);
            setStatusMessage('❌ Upload failed.');
        } finally {
            setUploading(false);
        }
    };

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

            <h1 style={{ marginTop: '4rem', fontSize: '2.5rem', color: '#374151' }}>
                View an Existing Message
            </h1>

            <div>
                <h1 style={{ marginTop: '2rem', fontSize: '1.5rem', color: '#374151' }}>
                    1) Select an image:
                </h1>
                <FileUploader onFileSelect={setFile} />
            </div>

            <p style={{ marginTop: '2rem', fontSize: '1.5rem', color: '#374151' }}>
                2) Click view:
            </p>

            <button
                onClick={handleView}
                disabled={uploading}
                style={{
                    marginTop: '2rem',
                    backgroundColor: uploading ? '#9ca3af' : '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    padding: '0.75rem 1.5rem',
                    cursor: uploading ? 'not-allowed' : 'pointer',
                    fontSize: '1rem'
                }}
            >
                {uploading ? 'Uploading...' : 'VIEW'}
            </button>

            <p style={{ marginTop: '2rem', fontSize: '1.5rem', color: '#374151' }}>
                3) View secret message output:
            </p>

            {statusMessage && (
                <p style={{ marginTop: '1rem', fontSize: '1rem', color: '#111827' }}>
                    {statusMessage}
                </p>
            )}
        </main>
    );
}
