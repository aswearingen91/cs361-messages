'use client';
import { useState } from 'react'; // 👈 Import useState
import { useRouter } from 'next/navigation'
import FileUploader from "../components/FileUploader";

export default function Home() {
    const router = useRouter();
    const [message, setMessage] = useState(''); // 👈 State for the input
    const [uploading, setUploading] = useState(false); // Optional if you want to track upload

    const goToDelete = () => {
        router.push('/delete')
    }
    const goToHome = () => {
        router.push('/')
    }

    const handleUpload = async () => {
        let file = null;
        if (!file) {
            setMessage("Please select a file first.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setUploading(true);
        setMessage("");

        try {
            const res = await fetch("/api/upload", {
                method: "POST",
                body: formData,
            });

            if (!res.ok) throw new Error("Upload failed");
            const data = await res.json();
            setMessage(`✅ File uploaded: ${data.filename}`);
        } catch (err) {
            console.error(err);
            setMessage("❌ Upload failed.");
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
                    alignItems: 'left',
                    cursor: 'pointer',
                    fontSize: '1rem'
                }}
            >
                RETURN HOME
            </button>

            <h1 style={{marginTop: '4rem', fontSize: '2.5rem', color: '#374151'}}>Create a Secret Message </h1>

            <p style={{marginTop: '2rem', fontSize: '1.5rem', color: '#374151'}}>1) Type your message:</p>

            {/* 👈 Add the input box */}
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
                <h1 style={{marginTop: '2rem', fontSize: '1.5rem', color: '#374151'}}>2) Select an image:</h1>
                <FileUploader/>
            </div>

            <p style={{marginTop: '2rem', fontSize: '1.5rem', color: '#374151'}}>3) Click create:</p>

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
                CREATE
            </button>
        </main>
    );
}
