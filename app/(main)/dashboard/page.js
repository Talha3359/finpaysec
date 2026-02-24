import { getSession } from '@/lib/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';

export const metadata = { title: 'Dashboard – FinPaySec' };

const stats = [
    { label: 'API Calls (30d)', value: '0', icon: '📡', trend: null },
    { label: 'Transactions', value: '0', icon: '💳', trend: null },
    { label: 'Fraud Alerts', value: '0', icon: '🛡️', trend: null },
    { label: 'Uptime', value: '99.99%', icon: '✅', trend: 'up' },
];

const quickLinks = [
    { title: 'Digital Payments', href: '/solutions/digital-payments', desc: 'Manage payment flows', icon: '💳' },
    { title: 'Financial Security', href: '/solutions/financial-security', desc: 'Monitor security events', icon: '🔒' },
    { title: 'Fraud Prevention', href: '/solutions/fraud-prevention', desc: 'Review fraud signals', icon: '🛡️' },
    { title: 'Identity & Auth', href: '/solutions/identity-authentication', desc: 'Configure authentication', icon: '🔑' },
];

export default function DashboardPage() {
    const session = getSession();

    if (!session) {
        redirect('/login');
    }

    const initial = (session.companyName || session.email || '?')[0].toUpperCase();
    const joinDate = new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

    return (
        <div className="min-h-screen bg-secondary-50">
            {/* Top bar */}
            <div className="bg-white border-b border-secondary-200 px-6 py-4">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <Link href="/" className="flex items-center gap-2 mr-6">
                            <div className="w-8 h-8 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">F</span>
                            </div>
                            <span className="text-xl font-bold text-secondary-900">FinPaySec</span>
                        </Link>
                        <span className="text-secondary-400">/</span>
                        <span className="text-secondary-700 font-medium">Dashboard</span>
                    </div>
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-primary-100 rounded-full flex items-center justify-center">
                            <span className="text-primary-700 font-bold">{initial}</span>
                        </div>
                        <div className="hidden sm:block text-right">
                            <p className="text-sm font-semibold text-secondary-900 leading-none">{session.companyName || 'Your Company'}</p>
                            <p className="text-xs text-secondary-600 mt-0.5">{session.email}</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content */}
            <div className="max-w-7xl mx-auto px-6 py-10">
                {/* Welcome */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-secondary-900">
                        Welcome back, <span className="text-primary-600">{session.companyName || session.email}</span> 👋
                    </h1>
                    <p className="text-secondary-600 mt-1">Member since {joinDate} · Your platform is active and running.</p>
                </div>

                {/* Getting started banner */}
                <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-6 mb-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <h2 className="text-xl font-bold mb-1">🚀 Get Started with FinPaySec</h2>
                        <p className="text-white/90 text-sm">Complete your setup to start processing secure payments and detecting fraud at scale.</p>
                    </div>
                    <Link href="/contact" className="shrink-0 bg-white text-primary-700 font-semibold px-5 py-2.5 rounded-xl hover:bg-primary-50 transition-colors text-sm">
                        Contact Sales
                    </Link>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                    {stats.map((stat) => (
                        <div key={stat.label} className="bg-white rounded-xl p-5 border border-secondary-200 shadow-sm">
                            <div className="text-2xl mb-2">{stat.icon}</div>
                            <p className="text-2xl font-bold text-secondary-900">{stat.value}</p>
                            <p className="text-sm text-secondary-600 mt-0.5">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Quick Links */}
                <h2 className="text-xl font-bold text-secondary-900 mb-4">Quick Access</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
                    {quickLinks.map((link) => (
                        <Link
                            key={link.title}
                            href={link.href}
                            className="bg-white rounded-xl p-5 border border-secondary-200 shadow-sm hover:border-primary-300 hover:shadow-md transition-all group"
                        >
                            <div className="text-3xl mb-3">{link.icon}</div>
                            <h3 className="font-semibold text-secondary-900 group-hover:text-primary-600 transition-colors">{link.title}</h3>
                            <p className="text-sm text-secondary-600 mt-1">{link.desc}</p>
                        </Link>
                    ))}
                </div>

                {/* Docs / Resources */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Link href="/products" className="bg-white rounded-xl p-5 border border-secondary-200 shadow-sm hover:border-primary-300 hover:shadow-md transition-all">
                        <h3 className="font-semibold text-secondary-900 mb-1">📦 Products</h3>
                        <p className="text-sm text-secondary-600">Explore our full product suite.</p>
                    </Link>
                    <Link href="/pricing" className="bg-white rounded-xl p-5 border border-secondary-200 shadow-sm hover:border-primary-300 hover:shadow-md transition-all">
                        <h3 className="font-semibold text-secondary-900 mb-1">💰 Pricing</h3>
                        <p className="text-sm text-secondary-600">Review plans and upgrade options.</p>
                    </Link>
                    <Link href="/insights" className="bg-white rounded-xl p-5 border border-secondary-200 shadow-sm hover:border-primary-300 hover:shadow-md transition-all">
                        <h3 className="font-semibold text-secondary-900 mb-1">📈 Insights</h3>
                        <p className="text-sm text-secondary-600">Read the latest fintech research.</p>
                    </Link>
                </div>
            </div>
        </div>
    );
}
