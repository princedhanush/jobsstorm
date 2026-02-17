import { NextRequest, NextResponse } from 'next/server';
import { uploadService } from '@/lib/services/uploadService';
import { documentService } from '@/lib/services/documentService';

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;
        const type = formData.get('type') as string;
        const userId = request.headers.get('x-user-id') || 'test-user-id'; // Mock auth

        if (!file || !type) {
            return NextResponse.json({ error: 'File and type are required' }, { status: 400 });
        }

        // Validate file type and size
        const validTypes = ['application/pdf', 'image/jpeg', 'image/png'];
        if (!validTypes.includes(file.type)) {
            return NextResponse.json({ error: 'Invalid file type' }, { status: 400 });
        }

        if (file.size > 8 * 1024 * 1024) { // 8MB
            return NextResponse.json({ error: 'File too large' }, { status: 400 });
        }

        const { filePath, originalName } = await uploadService.saveFile(file);

        // Extract metadata if any (e.g. expiry for passport)
        const metadataRaw = formData.get('metadata');
        const metadata = metadataRaw ? JSON.parse(metadataRaw as string) : {};

        const doc = documentService.create({
            user_id: userId,
            type: type as any,
            file_path: filePath,
            original_name: originalName,
            metadata
        });

        return NextResponse.json(doc);
    } catch (error) {
        console.error('Upload error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}

export async function GET(request: NextRequest) {
    const userId = request.headers.get('x-user-id') || 'test-user-id';
    const docs = documentService.getByUserId(userId);
    return NextResponse.json(docs);
}
