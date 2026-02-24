import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const session = getSession();
        if (!session) {
            return NextResponse.json({ authenticated: false }, { status: 200 });
        }
        return NextResponse.json(
            { authenticated: true, user: { email: session.email, companyName: session.companyName } },
            { status: 200 }
        );
    } catch {
        return NextResponse.json({ authenticated: false }, { status: 200 });
    }
}
