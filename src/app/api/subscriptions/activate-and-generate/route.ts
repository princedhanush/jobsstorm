import { NextRequest, NextResponse } from 'next/server';
import { subscriptionService } from '@/lib/services/subscriptionService';
import { documentService } from '@/lib/services/documentService';
import { pdfService } from '@/lib/services/pdfService';
import db from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: NextRequest) {
    try {
        const { subscriptionId } = await request.json();
        const userId = request.headers.get('x-user-id') || 'test-user-id';

        if (!subscriptionId) {
            return NextResponse.json({ error: 'Subscription ID is required' }, { status: 400 });
        }

        // 1. Validate Subscription
        const subResult = subscriptionService.validate(subscriptionId, userId);
        if (!subResult.valid) {
            return NextResponse.json({ error: subResult.error }, { status: 400 });
        }

        // 2. Check Required Documents
        const docs = documentService.getByUserId(userId);
        const hasCV = docs.some(d => d.type === 'CV');
        const hasPassport = docs.some(d => d.type === 'PASSPORT');
        const hasEducation = docs.some(d => d.type === 'EDUCATION');
        const hasPCC = docs.some(d => d.type === 'PCC');

        if (!hasCV || !hasPassport || !hasEducation || !hasPCC) {
            return NextResponse.json({
                error: 'Missing required documents',
                missing: {
                    cv: !hasCV,
                    passport: !hasPassport,
                    education: !hasEducation,
                    pcc: !hasPCC
                }
            }, { status: 400 });
        }

        // 3. Generate PDF
        // In a real app, we would queue this job. For now, we await it.
        const cv = docs.find(d => d.type === 'CV')!;
        const passport = docs.find(d => d.type === 'PASSPORT')!;
        const pcc = docs.find(d => d.type === 'PCC')!;
        const education = docs.filter(d => d.type === 'EDUCATION');

        const profileData = {
            candidate: {
                name: "Test User", // In real app, fetch from user profile
                headline: "Software Engineer",
                location: "New York, USA",
                email: "test@example.com",
                phone: "+1 234 567 890",
                skills: ["React", "Node.js", "TypeScript"],
                experience: "5 Years"
            },
            documents: {
                cv: { name: cv.original_name, status: cv.status },
                passport: {
                    number: "XXXXX" + (passport.metadata.number?.slice(-4) || "1234"),
                    expiry: passport.metadata.expiry || "N/A",
                    country: passport.metadata.country || "Unknown"
                },
                education: education.map(e => ({ name: e.original_name })),
                pcc: { name: pcc.original_name, issueDate: pcc.metadata.issueDate }
            },
            subscriptionId,
            generatedAt: new Date().toLocaleString()
        };

        const pdfPath = await pdfService.generateProfilePdf(profileData);

        // 4. Save Record
        const eProfileId = uuidv4();
        db.prepare(`
            INSERT INTO e_profiles (id, user_id, subscription_id, file_path)
            VALUES (?, ?, ?, ?)
        `).run(eProfileId, userId, subscriptionId, pdfPath);

        return NextResponse.json({
            status: "ready",
            eProfileId,
            downloadUrl: pdfPath, // In real app, this would be a signed URL endpoint
            generatedAt: new Date().toISOString()
        });

    } catch (error) {
        console.error('Generation error:', error);
        return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
    }
}
