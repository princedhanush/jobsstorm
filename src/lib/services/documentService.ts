import db from '../db';
import { v4 as uuidv4 } from 'uuid';

export interface Document {
    id: string;
    user_id: string;
    type: 'CV' | 'PASSPORT' | 'EDUCATION' | 'PCC';
    file_path: string;
    original_name: string;
    status: string;
    metadata: any;
    created_at: string;
}

export const documentService = {
    create: (doc: Omit<Document, 'id' | 'created_at' | 'status'>) => {
        const id = uuidv4();
        const stmt = db.prepare(`
            INSERT INTO documents (id, user_id, type, file_path, original_name, metadata)
            VALUES (?, ?, ?, ?, ?, ?)
        `);
        stmt.run(doc.user_id, doc.type, doc.file_path, doc.original_name, JSON.stringify(doc.metadata));
        return documentService.getById(id);
    },

    getById: (id: string): Document | undefined => {
        const doc = db.prepare('SELECT * FROM documents WHERE id = ?').get(id) as any;
        if (doc) {
            doc.metadata = JSON.parse(doc.metadata || '{}');
        }
        return doc;
    },

    getByUserId: (userId: string): Document[] => {
        const docs = db.prepare('SELECT * FROM documents WHERE user_id = ?').all(userId) as any[];
        return docs.map(doc => ({
            ...doc,
            metadata: JSON.parse(doc.metadata || '{}')
        }));
    },

    delete: (id: string) => {
        db.prepare('DELETE FROM documents WHERE id = ?').run(id);
    }
};
