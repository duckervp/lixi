
import { NextResponse } from 'next/server';
import { readDB, writeDB, Claim } from '@/lib/db';
import { v4 as uuidv4 } from 'uuid';

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { campaignId, name, bankName, bankAccount, message } = body;

        if (!campaignId || !name || !bankName || !bankAccount) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
        }

        // Critical Section: Read -> Check -> Write (Synchronous to ensure atomicity in single-process Node)
        const db = readDB();
        const campaignIndex = db.campaigns.findIndex(c => c.id === campaignId);

        if (campaignIndex === -1) {
            return NextResponse.json({ error: 'Campaign not found' }, { status: 404 });
        }

        const campaign = db.campaigns[campaignIndex];

        if (campaign.status === 'paused') {
            return NextResponse.json({ error: 'Campaign is paused', code: 'PAUSED' }, { status: 423 });
        }

        if (campaign.status === 'cancelled') {
            return NextResponse.json({ error: 'Campaign is cancelled', code: 'CANCELLED' }, { status: 410 });
        }

        if (campaign.remainingQuantity <= 0) {
            return NextResponse.json({ error: 'No fortune money left!', code: 'EMPTY' }, { status: 410 });
        }

        // Calculate generic random amount
        const amount = Math.floor(Math.random() * (campaign.maxAmount - campaign.minAmount + 1)) + campaign.minAmount;

        // Round to nearest 1000 or 10000 for cleaner numbers? Let's round to nearest 1000 if possible, or just raw.
        // Usually Li Xi is nice numbers. Let's round to nearest 1000.
        // User didn't specify, but it's better UX.
        // If range is small (e.g. 1-10), don't round.
        // Let's assume input is in VND, so usually > 1000.
        let finalAmount = amount;
        if (campaign.maxAmount >= 1000) {
            finalAmount = Math.ceil(amount / 1000) * 1000;
            // Clamp back to range if rounding pushed it out (unlikely with ceil unless max is very tight, checking...)
            if (finalAmount > campaign.maxAmount) finalAmount = campaign.maxAmount;
            if (finalAmount < campaign.minAmount) finalAmount = campaign.minAmount;
        }

        const newClaim: Claim = {
            id: uuidv4(),
            campaignId,
            name,
            bankName,
            bankAccount,
            amount: finalAmount,
            message,
            createdAt: new Date().toISOString(),
            transferred: false,
        };

        // Update DB
        db.campaigns[campaignIndex].remainingQuantity -= 1;
        db.claims.push(newClaim);
        writeDB(db);

        return NextResponse.json({ amount: finalAmount, claim: newClaim });

    } catch (error) {
        console.error('Error processing claim:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
