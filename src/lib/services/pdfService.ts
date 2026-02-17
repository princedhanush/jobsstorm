import puppeteer from 'puppeteer';
import QRCode from 'qrcode';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';

const OUTPUT_DIR = path.join(process.cwd(), 'public', 'eprofiles');

if (!fs.existsSync(OUTPUT_DIR)) {
    fs.mkdirSync(OUTPUT_DIR, { recursive: true });
}

interface ProfileData {
    candidate: {
        name: string;
        headline: string;
        location: string;
        email: string;
        phone: string;
        skills: string[];
        experience: string;
    };
    documents: {
        cv: { name: string; status: string };
        passport: { number: string; expiry: string; country: string };
        education: { name: string }[];
        pcc: { name: string; issueDate?: string };
    };
    subscriptionId: string;
    generatedAt: string;
}

export const pdfService = {
    generateProfilePdf: async (data: ProfileData): Promise<string> => {
        const browser = await puppeteer.launch({ headless: true });
        const page = await browser.newPage();

        // Generate QR Code
        const qrCodeData = `https://jobsstorm.com/verify/eprofile/${data.subscriptionId}`;
        const qrCodeImage = await QRCode.toDataURL(qrCodeData);

        const htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <style>
                    body { font-family: 'Helvetica', sans-serif; padding: 40px; color: #333; }
                    .header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; }
                    .logo { font-size: 24px; font-weight: bold; color: #2563eb; }
                    .title { font-size: 28px; font-weight: bold; margin-bottom: 10px; }
                    .section { margin-bottom: 30px; }
                    .section-title { font-size: 18px; font-weight: bold; border-bottom: 1px solid #ddd; padding-bottom: 5px; margin-bottom: 15px; color: #555; }
                    .grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
                    .field { margin-bottom: 10px; }
                    .label { font-weight: bold; font-size: 12px; color: #777; }
                    .value { font-size: 14px; }
                    .doc-status { display: inline-block; padding: 4px 8px; background: #e0f2fe; color: #0369a1; border-radius: 4px; font-size: 12px; }
                    .footer { margin-top: 50px; text-align: center; font-size: 12px; color: #999; border-top: 1px solid #eee; padding-top: 20px; }
                    .qr-code { text-align: center; margin-top: 20px; }
                    .qr-code img { width: 100px; }
                </style>
            </head>
            <body>
                <div class="header">
                    <div class="logo">JobsStorm</div>
                    <div style="text-align: right;">
                        <div style="font-size: 12px; color: #777;">Subscription ID</div>
                        <div style="font-weight: bold;">${data.subscriptionId}</div>
                    </div>
                </div>

                <div class="title">Global Job Identity e-Profile</div>
                <div style="margin-bottom: 40px; color: #666;">Generated on ${data.generatedAt}</div>

                <div class="section">
                    <div class="section-title">Candidate Details</div>
                    <div class="grid">
                        <div>
                            <div class="field">
                                <div class="label">Name</div>
                                <div class="value">${data.candidate.name}</div>
                            </div>
                            <div class="field">
                                <div class="label">Headline</div>
                                <div class="value">${data.candidate.headline}</div>
                            </div>
                            <div class="field">
                                <div class="label">Location</div>
                                <div class="value">${data.candidate.location}</div>
                            </div>
                        </div>
                        <div>
                            <div class="field">
                                <div class="label">Email</div>
                                <div class="value">${data.candidate.email}</div>
                            </div>
                            <div class="field">
                                <div class="label">Phone</div>
                                <div class="value">${data.candidate.phone}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <div class="section-title">Professional Summary</div>
                    <div class="field">
                        <div class="label">Skills</div>
                        <div class="value">${data.candidate.skills.join(', ')}</div>
                    </div>
                    <div class="field">
                        <div class="label">Experience</div>
                        <div class="value">${data.candidate.experience}</div>
                    </div>
                </div>

                <div class="section">
                    <div class="section-title">Verified Documents</div>
                    
                    <div class="grid">
                        <div>
                            <div style="margin-bottom: 15px;">
                                <div class="label">CV / Resume</div>
                                <div class="value">${data.documents.cv.name} <span class="doc-status">${data.documents.cv.status}</span></div>
                            </div>
                            
                            <div style="margin-bottom: 15px;">
                                <div class="label">Passport</div>
                                <div class="value">Number: ${data.documents.passport.number}</div>
                                <div class="value">Expiry: ${data.documents.passport.expiry}</div>
                                <div class="value">Country: ${data.documents.passport.country}</div>
                            </div>
                        </div>
                        <div>
                            <div style="margin-bottom: 15px;">
                                <div class="label">Police Clearance (PCC)</div>
                                <div class="value">${data.documents.pcc.name}</div>
                                ${data.documents.pcc.issueDate ? `<div class="value">Issued: ${data.documents.pcc.issueDate}</div>` : ''}
                            </div>

                            <div style="margin-bottom: 15px;">
                                <div class="label">Education</div>
                                ${data.documents.education.map(ed => `<div class="value">• ${ed.name}</div>`).join('')}
                            </div>
                        </div>
                    </div>
                </div>

                <div class="qr-code">
                    <img src="${qrCodeImage}" />
                    <div style="font-size: 10px; margin-top: 5px;">Scan to verify authenticity</div>
                </div>

                <div class="footer">
                    This document is a generated e-Profile from JobsStorm. It serves as a verified summary of the candidate's credentials.
                </div>
            </body>
            </html>
        `;

        await page.setContent(htmlContent);

        const fileName = `eprofile-${data.subscriptionId}-${uuidv4()}.pdf`;
        const filePath = path.join(OUTPUT_DIR, fileName);

        await page.pdf({
            path: filePath,
            format: 'A4',
            printBackground: true,
            margin: { top: '20px', bottom: '20px', left: '20px', right: '20px' }
        });

        await browser.close();

        return `/eprofiles/${fileName}`;
    }
};
