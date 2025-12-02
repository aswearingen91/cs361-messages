'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import FileUploader from '@/app/components/FileUploader';

export default function CreatePage() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [message, setMessage] = useState(''); // For normal upload
    const [encodeMethod, setEncodeMethod] = useState<'normal' | 'stego'>('normal');

    const handleUpload = async () => {
        if (!file) {
            setStatusMessage('❌ Please select a file first.');
            return;
        }

        setUploading(true);
        setStatusMessage('');

        try {
            if (encodeMethod === 'normal') {
                const formData = new FormData();
                formData.append('file', file);
                formData.append('message', message);

                const res = await fetch('/api/upload', {
                    method: 'POST',
                    body: formData,
                });

                if (!res.ok) throw new Error('Upload failed');
                setStatusMessage('✅ File uploaded successfully!');
            } else if (encodeMethod === 'stego') {
                const STEG_URL = process.env.NEXT_PUBLIC_STEG_SERVICE_URL;
                if (!STEG_URL) throw new Error("Steg service URL missing");

                const form = new FormData();
                form.append('image', file);
                form.append('message', message);

                const resp = await fetch(`${STEG_URL}/encode`, {
                    method: 'POST',
                    body: form,
                });

                if (!resp.ok) {
                    const text = await resp.text();
                    throw new Error(`Stego encode failed: ${resp.status} ${text}`);
                }

                setStatusMessage('✅ Steganography upload successful!');
            }

            // Reset after successful upload
            setFile(null);
            setMessage('');
        } catch (err) {
            console.error(err);
            setStatusMessage('❌ Upload failed. See console for details.');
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
                paddingTop: '4rem',
                paddingBottom: '2rem',
                backgroundColor: '#f9fafb',
                fontFamily: 'sans-serif',
            }}
        >
            <h1 style={{ fontSize: '2rem', color: '#374151' }}>Create a New Message</h1>

            {/* File uploader */}
            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                <h2>Select an image:</h2>
                <FileUploader onFileSelect={setFile} />
            </div>

            {/* Encode method selector */}
            <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
                <h2>Choose upload method:</h2>
                <h4 style={{ color: '#2563eb' }}>
                    Steganography encoded messages can NOT be managed after creation since the message is encoded directly into the image.
                </h4>
                <h3 style={{ color: '#374151' }}>
                    If you want to later manage/delete your message please select "Normal Upload".
                </h3>

                <select
                    value={encodeMethod}
                    onChange={(e) => setEncodeMethod(e.target.value as any)}
                    style={{
                        marginTop: '0.5rem',
                        padding: '0.5rem',
                        fontSize: '1rem',
                        borderRadius: '0.25rem',
                        border: '1px solid #d1d5db',
                        background: 'white',
                    }}
                >
                    <option value="normal">Normal Upload (Metadata / Database)</option>
                    <option value="stego">Steganography (Hidden in Image)</option>
                </select>
            </div>

            {/* Message input for both normal and stego */}
            <div style={{ marginTop: '1rem', textAlign: 'center' }}>
                <h2>Enter your message:</h2>
                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    style={{ width: '400px', height: '100px', padding: '0.5rem', fontSize: '1rem' }}
                />
            </div>

            {/* Upload button */}
            <button
                onClick={handleUpload}
                disabled={uploading}
                style={{
                    marginTop: '1rem',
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
                {uploading ? 'Uploading...' : 'Upload'}
            </button>

            {/* Status message */}
            {statusMessage && (
                <p
                    style={{
                        marginTop: '1rem',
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
