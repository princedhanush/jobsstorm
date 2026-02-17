"use client";

import React, { useEffect, useState } from 'react';
import { DocumentUploadCard } from './DocumentUploadCard';
import { AlertTriangle, CheckCircle, Download, Loader2 } from 'lucide-react';

interface Document {
    id: string;
    type: string;
    original_name: string;
    status: string;
    metadata: any;
}

export function EProfileGenerator() {
    const [documents, setDocuments] = useState<Document[]>([]);
    const [loading, setLoading] = useState(true);
    const [subscriptionId, setSubscriptionId] = useState('');
    const [generating, setGenerating] = useState(false);
    const [generationResult, setGenerationResult] = useState<{ downloadUrl: string; generatedAt: string } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const fetchDocuments = async () => {
        try {
            const res = await fetch('/api/profile/me/documents');
            if (res.ok) {
                const data = await res.json();
                setDocuments(data);
            }
        } catch (err) {
            console.error("Failed to fetch documents", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDocuments();
    }, []);

    const handleUpload = async (file: File, metadata?: any) => {
        const formData = new FormData();
        formData.append('file', file);
        // Determine type based on file extension or context? 
        // Actually the DocumentUploadCard knows the type. 
        // I need to pass the type to this handler or curry it.
        // Let's modify the handler signature in the render.
    };

    const uploadDocument = async (type: string, file: File, metadata?: any) => {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('type', type);
        if (metadata) {
            formData.append('metadata', JSON.stringify(metadata));
        }

        const res = await fetch('/api/profile/me/documents', {
            method: 'POST',
            body: formData,
        });

        if (!res.ok) {
            const err = await res.json();
            throw new Error(err.error || 'Upload failed');
        }

        await fetchDocuments();
    };

    const handleGenerate = async () => {
        setError(null);
        setGenerating(true);
        try {
            const res = await fetch('/api/subscriptions/activate-and-generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ subscriptionId }),
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || 'Generation failed');
            }

            setGenerationResult({
                downloadUrl: data.downloadUrl,
                generatedAt: data.generatedAt
            });
        } catch (err: any) {
            setError(err.message);
        } finally {
            setGenerating(false);
        }
    };

    const getDoc = (type: string) => documents.find(d => d.type === type);
    const allUploaded = getDoc('CV') && getDoc('PASSPORT') && getDoc('EDUCATION') && getDoc('PCC');

    if (loading) return <div className="p-8 text-center"><Loader2 className="w-8 h-8 animate-spin mx-auto text-blue-600" /></div>;

    return (
        <div className="max-w-4xl mx-auto p-6">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-2xl font-bold text-gray-900">Subscription e-Profile Generator</h2>
                    <p className="text-gray-500 mt-1">Upload your verified documents to generate your Global Job Identity.</p>
                </div>

                <div className="p-6 grid gap-6 md:grid-cols-2">
                    <DocumentUploadCard
                        type="CV"
                        label="CV / Resume"
                        accept=".pdf"
                        required
                        existingDoc={getDoc('CV')}
                        onUpload={(f, m) => uploadDocument('CV', f, m)}
                    />
                    <DocumentUploadCard
                        type="PASSPORT"
                        label="Passport Scan"
                        accept=".jpg,.png,.pdf"
                        required
                        existingDoc={getDoc('PASSPORT')}
                        onUpload={(f, m) => uploadDocument('PASSPORT', f, m)}
                    />
                    <DocumentUploadCard
                        type="EDUCATION"
                        label="Education Certificate"
                        accept=".pdf,.jpg,.png"
                        required
                        existingDoc={getDoc('EDUCATION')}
                        onUpload={(f, m) => uploadDocument('EDUCATION', f, m)}
                    />
                    <DocumentUploadCard
                        type="PCC"
                        label="Police Clearance (PCC)"
                        accept=".pdf,.jpg,.png"
                        required
                        existingDoc={getDoc('PCC')}
                        onUpload={(f, m) => uploadDocument('PCC', f, m)}
                    />
                </div>

                <div className="p-6 bg-gray-50 border-t border-gray-100">
                    <div className="max-w-md mx-auto space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Subscription ID</label>
                            <input
                                type="text"
                                placeholder="SUB-XXXX-YYYY"
                                value={subscriptionId}
                                onChange={(e) => setSubscriptionId(e.target.value)}
                                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                            />
                            <p className="text-xs text-gray-500 mt-1">Enter the ID provided in your subscription email.</p>
                        </div>

                        {error && (
                            <div className="p-3 bg-red-50 text-red-700 text-sm rounded-lg flex items-start">
                                <AlertTriangle className="w-5 h-5 mr-2 flex-shrink-0" />
                                {error}
                            </div>
                        )}

                        {generationResult ? (
                            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                                <div className="flex items-center mb-3">
                                    <CheckCircle className="w-5 h-5 text-green-600 mr-2" />
                                    <h3 className="font-medium text-green-900">e-Profile Generated!</h3>
                                </div>
                                <p className="text-sm text-green-700 mb-3">Generated on: {new Date(generationResult.generatedAt).toLocaleString()}</p>
                                <a
                                    href={generationResult.downloadUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="block w-full text-center bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center justify-center"
                                >
                                    <Download className="w-4 h-4 mr-2" />
                                    Download PDF
                                </a>
                            </div>
                        ) : (
                            <button
                                onClick={handleGenerate}
                                disabled={!allUploaded || !subscriptionId || generating}
                                className={`w-full py-3 px-4 rounded-lg font-medium text-white transition-colors flex items-center justify-center ${!allUploaded || !subscriptionId || generating
                                        ? 'bg-gray-400 cursor-not-allowed'
                                        : 'bg-blue-600 hover:bg-blue-700 shadow-md'
                                    }`}
                            >
                                {generating ? (
                                    <>
                                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                        Generating...
                                    </>
                                ) : (
                                    "Generate e-Profile"
                                )}
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}
