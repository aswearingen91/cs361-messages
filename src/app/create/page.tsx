'use client';

import { useState } from 'react';
import FileUploader from '../components/FileUploader';
import * as steg from '@/lib/steg';

export default function CreatePage() {
    const [userMessage, setUserMessage] = useState('');
    const [statusMessage, setStatusMessage] = useState('');
    const [uploading, setUploading] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [uploaderKey, setUploaderKey] = useState(0);

    const [mode, setMode] = useState<'regular' | 'steg'>('regular');

    const handleUpload = async () => {
        if (!file) {
            setStatusMessage('❌ Please select a file first.');
            return;
        }

        if (!userMessage.trim()) {
            setStatusMessage('❌ Please enter a message.');
            return;
        }

        setUploading(true);
        setStatusMessage('');

        try {
            if (mode === 'regular') {
                const formData = new FormData();
                formData.append('file', file);
                formData.append('message', userMessage);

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
            }

            if (mode === 'steg') {
                const encodedBlob = await steg.encode(file, userMessage);

                // Trigger download
                const url = URL.createObjectURL(encodedBlob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'encoded.png';
                a.click();

                setStatusMessage('✅ Your message was hidden inside the image successfully!');
            }

            // Reset
            setUserMessage('');
            setFile(null);
            setUploaderKey(prev => prev + 1);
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
            <h1 style={{ marginTop: '0rem', fontSize: '2.25rem', color: '#374151' }}>
                Create a Secret Message
            </h1>

            <p style={{ marginTop: '0rem', fontSize: '1.25rem', color: '#2563eb', textAlign: 'center' }}>
                <strong>Step 1:</strong> Choose a method below to embed your message.
            </p>
            <p style={{ fontSize: '1rem', color: '#4b5563', textAlign: 'center', marginTop: 0}}>
            <strong> Regular:</strong> Standard storage in users account, can be managed/deleted. <br/>
                <strong>Steganography:</strong> Hidden in the pixels of the image, not stored in users account.
            </p>

            {/* Mode selector */}
            <div style={{ marginTop: '.1rem', display: 'flex', gap: '1rem' }}>
                <button
                    onClick={() => setMode('regular')}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '0.5rem',
                        border: '1px solid #d1d5db',
                        backgroundColor: mode === 'regular' ? '#10b981' : 'white',
                        color: mode === 'regular' ? 'white' : '#374151',
                        cursor: 'pointer',
                        fontSize: '1rem',
                    }}
                >
                    Regular Upload
                </button>

                <button
                    onClick={() => setMode('steg')}
                    style={{
                        padding: '0.5rem 1rem',
                        borderRadius: '0.5rem',
                        border: '1px solid #d1d5db',
                        backgroundColor: mode === 'steg' ? '#10b981' : 'white',
                        color: mode === 'steg' ? 'white' : '#374151',
                        cursor: 'pointer',
                        fontSize: '1rem',
                    }}
                >
                    Encode Message (Steganography)
                </button>
            </div>

            {/* Message input */}
            <p style={{ marginTop: '2rem', fontSize: '1.25rem', color: '#2563eb', textAlign: 'center', marginBottom: '0rem' }}>
                <strong>Step 2:</strong> Type your message:
            </p>
            <p style={{ fontSize: '1rem', color: '#4b5563', textAlign: 'center', maxWidth: '400px' }}>
                Enter the text you want to go with your image.<br />
            </p>
            <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                placeholder="Enter your message"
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


            <p style={{ marginTop: '2rem', fontSize: '1.25rem', color: '#2563eb', textAlign: 'center', marginBottom: '0rem' }}>
                <strong>Step 3:</strong> Select an image:
            </p>
            <p style={{ fontSize: '1rem', color: '#4b5563', textAlign: 'center', maxWidth: '400px' }}>
                Image must be a PNG or JPEG a file.<br />
            </p>

            {/* File uploader */}
            <div style={{ marginTop: '0rem' }}>

                <FileUploader key={uploaderKey} onFileSelect={(f: File) => setFile(f)} />

                <button
                    onClick={handleUpload}
                    disabled={uploading || !file || !userMessage.trim()}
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
                    {uploading ? 'Uploading...' : mode === 'steg' ? 'Encode & Download' : 'Upload'}
                </button>
            </div>

            {/* Status */}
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
                    marginTop: '1.5rem',
                    fontSize: '1.25rem',
                    color: '#2563eb',
                    textAlign: 'center',
                    maxWidth: '90%',
                }}
            >
            </p>
            <p style={{ marginTop: '0rem', fontSize: '1.25rem', color: '#2563eb', textAlign: 'center', marginBottom: '1rem' }}>
                <strong> What to do after you've created a message? </strong>
            </p>

            <p style={{ marginTop: '0rem', fontSize: '1rem', color: '#374151', textAlign: 'center', marginBottom: '0rem' }}>
            <strong>Regular:</strong> Share the original photo used for others to unlock the message saved to our database.
                <br/>
                <br/>
                <strong> Steganography: </strong> Share the auto-downloaded embedded image for others to extract your message.
            </p>
        </main>
    );
}
