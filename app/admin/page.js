import { redirect } from 'next/navigation';
import { getAdminSession } from '@/lib/auth';

export default function AdminPage() {
    const adminSession = getAdminSession();

    if (adminSession) {
        redirect('/admin/dashboard');
    } else {
        redirect('/admin/login');
    }
}
