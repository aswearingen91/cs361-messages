"use client";
import { useState } from "react";

export default function FileUploader() {
    const [file, setFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState("");

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
        }
    };

    const handleUpload = async () => {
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
            setFile(null); // Clear selected file after upload
        } catch (err) {
            console.error(err);
            setMessage("❌ Upload failed.");
        } finally {
            setUploading(false);
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "2rem auto", textAlign: "center" }}>
            {/* Hidden file input */}
            <input
                type="file"
                id="fileInput"
                onChange={handleFileChange}
                style={{ display: "none" }}
            />

            {/* Styled file selector button */}
            <label
                htmlFor="fileInput"
                style={{
                    display: "block",
                    padding: "1rem",
                    border: "2px dashed #3b82f6",
                    borderRadius: "0.5rem",
                    cursor: "pointer",
                    backgroundColor: "#f0f9ff",
                    color: "#1e3a8a",
                    fontWeight: "bold",
                    marginBottom: "1rem",
                }}
            >
                {file ? `📄 ${file.name}` : "CLICK TO SELECT AN IMAGE"}
            </label>

            {/* Upload button */}
            <button
                onClick={handleUpload}
                disabled={!file || uploading}
                style={{
                    width: "100%",
                    backgroundColor: "#3b82f6",
                    color: "white",
                    border: "none",
                    borderRadius: "0.5rem",
                    padding: "0.75rem 1.5rem",
                    cursor: "pointer",
                    fontSize: "1rem",
                }}
            >
                {uploading ? "Uploading..." : "Upload"}
            </button>

            {/* Message */}
            {message && (
                <p style={{ marginTop: "1rem", fontWeight: "bold", color:"black" }}>{message}</p>
            )}
        </div>
    );
}
