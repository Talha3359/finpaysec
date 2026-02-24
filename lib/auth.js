import { cookies } from 'next/headers';

export function createSession(userId, email, companyName) {
    const sessionData = {
        userId,
        email,
        companyName,
        createdAt: Date.now(),
    };

    cookies().set('session', JSON.stringify(sessionData), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    });
}

export function getSession() {
    const sessionCookie = cookies().get('session');

    if (!sessionCookie) {
        return null;
    }

    try {
        return JSON.parse(sessionCookie.value);
    } catch {
        return null;
    }
}

export function destroySession() {
    cookies().delete('session');
}

export function isAuthenticated() {
    return getSession() !== null;
}

export function createAdminSession(adminId, email) {
    const sessionData = {
        adminId,
        email,
        role: 'admin',
        createdAt: Date.now(),
    };

    cookies().set('admin_session', JSON.stringify(sessionData), {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 60 * 60 * 24 * 7, // 7 days
        path: '/',
    });
}

export function getAdminSession() {
    const sessionCookie = cookies().get('admin_session');

    if (!sessionCookie) {
        return null;
    }

    try {
        return JSON.parse(sessionCookie.value);
    } catch {
        return null;
    }
}

export function destroyAdminSession() {
    cookies().delete('admin_session');
}

export function isAdminAuthenticated() {
    return getAdminSession() !== null;
}
