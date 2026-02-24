'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useLanguage } from '@/lib/LanguageContext';
import { translations } from '@/lib/translations';

export default function HomePage() {
    const { currentLanguage } = useLanguage();
    const t = translations[currentLanguage];
    
    const [counters, setCounters] = useState({
        clients: 0,
        transactions: 0,
        countries: 0,
        uptime: 0,
    });

    useEffect(() => {
        const targets = {
            clients: 2500,
            transactions: 50,
            countries: 145,
            uptime: 99.9,
        };

        const duration = 2000;
        const steps = 60;
        const interval = duration / steps;

        let step = 0;
        const timer = setInterval(() => {
            step++;
            const progress = step / steps;

            setCounters({
                clients: Math.floor(targets.clients * progress),
                transactions: Math.floor(targets.transactions * progress),
                countries: Math.floor(targets.countries * progress),
                uptime: (targets.uptime * progress).toFixed(1),
            });

            if (step >= steps) {
                clearInterval(timer);
                setCounters(targets);
            }
        }, interval);

        return () => clearInterval(timer);
    }, []);

    const solutions = [
        {
            title: 'Digital Payments',
            description: 'Secure, scalable payment processing solutions for modern businesses. Support for all major payment methods with real-time fraud detection.',
            icon: '💳',
            link: '/solutions/digital-payments',
        },
        {
            title: 'Financial Security',
            description: 'Enterprise-grade security infrastructure protecting billions in transactions. Advanced encryption and compliance management.',
            icon: '🔒',
            link: '/solutions/financial-security',
        },
        {
            title: 'Identity & Authentication',
            description: 'Multi-factor authentication and identity verification systems. Protect user accounts with cutting-edge biometric technology.',
            icon: '🛡️',
            link: '/solutions/identity-authentication',
        },
        {
            title: 'Fraud Prevention',
            description: 'AI-powered fraud detection and prevention. Real-time monitoring and automated threat response to protect your business.',
            icon: '🎯',
            link: '/solutions/fraud-prevention',
        },
    ];

    return (
        <main className="pt-20">
            {/* Hero Section */}
            <section className="section-padding bg-gradient-to-br from-secondary-900 via-secondary-800 to-primary-900 text-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in">
                            {t.hero.title}
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 mb-8 animate-slide-up">
                            {t.hero.subtitle}
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
                            <Link href="/signup" className="btn-primary bg-white text-primary-600 hover:bg-secondary-100">
                                {t.hero.cta1}
                            </Link>
                            <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-white border-2 border-white hover:bg-white hover:text-primary-600 transition-all duration-200">
                                {t.hero.cta2}
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 bg-white border-b border-secondary-200">
                <div className="container-custom">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                                {counters.clients.toLocaleString()}+
                            </div>
                            <div className="text-secondary-700 font-semibold">Enterprise Clients</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                                ${counters.transactions}B+
                            </div>
                            <div className="text-secondary-700 font-semibold">Transactions Secured</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                                {counters.countries}
                            </div>
                            <div className="text-secondary-700 font-semibold">Countries Worldwide</div>
                        </div>
                        <div className="text-center">
                            <div className="text-4xl md:text-5xl font-bold text-primary-600 mb-2">
                                {counters.uptime}%
                            </div>
                            <div className="text-secondary-700 font-semibold">Uptime SLA</div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Solutions Grid */}
            <section className="section-padding bg-secondary-50">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4">
                            Our Solutions
                        </h2>
                        <p className="text-xl text-secondary-700 max-w-3xl mx-auto">
                            Comprehensive security technology across three core segments
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
                        {solutions.map((solution, index) => (
                            <Link
                                key={index}
                                href={solution.link}
                                className="bg-white rounded-2xl p-8 shadow-lg card-hover group"
                            >
                                <div className="text-5xl mb-4">{solution.icon}</div>
                                <h3 className="text-2xl font-bold text-secondary-900 mb-3 group-hover:text-primary-600 transition-colors">
                                    {solution.title}
                                </h3>
                                <p className="text-secondary-700 mb-4">{solution.description}</p>
                                <span className="text-primary-600 font-semibold inline-flex items-center">
                                    Learn More
                                    <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Industries Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-secondary-900 mb-4">
                            Industries We Serve
                        </h2>
                        <p className="text-xl text-secondary-700 max-w-3xl mx-auto">
                            Trusted by leading organizations across multiple sectors
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {[
                            { name: 'Banking', icon: '🏦', link: '/industries/banking' },
                            { name: 'Fintech', icon: '💰', link: '/industries/fintech' },
                            { name: 'Government', icon: '🏛️', link: '/industries/government' },
                            { name: 'Enterprises', icon: '🏢', link: '/industries/enterprises' },
                        ].map((industry, index) => (
                            <Link
                                key={index}
                                href={industry.link}
                                className="bg-secondary-50 rounded-xl p-8 text-center card-hover group"
                            >
                                <div className="text-5xl mb-4">{industry.icon}</div>
                                <h3 className="text-xl font-bold text-secondary-900 group-hover:text-primary-600 transition-colors">
                                    {industry.name}
                                </h3>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* Trust Section */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold mb-4">
                                Built on Trust & Security
                            </h2>
                            <p className="text-xl text-white">
                                Over 170 years of innovation in security technology
                            </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                            <div className="text-center">
                                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Certified Secure</h3>
                                <p className="text-white/90">ISO 27001, PCI DSS, SOC 2 compliant</p>
                            </div>

                            <div className="text-center">
                                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                                        <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-2">24/7 Monitoring</h3>
                                <p className="text-white/90">Real-time threat detection & response</p>
                            </div>

                            <div className="text-center">
                                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <h3 className="text-xl font-bold mb-2">Global Reach</h3>
                                <p className="text-white/90">Serving 145 countries worldwide</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-white">
                <div className="container-custom">
                    <div className="bg-gradient-to-br from-primary-600 to-primary-800 rounded-3xl p-12 md:p-16 text-center text-white">
                        <h2 className="text-4xl md:text-5xl font-bold mb-4">
                            Ready to Secure Your Future?
                        </h2>
                        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                            Join thousands of enterprises trusting FinPaySec for their payment security needs
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link href="/signup" className="btn-primary bg-white text-primary-600 hover:bg-secondary-100">
                                Start Free Trial
                            </Link>
                            <Link href="/pricing" className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-white border-2 border-white hover:bg-white hover:text-primary-600 transition-all duration-200">
                                View Pricing
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
