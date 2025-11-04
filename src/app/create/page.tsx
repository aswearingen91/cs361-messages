'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import FileUploader from '../components/FileUploader';

export default function CreatePage() {
    const router = useRouter();
    const [message, setMessage] = useState('');           // Status / uploaded file info
    const [uploading, setUploading] = useState(false);    // Uploading state
    const [file, setFile] = useState<File | null>(null); // Selected file

    const goToDelete = () => router.push('/delete');
    const goToHome = () => router.push('/');

    const handleUpload = async () => {
        if (!file) {
            setMessage("❌ Please select a file first.");
            return;
        }

        const formData = new FormData();
        formData.append('file', file);

        setUploading(true);
        setMessage('');

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });

            if (!res.ok) throw new Error('Upload failed');
            const data = await res.json();

            // Display filename if returned by API, otherwise URL
            setMessage(`✅ File uploaded: ${data.filename ?? data.url}`);
        } catch (err) {
            console.error(err);
            setMessage('❌ Upload failed.');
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
                Create a Secret Message
            </h1>

            <p style={{ marginTop: '2rem', fontSize: '1.5rem', color: '#374151' }}>
                1) Type your message:
            </p>

            <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Enter your secret message"
                style={{
                    marginTop: '1rem',
                    padding: '0.5rem 1rem',
                    fontSize: '1rem',
                    color: '#374151',
                    borderRadius: '0.5rem',
                    border: '1px solid #d1d5db',
                    width: '300px'
                }}
            />

            <div>
                <h2 style={{ marginTop: '2rem', fontSize: '1.5rem', color: '#374151' }}>
                    2) Select an image:
                </h2>

                {/* Pass setFile callback to FileUploader */}
                <FileUploader onFileSelect={(f: File) => setFile(f)} />

                <button
                    onClick={handleUpload}
                    disabled={uploading || !file}
                    style={{
                        marginTop: '1rem',
                        backgroundColor: '#10b981',
                        color: 'white',
                        border: 'none',
                        borderRadius: '0.5rem',
                        padding: '0.75rem 1.5rem',
                        cursor: 'pointer',
                        fontSize: '1rem'
                    }}
                >
                    {uploading ? 'Uploading...' : 'Upload'}
                </button>
            </div>

            {message && (
                <p style={{ marginTop: '1rem', fontSize: '1rem', color: '#374151' }}>
                    {message}
                </p>
            )}
        </main>
    );
}
