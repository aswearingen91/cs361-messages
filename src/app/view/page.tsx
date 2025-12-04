'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import FileUploader from '@/app/components/FileUploader';

export default function ViewPage() {
    const router = useRouter();
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [statusMessage, setStatusMessage] = useState('');
    const [decodedMessage, setDecodedMessage] = useState(''); // NEW
    // NEW: Toggle to censor/filter banned words
    const [applyFilter, setApplyFilter] = useState(false);


    const [decodeMethod, setDecodeMethod] = useState<'normal' | 'stego'>('normal');

    const handleView = async () => {
        if (!file) {
            setStatusMessage('❌ Please select a file first.');
            setDecodedMessage('');
            return;
        }

        setUploading(true);
        setStatusMessage('');
        setDecodedMessage('');

        try {
            let message: string | null = null;

            if (decodeMethod === 'normal') {
                const formData = new FormData();
                formData.append('file', file);

                const res = await fetch('/api/view', {
                    method: 'POST',
                    body: formData,
                });

                if (!res.ok) throw new Error('View failed');

                const data = await res.json();
                message = data.message;

            } else if (decodeMethod === 'stego') {
                const STEG_URL = process.env.NEXT_PUBLIC_STEG_SERVICE_URL;
                if (!STEG_URL) {
                    throw new Error("Steg service URL missing: set NEXT_PUBLIC_STEG_SERVICE_URL");
                }

                const form = new FormData();
                form.append("image", file);

                const resp = await fetch(`${STEG_URL}/decode`, {
                    method: "POST",
                    body: form
                });

                if (!resp.ok) throw new Error("Stego decode failed");

                const stegoData = await resp.json();
                message = stegoData.message;
            }

            setStatusMessage('✅ Message retrieved successfully');
            // Optional filtering
            if (applyFilter && message) {
                try {
                    const filterRes = await fetch('/api/filter', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ message }),
                    });

                    if (filterRes.ok) {
                        const filtered = await filterRes.json();
                        message = filtered.filtered;
                    }
                } catch {}
            }


            setDecodedMessage(message || '');

        } catch (err) {
            console.error(err);
            setStatusMessage('❌ Failed to retrieve message. This image may not have an associated message. Please select another decoding method and try again.');
            setDecodedMessage('');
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
                alignItems: 'center',
                justifyContent: 'flex-start',
                paddingTop: '4rem',
                paddingBottom: '2rem',
                backgroundColor: '#f9fafb',
                fontFamily: 'sans-serif',
            }}
        >
            <h1 style={{ marginTop: '0rem', fontSize: '2.25rem', color: '#374151' }}>
                View an Existing Message
            </h1>
            <p style={{ marginTop: '0rem', fontSize: '1.25rem', color: '#374151', textAlign: 'center' }}>
               To unlock a secret message follow the steps bellow.
            </p>
            <p style={{ marginTop: '1rem', fontSize: '1.25rem', color: '#2563eb', textAlign: 'center', marginBottom: '0rem' }}>
                <strong>Step 1:</strong> Select an image:            </p>
            <p style={{ marginTop: '.4rem', fontSize: '1rem', color: '#4b5563', textAlign: 'center', marginBottom: '0rem'}}>
                The image you use must already have an existing message associated with it.
            </p>

            <div style={{ marginTop: '0rem', textAlign: 'center', marginBottom: '0rem' }}>
                <FileUploader onFileSelect={setFile} />
            </div>

            <p style={{ marginTop: '2rem', fontSize: '1.25rem', color: '#2563eb', textAlign: 'center', marginBottom: '.5rem' }}>
                <strong>Step 2:</strong> Choose decoding method: </p>

            <p style={{ marginTop: '0rem', fontSize: '1rem', color: '#4b5563', textAlign: 'center', marginBottom: 0}}>
                <strong> Regular:</strong> Standard storage in users account, can be managed/deleted. <br/>
                <strong>Steganography:</strong> Hidden in the pixels of the image, not stored in users account.
            </p>

            {/* Decode Selector */}
            <div style={{ marginTop: '0rem', textAlign: 'center' }}>
                <select
                    value={decodeMethod}
                    onChange={(e) => setDecodeMethod(e.target.value as any)}
                    style={{
                        marginTop: '0.5rem',
                        padding: '0.5rem',
                        fontSize: '1rem',
                        borderRadius: '0.25rem',
                        border: '1px solid #d1d5db',
                        background: 'white',
                    }}
                >
                    <option value="normal">Regular</option>
                    <option value="stego">Steganography</option>
                </select>
            </div>

            <p style={{ marginTop: '2rem', fontSize: '1.25rem', color: '#2563eb', textAlign: 'center', marginBottom: '0rem' }}>
                <strong>Optional:</strong> Filter offensive words:            </p>
            <p style={{ marginTop: '.4rem', fontSize: '1rem', color: '#4b5563', textAlign: 'center', marginBottom: '0rem'}}>
                Sensor common words that may be considered offensive or triggering.
            </p>
            {/* Filter Toggle */}
            <div style={{ marginTop: '0rem', marginBottom: '2rem', textAlign: 'center' }}>
                <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '0.5rem' }}>
                    <input
                        type="checkbox"
                        checked={applyFilter}
                        onChange={(e) => setApplyFilter(e.target.checked)}
                        style={{ marginRight: '0.5rem' }}
                    />
                    Censor inappropriate words
                </label>
            </div>

            <button
                onClick={handleView}
                disabled={uploading}
                style={{
                    marginTop: '0.75rem',
                    backgroundColor: uploading ? '#9ca3af' : '#10b981',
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

            {statusMessage && (
                <p
                    style={{
                        marginTop: '0.75rem',
                        fontSize: '1rem',
                        color: statusMessage.startsWith('✅') ? '#16a34a' : '#dc2626',
                        maxWidth: '600px',
                        textAlign: 'center',
                    }}
                >
                    {statusMessage}
                </p>
            )}

            {/* NEW: Message Output Box */}
            {decodedMessage && (
                <div
                    style={{
                        marginTop: '1rem',
                        padding: '1rem',
                        backgroundColor: 'white',
                        borderRadius: '0.5rem',
                        border: '1px solid #d1d5db',
                        maxWidth: '600px',
                        width: '100%',
                        fontSize: '1.1rem',
                        color: '#111827',

                        // ★ Key fixes:
                        whiteSpace: 'pre-wrap',      // preserve newlines
                        overflowWrap: 'anywhere',    // break long strings anywhere
                        wordBreak: 'break-word',     // force wrap very long words
                        textAlign: 'left',           // makes long messages readable
                        maxHeight: '300px',          // prevent huge overflow
                        overflowY: 'auto',           // scroll if too tall
                    }}
                >
                    {decodedMessage}
                </div>
            )}
        </main>
    );
}
