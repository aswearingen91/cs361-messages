'use client';

import { ChangeEvent, useState } from 'react';

interface FileUploaderProps {
    onFileSelect: (file: File) => void;
}

export default function FileUploader({ onFileSelect }: FileUploaderProps) {
    const [selectedFileName, setSelectedFileName] = useState<string | null>(null);

    const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
        if (!e.target.files || e.target.files.length === 0) {
            setSelectedFileName(null);
            return;
        }

        const file = e.target.files[0];
        setSelectedFileName(file.name);
        onFileSelect(file);
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'start', marginTop: '1rem' }}>
            <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                style={{
                    padding: '0.5rem',
                    fontSize: '1rem',
                    borderRadius: '0.5rem',
                    border: '1px solid #d1d5db',
                }}
            />
            {selectedFileName && (
                <span style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#374151' }}>
          Selected file: {selectedFileName}
        </span>
            )}
        </div>
    );
}
