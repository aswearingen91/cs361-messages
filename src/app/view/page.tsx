'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import FileUploader from '@/app/components/FileUploader';

export default function ViewPage() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');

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

            if (!res.ok) throw new Error('View failed');
            const data = await res.json();
            const message = data.message;
            setStatusMessage(`✅ Retrieved message: ${message}`);
        } catch (err) {
            console.error(err);
            setStatusMessage('❌ Failed to retrieve message.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <main
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'flex-start',
                padding: '1rem 1rem 2rem', // ⬅️ drastically reduced top padding
                backgroundColor: '#f9fafb',
                fontFamily: 'sans-serif',
            }}
        >
            <h1 style={{ marginTop: '0.5rem', fontSize: '2rem', color: '#374151' }}>
                View an Existing Message
            </h1>

            <div style={{ textAlign: 'center', marginTop: '0.75rem' }}>
                <h2 style={{ fontSize: '1.25rem', color: '#374151', marginBottom: '0.25rem' }}>
                    1) Select an image:
                </h2>
                <FileUploader onFileSelect={setFile} />
            </div>

            <p style={{ marginTop: '0.75rem', fontSize: '1.1rem', color: '#374151' }}>
                2) Click view:
            </p>

            <button
                onClick={handleView}
                disabled={uploading}
                style={{
                    marginTop: '0.5rem',
                    backgroundColor: uploading ? '#9ca3af' : '#3b82f6',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0.5rem',
                    padding: '0.6rem 1.25rem',
                    cursor: uploading ? 'not-allowed' : 'pointer',
                    fontSize: '1rem',
                    transition: 'background-color 0.2s',
                }}
            >
                {uploading ? 'Processing...' : 'View Message'}
            </button>

            <p style={{ marginTop: '0.75rem', fontSize: '1.1rem', color: '#374151' }}>
                3) View secret message output:
            </p>

            {statusMessage && (
                <p
                    style={{
                        marginTop: '0.5rem',
                        fontSize: '1rem',
                        color: statusMessage.startsWith('✅') ? '#16a34a' : '#dc2626',
                        maxWidth: '600px',
                        textAlign: 'center',
                    }}
                >
                    {statusMessage}
                </p>
            )}
        </main>
    );
}
