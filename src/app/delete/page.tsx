'use client';

import { useEffect, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import { motion } from 'framer-motion';

export default function UploadListPage() {
    const [uploads, setUploads] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleting, setDeleting] = useState<string | null>(null);

    // Fetch uploads on load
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

    // Handle delete click
    const handleDelete = async (sha256sum: string) => {
        if (!confirm('Are you sure you want to delete this upload?')) return;

        setDeleting(sha256sum);
        const toastId = toast.loading('Deleting...');

        try {
            const res = await fetch('/api/delete', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ sha256sum }),
            });

            if (!res.ok) throw new Error('Failed to delete upload');

            // Optimistically remove from UI
            setUploads((prev) => prev.filter((u) => u.sha256sum !== sha256sum));

            toast.success('✅ Upload deleted successfully', { id: toastId });
        } catch (err) {
            console.error(err);
            toast.error('❌ Failed to delete upload', { id: toastId });
        } finally {
            setDeleting(null);
        }
    };

    if (loading)
        return (
            <main className="flex items-center justify-center min-h-screen text-gray-500 text-lg">
                Loading uploads...
            </main>
        );

    return (
        <main className="min-h-screen bg-gray-50 p-8">
            <Toaster position="top-right" />

            <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                Uploaded Messages
            </h1>

            {uploads.length === 0 ? (
                <p className="text-center text-gray-500">No uploads found.</p>
            ) : (
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {uploads.map((upload, index) => (
                        <motion.div
                            key={upload.sha256sum}
                            className="bg-white shadow-md rounded-2xl p-4 flex flex-col items-center"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <img
                                src={upload.image_url}
                                alt={upload.message}
                                className="w-full h-64 object-cover rounded-xl mb-4"
                            />
                            <p className="text-lg font-medium text-gray-800 mb-2 text-center">
                                {upload.message}
                            </p>
                            <p className="text-sm text-gray-500 mb-4">
                                {new Date(upload.created_at).toLocaleString()}
                            </p>
                            <button
                                onClick={() => handleDelete(upload.sha256sum)}
                                disabled={deleting === upload.sha256sum}
                                className={`w-full py-2 rounded-md font-semibold transition ${
                                    deleting === upload.sha256sum
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-red-500 hover:bg-red-600 text-white'
                                }`}
                            >
                                {deleting === upload.sha256sum ? 'Deleting...' : 'Delete'}
                            </button>
                        </motion.div>
                    ))}
                </div>
            )}
        </main>
    );
}
