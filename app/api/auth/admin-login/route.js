import { NextResponse } from 'next/server';
import { verifyAdmin } from '@/lib/db';
import { createAdminSession } from '@/lib/auth';

export const dynamic = 'force-dynamic';

export async function POST(request) {
    try {
        const { email, password } = await request.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: 'Email and password are required' },
                { status: 400 }
            );
        }

        const result = verifyAdmin(email, password);

        if (result.success) {
            createAdminSession(result.admin.id, result.admin.email);
            
            return NextResponse.json({
                success: true,
                admin: result.admin,
            });
        } else {
            return NextResponse.json(
                { error: result.error },
                { status: 401 }
            );
        }
    } catch (error) {
        console.error('Admin login error:', error);
        return NextResponse.json(
            { error: 'An error occurred during login' },
            { status: 500 }
        );
    }
}
