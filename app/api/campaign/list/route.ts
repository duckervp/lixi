
import { NextResponse } from 'next/server';
import { readDB } from '@/lib/db';

export async function GET() {
    try {
        const db = readDB();
        // Sort by createdAt desc
        const campaigns = db.campaigns.sort((a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        return NextResponse.json(campaigns);
    } catch (error) {
        console.error('Error fetching campaigns:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
