import { NextResponse } from 'next/server';
import { destroyAdminSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST() {
    try {
        destroyAdminSession();
        return NextResponse.json({ success: true });
    } catch (error) {
        return NextResponse.json(
            { error: 'Logout failed' },
            { status: 500 }
        );
    }
}
