'use client';

import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';

export default function UploadListPage() {
    const [uploads, setUploads] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<string | null>(null);
    const [confirming, setConfirming] = useState<string | null>(null);

    // Fetch uploads
    useEffect(() => {
        async function fetchUploads() {
            try {
                const res = await fetch('/api/list');
                if (!res.ok) throw new Error('Failed to fetch uploads');
                const data = await res.json();
                setUploads(data.uploads || []);
            } catch (err) {
                console.error(err);
                toast.error('Failed to load uploads');
            } finally {
                setLoading(false);
            }
        }

        fetchUploads();
    }, []);

    // Delete handler (after confirmation)
    const handleDelete = async (upload: any) => {
        setConfirming(null);
        setDeleting(upload.sha256sum);
        const toastId = toast.loading('Deleting...');

        try {
            const res = await fetch('/api/delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sha256sum: upload.sha256sum }),
            });

            if (!res.ok) throw new Error('Failed to delete upload');

            setUploads((prev) => prev.filter((u) => u.sha256sum !== upload.sha256sum));
            toast.success('💨 Deleted', { id: toastId });

            toast(
                (t) => (
                    <span>
            Deleted "{upload.message}"
            <button
                className="text-blue-600 underline ml-2"
                onClick={async () => {
                    toast.dismiss(t.id);
                    await handleUndelete(upload.uuid);
                }}
            >
              Undo
            </button>
          </span>
                ),
                { duration: 15000 }
            );
        } catch (err) {
            console.error(err);
            toast.error('❌ Failed to delete upload', { id: toastId });
        } finally {
            setDeleting(null);
        }
    };

    // Undelete handler
    const handleUndelete = async (uuid: string) => {
        const toastId = toast.loading('Restoring...');
        try {
            const res = await fetch('/api/undelete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ uuid }),
            });

            if (!res.ok) throw new Error('Failed to undelete');

            const listRes = await fetch('/api/list');
            const listData = await listRes.json();
            setUploads(listData.uploads || []);

            toast.success('Image restored!', { id: toastId });
        } catch (err) {
            console.error(err);
            toast.error('Failed to restore image', { id: toastId });
        }
    };

    if (loading)
        return (
            <main className="flex items-center justify-center min-h-screen text-gray-500 text-lg">
                Loading uploads...
            </main>
        );

    return (
        <main
            className="min-h-screen bg-gray-50 flex flex-col items-center justify-start"
            style={{
                paddingTop: '4rem',
                paddingBottom: '2rem',
                paddingLeft: '2rem',
                paddingRight: '2rem',
            }}
        >
            <Toaster position="top-right" />

            <h1 style={{ marginTop: '0rem', marginBottom: '0.2rem', fontSize: '2.25rem', color: '#374151', textAlign: 'center' }}>
                Saved Messages
            </h1>
            <p style={{ marginTop: '0rem', marginBottom: '1.5rem', fontSize: '1rem', color: '#2563eb', textAlign: 'center' }}>
                <strong> (Does not include messages created using steganography.) </strong>
            </p>
            <p style={{ marginTop: '0rem', marginBottom: '1.5rem', fontSize: '1.25rem', color: '#374151', textAlign: 'center' }}>
                To delete an item click its associated delete button and follow the prompts.
            </p>



            {uploads.length === 0 ? (
                <p className="text-center text-gray-500">No uploads found.</p>
            ) : (
                <div className="card-grid">
                    {uploads.map((upload, index) => (
                        <motion.div
                            key={upload.sha256sum}
                            className="card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                        >
                            <img src={upload.image_url} alt={upload.message} />
                            <p className="message">{upload.message}</p>
                            <p className="timestamp">
                                {new Date(upload.created_at).toLocaleString()}
                            </p>
                            <button
                                className="delete"
                                onClick={() => setConfirming(upload.sha256sum)}
                                disabled={deleting === upload.sha256sum}
                            >
                                {deleting === upload.sha256sum ? 'Deleting...' : 'Delete'}
                            </button>

                            {/* 🫣 Confirmation modal */}
                            <AnimatePresence>
                                {confirming === upload.sha256sum && (
                                    <motion.div
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                        className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50"
                                    >
                                        <motion.div
                                            initial={{ scale: 0.8, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            exit={{ scale: 0.8, opacity: 0 }}
                                            className="bg-white rounded-xl p-8 shadow-xl text-center max-w-sm"
                                        >
                                            <p className="text-lg font-medium text-gray-800 mb-4">
                                                Are you *really* sure?
                                            </p>
                                            <div className="flex justify-center gap-4">
                                                <button
                                                    onClick={() => setConfirming(null)}
                                                    className="bg-gray-300 px-4 py-2 rounded-md hover:bg-gray-400"
                                                >
                                                    Cancel
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(upload)}
                                                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                                                >
                                                    Yes, delete it
                                                </button>
                                            </div>
                                        </motion.div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>
            )}
        </main>
    );
}
