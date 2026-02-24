'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [user, setUser] = useState(null);
    const [authLoading, setAuthLoading] = useState(true);
    const pathname = usePathname();
    const router = useRouter();
    const { currentLanguage, changeLanguage, languages } = useLanguage();
    const t = translations[currentLanguage];

    useEffect(() => {
        fetch('/api/auth/session')
            .then((r) => r.json())
            .then((data) => {
                if (data.authenticated) setUser(data.user);
            })
            .catch(() => {})
            .finally(() => setAuthLoading(false));
    }, [pathname]);

    const handleLogout = async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        setUser(null);
        router.push('/');
        router.refresh();
    };

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navigation = {
        solutions: [
            { name: 'Digital Payments', href: '/solutions/digital-payments' },
            { name: 'Financial Security', href: '/solutions/financial-security' },
            { name: 'Identity & Authentication', href: '/solutions/identity-authentication' },
            { name: 'Fraud Prevention', href: '/solutions/fraud-prevention' },
        ],
        industries: [
            { name: 'Banking', href: '/industries/banking' },
            { name: 'Fintech', href: '/industries/fintech' },
            { name: 'Government', href: '/industries/government' },
            { name: 'Enterprises', href: '/industries/enterprises' },
        ],
    };

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'
                }`}
        >
            <div className="container-custom">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center">
                        <Image 
                            src="/finpaysec.png" 
                            alt="FinPaySec Logo" 
                            width={40} 
                            height={40} 
                            className="object-contain"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-8">
                        {/* Solutions Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setActiveDropdown('solutions')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className="text-secondary-700 hover:text-primary-600 font-semibold transition-colors">
                                {t.nav.solutions}
                            </button>
                            {activeDropdown === 'solutions' && (
                                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-secondary-100 py-2 animate-slide-down">
                                    {navigation.solutions.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className="block px-4 py-3 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <Link href="/products" className="text-secondary-700 hover:text-primary-600 font-semibold transition-colors">
                            {t.nav.products}
                        </Link>

                        {/* Industries Dropdown */}
                        <div
                            className="relative"
                            onMouseEnter={() => setActiveDropdown('industries')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className="text-secondary-700 hover:text-primary-600 font-semibold transition-colors">
                                {t.nav.industries}
                            </button>
                            {activeDropdown === 'industries' && (
                                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-xl border border-secondary-100 py-2 animate-slide-down">
                                    {navigation.industries.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className="block px-4 py-3 text-secondary-700 hover:bg-primary-50 hover:text-primary-600 transition-colors"
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            )}
                        </div>

                        <Link href="/technology" className="text-secondary-700 hover:text-primary-600 font-semibold transition-colors">
                            {t.nav.technology}
                        </Link>

                        <Link href="/insights" className="text-secondary-700 hover:text-primary-600 font-semibold transition-colors">
                            {t.nav.insights}
                        </Link>

                        <Link href="/pricing" className="text-secondary-700 hover:text-primary-600 font-semibold transition-colors">
                            {t.nav.pricing}
                        </Link>

                        <Link href="/about" className="text-secondary-700 hover:text-primary-600 font-semibold transition-colors">
                            {t.nav.about}
                        </Link>

                        <Link href="/contact" className="text-secondary-700 hover:text-primary-600 font-semibold transition-colors">
                            {t.nav.contact}
                        </Link>
                    </div>

                    {/* CTA Buttons */}
                    <div className="hidden lg:flex items-center space-x-4">
                        {/* Language Selector */}
                        <div
                            className="relative"
                            onMouseEnter={() => setActiveDropdown('language')}
                            onMouseLeave={() => setActiveDropdown(null)}
                        >
                            <button className="flex items-center gap-2 px-3 py-2 text-secondary-700 hover:bg-secondary-50 rounded-lg transition-colors">
                                <span className="text-xl">{languages.find(l => l.code === currentLanguage)?.flag}</span>
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>
                            {activeDropdown === 'language' && (
                                <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-secondary-100 py-2 animate-slide-down max-h-96 overflow-y-auto">
                                    {languages.map((lang) => (
                                        <button
                                            key={lang.code}
                                            onClick={() => {
                                                changeLanguage(lang.code);
                                                setActiveDropdown(null);
                                            }}
                                            className={`w-full flex items-center gap-3 px-4 py-2 text-left text-secondary-700 hover:bg-primary-50 hover:text-primary-600 transition-colors ${
                                                currentLanguage === lang.code ? 'bg-primary-50 text-primary-600' : ''
                                            }`}
                                        >
                                            <span className="text-xl">{lang.flag}</span>
                                            <span className="text-sm">{lang.name}</span>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {authLoading ? (
                            <div className="w-24 h-8 bg-secondary-100 rounded-lg animate-pulse" />
                        ) : user ? (
                            <>
                                <Link
                                    href="/dashboard"
                                    className="flex items-center gap-2 text-secondary-700 hover:text-primary-600 font-semibold transition-colors"
                                >
                                    <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center">
                                        <span className="text-primary-700 font-bold text-sm">
                                            {user.companyName?.[0]?.toUpperCase() || user.email[0].toUpperCase()}
                                        </span>
                                    </div>
                                    <span className="max-w-[120px] truncate text-sm">{user.companyName || user.email}</span>
                                </Link>
                                <button onClick={handleLogout} className="btn-outline text-sm py-2 px-4">
                                    {t.nav.logout}
                                </button>
                            </>
                        ) : (
                            <>
                                <Link href="/login" className="text-secondary-700 hover:text-primary-600 font-semibold transition-colors">
                                    {t.nav.login}
                                </Link>
                                <Link href="/signup" className="btn-primary">
                                    {t.nav.getStarted}
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {mobileMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden py-4 border-t border-secondary-200 animate-slide-down">
                        <div className="space-y-2">
                            <div className="px-4 py-2 font-semibold text-secondary-900">Solutions</div>
                            {navigation.solutions.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="block px-6 py-2 text-secondary-700 hover:bg-primary-50 hover:text-primary-600"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}

                            <Link href="/products" className="block px-4 py-2 font-semibold text-secondary-700" onClick={() => setMobileMenuOpen(false)}>
                                Products
                            </Link>

                            <div className="px-4 py-2 font-semibold text-secondary-900">Industries</div>
                            {navigation.industries.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="block px-6 py-2 text-secondary-700 hover:bg-primary-50 hover:text-primary-600"
                                    onClick={() => setMobileMenuOpen(false)}
                                >
                                    {item.name}
                                </Link>
                            ))}

                            <Link href="/technology" className="block px-4 py-2 font-semibold text-secondary-700" onClick={() => setMobileMenuOpen(false)}>
                                Technology
                            </Link>
                            <Link href="/insights" className="block px-4 py-2 font-semibold text-secondary-700" onClick={() => setMobileMenuOpen(false)}>
                                Insights
                            </Link>
                            <Link href="/pricing" className="block px-4 py-2 font-semibold text-secondary-700" onClick={() => setMobileMenuOpen(false)}>
                                Pricing
                            </Link>
                            <Link href="/about" className="block px-4 py-2 font-semibold text-secondary-700" onClick={() => setMobileMenuOpen(false)}>
                                About
                            </Link>
                            <Link href="/contact" className="block px-4 py-2 font-semibold text-secondary-700" onClick={() => setMobileMenuOpen(false)}>
                                Contact
                            </Link>

                            <div className="px-4 pt-4 space-y-2">
                                {user ? (
                                    <>
                                        <Link href="/dashboard" className="block w-full btn-outline text-center" onClick={() => setMobileMenuOpen(false)}>
                                            Dashboard
                                        </Link>
                                        <button
                                            onClick={() => { setMobileMenuOpen(false); handleLogout(); }}
                                            className="block w-full btn-primary text-center"
                                        >
                                            Sign Out
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" className="block w-full btn-outline text-center" onClick={() => setMobileMenuOpen(false)}>
                                            Login
                                        </Link>
                                        <Link href="/signup" className="block w-full btn-primary text-center" onClick={() => setMobileMenuOpen(false)}>
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
