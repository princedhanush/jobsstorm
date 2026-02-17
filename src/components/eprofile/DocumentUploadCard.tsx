"use client";

import React, { useState, useRef } from 'react';
import { Upload, Check, AlertCircle, FileText, X } from 'lucide-react';

interface DocumentUploadCardProps {
    type: string;
    label: string;
    accept: string;
    required?: boolean;
    existingDoc?: {
        original_name: string;
        status: string;
        metadata?: any;
    };
    onUpload: (file: File, metadata?: any) => Promise<void>;
}

export function DocumentUploadCard({ type, label, accept, required, existingDoc, onUpload }: DocumentUploadCardProps) {
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [expiryDate, setExpiryDate] = useState<string>('');

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setError(null);

        // Validation
        if (file.size > 8 * 1024 * 1024) {
            setError("File size must be less than 8MB");
            return;
        }

        if (type === 'PASSPORT' && !expiryDate) {
            setError("Please enter passport expiry date first");
            return;
        }

        try {
            setUploading(true);
            const metadata = type === 'PASSPORT' ? { expiry: expiryDate } : {};
            await onUpload(file, metadata);
        } catch (err) {
            setError("Upload failed. Please try again.");
            console.error(err);
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    return (
        <div className="border rounded-lg p-4 bg-white shadow-sm">
            <div className="flex justify-between items-start mb-3">
                <div>
                    <h3 className="font-medium text-gray-900">{label} {required && <span className="text-red-500">*</span>}</h3>
                    <p className="text-xs text-gray-500">Max 8MB, {accept.replace(/\./g, '').toUpperCase()}</p>
                </div>
                {existingDoc ? (
                    <span className="flex items-center text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        <Check className="w-3 h-3 mr-1" /> Uploaded
                    </span>
                ) : (
                    <span className="flex items-center text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        Not Uploaded
                    </span>
                )}
            </div>

            {existingDoc ? (
                <div className="flex items-center p-3 bg-gray-50 rounded-md border border-gray-200">
                    <FileText className="w-5 h-5 text-gray-400 mr-3" />
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">{existingDoc.original_name}</p>
                        {existingDoc.metadata?.expiry && (
                            <p className="text-xs text-gray-500">Expires: {existingDoc.metadata.expiry}</p>
                        )}
                    </div>
                    {/* In a real app, add delete/replace functionality here */}
                </div>
            ) : (
                <div className="space-y-3">
                    {type === 'PASSPORT' && (
                        <div>
                            <label className="block text-xs font-medium text-gray-700 mb-1">Expiry Date</label>
                            <input
                                type="date"
                                value={expiryDate}
                                onChange={(e) => setExpiryDate(e.target.value)}
                                className="w-full text-sm border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            />
                        </div>
                    )}

                    <div
                        onClick={() => fileInputRef.current?.click()}
                        className={`border-2 border-dashed rounded-md p-4 flex flex-col items-center justify-center cursor-pointer transition-colors ${uploading ? 'bg-gray-50 border-gray-300' : 'border-gray-300 hover:border-blue-400 hover:bg-blue-50'
                            }`}
                    >
                        <input
                            type="file"
                            ref={fileInputRef}
                            className="hidden"
                            accept={accept}
                            onChange={handleFileChange}
                            disabled={uploading}
                        />
                        {uploading ? (
                            <div className="text-sm text-gray-500">Uploading...</div>
                        ) : (
                            <>
                                <Upload className="w-6 h-6 text-gray-400 mb-2" />
                                <span className="text-sm text-blue-600 font-medium">Click to upload</span>
                            </>
                        )}
                    </div>
                </div>
            )}

            {error && (
                <div className="mt-2 flex items-center text-xs text-red-600">
                    <AlertCircle className="w-3 h-3 mr-1" />
                    {error}
                </div>
            )}
        </div>
    );
}
