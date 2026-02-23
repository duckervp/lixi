
import fs from 'fs';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'db.json');

export type CampaignStatus = 'active' | 'paused' | 'cancelled';

export interface Campaign {
    id: string;
    minAmount: number;
    maxAmount: number;
    quantity: number;
    createdAt: string;
    remainingQuantity: number;
    status: CampaignStatus;
}

export interface Claim {
    id: string;
    campaignId: string;
    name: string;
    bankName: string;
    bankAccount: string;
    amount: number;
    message?: string;
    createdAt: string;
    transferred: boolean;
}

export interface DB {
    campaigns: Campaign[];
    claims: Claim[];
}

export function readDB(): DB {
    if (!fs.existsSync(DB_PATH)) {
        return { campaigns: [], claims: [] };
    }
    const data = fs.readFileSync(DB_PATH, 'utf-8');
    const db: DB = JSON.parse(data);
    // Backfill defaults for existing records that predate new fields
    db.campaigns = db.campaigns.map(c => ({
        ...c,
        status: c.status ?? 'active',
    }));
    db.claims = db.claims.map(c => ({
        ...c,
        transferred: c.transferred ?? false,
    }));
    return db;
}

export function writeDB(data: DB) {
    fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}
