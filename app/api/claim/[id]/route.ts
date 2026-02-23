
import { NextResponse } from 'next/server';
import { readDB, writeDB } from '@/lib/db';

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { transferred } = body as { transferred: boolean };

        if (!id || transferred === undefined) {
            return NextResponse.json({ error: 'Missing id or transferred field' }, { status: 400 });
        }

        const db = readDB();
        const idx = db.claims.findIndex(c => c.id === id);

        if (idx === -1) {
            return NextResponse.json({ error: 'Claim not found' }, { status: 404 });
        }

        db.claims[idx].transferred = transferred;
        writeDB(db);

        return NextResponse.json({ claim: db.claims[idx] });
    } catch (error) {
        console.error('Error updating claim:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
