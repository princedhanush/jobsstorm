import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

const dbPath = path.join(process.cwd(), 'jobsstorm.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');

export function initDb() {
    console.log('Initializing database at', dbPath);

    // Documents table
    db.exec(`
        CREATE TABLE IF NOT EXISTS documents (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            type TEXT NOT NULL CHECK(type IN ('CV', 'PASSPORT', 'EDUCATION', 'PCC')),
            file_path TEXT NOT NULL,
            original_name TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'UPLOADED',
            metadata TEXT, -- JSON string for extra details like expiry date
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Subscriptions table
    db.exec(`
        CREATE TABLE IF NOT EXISTS subscriptions (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'ACTIVE',
            expires_at DATETIME,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // e-Profiles table
    db.exec(`
        CREATE TABLE IF NOT EXISTS e_profiles (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            subscription_id TEXT NOT NULL,
            file_path TEXT NOT NULL,
            generated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(subscription_id) REFERENCES subscriptions(id)
        )
    `);

    // PDF Generation Jobs table (for async processing status)
    db.exec(`
        CREATE TABLE IF NOT EXISTS pdf_generation_jobs (
            id TEXT PRIMARY KEY,
            user_id TEXT NOT NULL,
            status TEXT NOT NULL DEFAULT 'QUEUED', -- QUEUED, PROCESSING, COMPLETED, FAILED
            result_path TEXT,
            error_message TEXT,
            created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
            updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
    `);

    // Seed a test subscription if not exists
    const checkSub = db.prepare("SELECT * FROM subscriptions WHERE id = ?").get('SUB-TEST-123');
    if (!checkSub) {
        db.prepare(`
            INSERT INTO subscriptions (id, user_id, status, expires_at)
            VALUES (?, ?, ?, ?)
        `).run('SUB-TEST-123', 'test-user-id', 'ACTIVE', '2030-01-01T00:00:00Z');
        console.log('Seeded test subscription: SUB-TEST-123');
    }
}

// Initialize DB on first load
initDb();

export default db;
