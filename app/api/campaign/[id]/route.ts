
import { NextResponse } from 'next/server';
import { readDB, writeDB } from '@/lib/db';

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        if (!id) {
            return NextResponse.json({ error: 'Missing ID' }, { status: 400 });
        }

        const db = readDB();
        const campaign = db.campaigns.find((c) => c.id === id);

        if (!campaign) {
            return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
        }

        const claims = db.claims.filter((c) => c.campaignId === id);

        return NextResponse.json({ campaign, claims });
    } catch (error) {
        console.error('Error fetching campaign:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { action } = body as { action: 'pause' | 'resume' | 'cancel' };

        if (!id || !action) {
            return NextResponse.json({ error: 'Missing id or action' }, { status: 400 });
        }

        const db = readDB();
        const idx = db.campaigns.findIndex(c => c.id === id);

        if (idx === -1) {
            return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
        }

        if (action === 'pause') {
            db.campaigns[idx].status = 'paused';
        } else if (action === 'resume') {
            db.campaigns[idx].status = 'active';
        } else if (action === 'cancel') {
            db.campaigns[idx].status = 'cancelled';
        } else {
            return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
        }

        writeDB(db);
        return NextResponse.json({ campaign: db.campaigns[idx] });
    } catch (error) {
        console.error('Error updating campaign:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
