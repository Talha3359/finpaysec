'use client';

import { useEffect, useState, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function AdminDashboard() {
    const router = useRouter();
    const [users, setUsers] = useState([]);
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('overview');

    const fetchData = useCallback(async () => {
        try {
            const [usersRes, paymentsRes] = await Promise.all([
                fetch('/api/admin/users'),
                fetch('/api/admin/payments'),
            ]);

            if (!usersRes.ok || !paymentsRes.ok) {
                router.push('/admin/login');
                return;
            }

            const usersData = await usersRes.json();
            const paymentsData = await paymentsRes.json();

            setUsers(usersData.users || []);
            setPayments(paymentsData.payments || []);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    }, [router]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleLogout = async () => {
        await fetch('/api/auth/admin-logout', { method: 'POST' });
        router.push('/admin/login');
    };

    const totalRevenue = payments.reduce((sum, payment) => sum + (payment.amount || 0), 0);

    if (loading) {
        return (
            <div className="min-h-screen bg-secondary-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-primary-600 mx-auto mb-4"></div>
                    <p className="text-secondary-700 font-medium">Loading dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-secondary-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-secondary-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center">
                            <Image 
                                src="/adminpanel.png" 
                                alt="Admin Panel Logo" 
                                width={40} 
                                height={40} 
                                className="object-contain mr-3"
                            />
                            <div>
                                <h1 className="text-xl font-bold text-secondary-900">Admin Dashboard</h1>
                                <p className="text-xs text-secondary-600">FinPaySec Management</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="text-right mr-2">
                                <p className="text-sm font-semibold text-secondary-900">Admin</p>
                                <p className="text-xs text-secondary-600">Logged In</p>
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium text-sm shadow-sm hover:shadow"
                            >
                                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                                </svg>
                                Logout
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                    <div className="bg-white rounded-xl shadow-sm p-6 border border-secondary-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-secondary-600 mb-1">Total Users</p>
                                <p className="text-3xl font-bold text-secondary-900">{users.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9 6a3 3 0 11-6 0 3 3 0 016 0zM17 6a3 3 0 11-6 0 3 3 0 016 0zM12.93 17c.046-.327.07-.66.07-1a6.97 6.97 0 00-1.5-4.33A5 5 0 0119 16v1h-6.07zM6 11a5 5 0 015 5v1H1v-1a5 5 0 015-5z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 border border-secondary-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-secondary-600 mb-1">Total Payments</p>
                                <p className="text-3xl font-bold text-secondary-900">{payments.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z" />
                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl shadow-sm p-6 border border-secondary-200">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-medium text-secondary-600 mb-1">Total Revenue</p>
                                <p className="text-3xl font-bold text-secondary-900">${totalRevenue.toLocaleString()}</p>
                            </div>
                            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                                <svg className="w-6 h-6 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="bg-white rounded-xl shadow-sm border border-secondary-200 mb-6">
                    <div className="border-b border-secondary-200">
                        <div className="flex">
                            <button
                                onClick={() => setActiveTab('overview')}
                                className={`px-6 py-4 font-semibold text-sm transition-colors border-b-2 ${
                                    activeTab === 'overview'
                                        ? 'border-primary-600 text-primary-600'
                                        : 'border-transparent text-secondary-600 hover:text-secondary-900'
                                }`}
                            >
                                Overview
                            </button>
                            <button
                                onClick={() => setActiveTab('users')}
                                className={`px-6 py-4 font-semibold text-sm transition-colors border-b-2 ${
                                    activeTab === 'users'
                                        ? 'border-primary-600 text-primary-600'
                                        : 'border-transparent text-secondary-600 hover:text-secondary-900'
                                }`}
                            >
                                User Accounts ({users.length})
                            </button>
                            <button
                                onClick={() => setActiveTab('payments')}
                                className={`px-6 py-4 font-semibold text-sm transition-colors border-b-2 ${
                                    activeTab === 'payments'
                                        ? 'border-primary-600 text-primary-600'
                                        : 'border-transparent text-secondary-600 hover:text-secondary-900'
                                }`}
                            >
                                Payment Records ({payments.length})
                            </button>
                        </div>
                    </div>

                    <div className="p-6">
                        {/* Overview Tab */}
                        {activeTab === 'overview' && (
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-lg font-semibold text-secondary-900 mb-4">Recent Activity</h3>
                                    <div className="space-y-3">
                                        {payments.slice(0, 5).map((payment, index) => (
                                            <div key={index} className="flex items-center justify-between p-4 bg-secondary-50 rounded-lg">
                                                <div className="flex items-center">
                                                    <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
                                                        <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                                                            <path fillRule="evenodd" d="M4 4a2 2 0 00-2 2v4a2 2 0 002 2V6h10a2 2 0 00-2-2H4zm2 6a2 2 0 012-2h8a2 2 0 012 2v4a2 2 0 01-2 2H8a2 2 0 01-2-2v-4zm6 4a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                                        </svg>
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-secondary-900">{payment.plan_name} Plan</p>
                                                        <p className="text-sm text-secondary-600">{payment.user_email || 'Guest user'}</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-green-600">${payment.amount}</p>
                                                    <p className="text-xs text-secondary-500">{new Date(payment.created_at).toLocaleDateString()}</p>
                                                </div>
                                            </div>
                                        ))}
                                        {payments.length === 0 && (
                                            <p className="text-center text-secondary-500 py-8">No payment records yet</p>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Users Tab */}
                        {activeTab === 'users' && (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-secondary-200">
                                            <th className="text-left py-3 px-4 font-semibold text-secondary-900">ID</th>
                                            <th className="text-left py-3 px-4 font-semibold text-secondary-900">Company Name</th>
                                            <th className="text-left py-3 px-4 font-semibold text-secondary-900">Email</th>
                                            <th className="text-left py-3 px-4 font-semibold text-secondary-900">Registered Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {users.map((user) => (
                                            <tr key={user.id} className="border-b border-secondary-100 hover:bg-secondary-50">
                                                <td className="py-3 px-4 text-secondary-700">#{user.id}</td>
                                                <td className="py-3 px-4 font-medium text-secondary-900">{user.company_name}</td>
                                                <td className="py-3 px-4 text-secondary-700">{user.email}</td>
                                                <td className="py-3 px-4 text-secondary-600">{new Date(user.created_at).toLocaleDateString()}</td>
                                            </tr>
                                        ))}
                                        {users.length === 0 && (
                                            <tr>
                                                <td colSpan="4" className="text-center py-8 text-secondary-500">
                                                    No users registered yet
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {/* Payments Tab */}
                        {activeTab === 'payments' && (
                            <div className="overflow-x-auto">
                                <table className="w-full">
                                    <thead>
                                        <tr className="border-b border-secondary-200">
                                            <th className="text-left py-3 px-4 font-semibold text-secondary-900">ID</th>
                                            <th className="text-left py-3 px-4 font-semibold text-secondary-900">User Email</th>
                                            <th className="text-left py-3 px-4 font-semibold text-secondary-900">Plan</th>
                                            <th className="text-left py-3 px-4 font-semibold text-secondary-900">Amount</th>
                                            <th className="text-left py-3 px-4 font-semibold text-secondary-900">Status</th>
                                            <th className="text-left py-3 px-4 font-semibold text-secondary-900">Date</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {payments.map((payment) => (
                                            <tr key={payment.id} className="border-b border-secondary-100 hover:bg-secondary-50">
                                                <td className="py-3 px-4 text-secondary-700">#{payment.id}</td>
                                                <td className="py-3 px-4 text-secondary-700">{payment.user_email || 'N/A'}</td>
                                                <td className="py-3 px-4 font-medium text-secondary-900">{payment.plan_name}</td>
                                                <td className="py-3 px-4 font-bold text-green-600">${payment.amount}</td>
                                                <td className="py-3 px-4">
                                                    <span className={`inline-block px-2 py-1 rounded-full text-xs font-semibold ${
                                                        payment.status === 'completed' 
                                                            ? 'bg-green-100 text-green-700' 
                                                            : 'bg-amber-100 text-amber-700'
                                                    }`}>
                                                        {payment.status}
                                                    </span>
                                                </td>
                                                <td className="py-3 px-4 text-secondary-600">{new Date(payment.created_at).toLocaleDateString()}</td>
                                            </tr>
                                        ))}
                                        {payments.length === 0 && (
                                            <tr>
                                                <td colSpan="6" className="text-center py-8 text-secondary-500">
                                                    No payment records yet
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                </div>
            </main>
        </div>
    );
}
