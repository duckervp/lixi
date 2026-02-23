
import { NextResponse } from 'next/server';
import { readDB, writeDB, Campaign } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { minAmount, maxAmount, quantity } = body;

        if (!minAmount || !maxAmount || !quantity) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        const db = readDB();
        const newCampaign: Campaign = {
            id: uuidv4(),
            minAmount: Number(minAmount),
            maxAmount: Number(maxAmount),
            quantity: Number(quantity),
            remainingQuantity: Number(quantity),
            createdAt: new Date().toISOString(),
            status: 'active',
        };

        db.campaigns.push(newCampaign);
        writeDB(db);

        return NextResponse.json(newCampaign);
    } catch (error) {
        console.error('Error creating campaign:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
