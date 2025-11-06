'use client';

import { useState } from 'react';
import FileUploader from '../components/FileUploader';

export default function CreatePage() {
    const [userMessage, setUserMessage] = useState('');
    const [statusMessage, setStatusMessage] = useState('');
    const [uploading, setUploading] = useState(false);
    const [file, setFile] = useState<File | null>(null);

    // 🧩 Used to reset FileUploader by changing its key
    const [uploaderKey, setUploaderKey] = useState(0);

    const handleUpload = async () => {
        if (!file) {
            setStatusMessage('❌ Please select a file first.');
            return;
        }

        if (!userMessage.trim()) {
            setStatusMessage('❌ Please enter a message.');
            return;
        }

        const formData = new FormData();
        formData.append('file', file);
        formData.append('message', userMessage);

        setUploading(true);
        setStatusMessage('');

        try {
            const res = await fetch('/api/upload', {
                method: 'POST',
                body: formData,
            });

            if (res.status === 409) {
                setStatusMessage('⚠️ This image has already been used. Please select a new one.');
                return;
            }

            if (!res.ok) {
                const text = await res.text();
                console.error('Upload failed response:', text);
                throw new Error('Upload failed');
            }

            const data = await res.json();

            setStatusMessage(`✅ Message created successfully for image: ${data.filename ?? 'your file'}`);

            // 🧹 Reset input + file + uploader UI
            setUserMessage('');
            setFile(null);
            setUploaderKey(prev => prev + 1); // re-renders FileUploader to clear selection
        } catch (err) {
            console.error(err);
            setStatusMessage('❌ Upload failed. Please try again.');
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
                padding: '4rem 1.5rem 2rem',
                backgroundColor: '#f9fafb',
                fontFamily: 'sans-serif',
            }}
        >
            <h1 style={{ marginTop: '0.5rem', fontSize: '2.25rem', color: '#374151' }}>
                Create a Secret Message
            </h1>

            <p style={{ marginTop: '1rem', fontSize: '1.5rem', color: '#2563eb', textAlign: 'center' }}>
                TO CREATE A SECRET MESSAGE FOLLOW THE STEPS BELOW
            </p>

            <h2 style={{ marginTop: '1rem', fontSize: '1.5rem', color: '#374151' }}>
                1) Type your message:
            </h2>

            <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                placeholder="Enter your secret message"
                style={{
                    marginTop: '0.75rem',
                    padding: '0.5rem 1rem',
                    fontSize: '1rem',
                    color: '#374151',
                    borderRadius: '0.5rem',
                    border: '1px solid #d1d5db',
                    width: '300px',
                }}
            />

            <div>
                <h2 style={{ marginTop: '2rem', fontSize: '1.5rem', color: '#374151' }}>
                    2) Select an image:
                </h2>

                {/* 🪄 Key ensures the uploader resets */}
                <FileUploader key={uploaderKey} onFileSelect={(f: File) => setFile(f)} />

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
                        cursor: uploading ? 'not-allowed' : 'pointer',
                        fontSize: '1rem',
                        opacity: uploading ? 0.7 : 1,
                    }}
                >
                    {uploading ? 'Uploading...' : 'Upload'}
                </button>
            </div>

            {statusMessage && (
                <p
                    style={{
                        marginTop: '0.75rem',
                        fontSize: '1rem',
                        textAlign: 'center',
                        color: statusMessage.startsWith('✅') ? '#16a34a' : '#dc2626',
                        maxWidth: '90%',
                    }}
                >
                    {statusMessage}
                </p>
            )}

            <p
                style={{
                    marginTop: '3rem',
                    fontSize: '1.5rem',
                    color: '#2563eb',
                    textAlign: 'center',
                    maxWidth: '90%',
                }}
            >
                Once your message is created, share the associated image with others for them to unlock your message!
            </p>
        </main>
    );
}
