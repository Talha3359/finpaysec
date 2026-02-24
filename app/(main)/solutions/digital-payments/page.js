import Link from 'next/link';

export default function DigitalPaymentsPage() {
    const useCases = [
        { title: 'E-commerce Platforms', desc: 'Accept payments globally with 150+ currencies and 200+ payment methods', icon: '🛒' },
        { title: 'Subscription Services', desc: 'Recurring billing, dunning management, and revenue optimization', icon: '🔄' },
        { title: 'Marketplaces', desc: 'Split payments, escrow services, and multi-party settlements', icon: '🏪' },
        { title: 'Mobile Commerce', desc: 'In-app payments, digital wallets, and contactless transactions', icon: '📱' },
    ];

    const stats = [
        { metric: '$50B+', label: 'Processed Annually' },
        { metric: '10M+', label: 'Daily Transactions' },
        { metric: '150+', label: 'Currencies Supported' },
        { metric: '99.99%', label: 'Uptime SLA' },
    ];

    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="text-6xl mb-6">💳</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                            Digital Payments
                        </h1>
                        <p className="text-xl text-secondary-700 mb-4">
                            Secure, scalable payment processing solutions for the modern digital economy
                        </p>
                        <p className="text-lg text-secondary-600">
                            Process payments across 145 countries with bank-grade security and real-time settlement
                        </p>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section className="section-padding bg-secondary-900 text-white">
                <div className="container-custom max-w-6xl">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {stats.map((stat, idx) => (
                            <div key={idx}>
                                <div className="text-4xl font-bold text-primary-400 mb-2">{stat.metric}</div>
                                <div className="text-white/80">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Main Content */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <div>
                            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
                                Next-Generation Payment Infrastructure
                            </h2>
                            <p className="text-secondary-700 mb-6">
                                Our digital payment solutions enable businesses to accept, process, and manage payments across all channels with enterprise-grade security, global reach, and sub-second latency.
                            </p>
                            <ul className="space-y-3">
                                {[
                                    'Multi-currency support (150+ currencies)',
                                    'Real-time payment processing (&lt; 200ms)',
                                    'Advanced AI fraud detection',
                                    'PCI DSS Level 1 certified infrastructure',
                                    'One-click checkout optimization',
                                    'Mobile wallets (Apple Pay, Google Pay)',
                                    'Cryptocurrency payment support',
                                    '3D Secure 2.0 authentication',
                                    'Smart routing and fallback',
                                    'Detailed analytics and reporting',
                                ].map((feature, idx) => (
                                    <li key={idx} className="flex items-start">
                                        <svg className="w-6 h-6 text-primary-600 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span className="text-secondary-700">{feature}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-6">
                            <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-2xl p-8">
                                <div className="text-5xl mb-4">🔐</div>
                                <h3 className="text-2xl font-bold mb-2">Bank-Level Security</h3>
                                <p className="text-white/90">End-to-end AES-256 encryption, tokenization, and PCI DSS compliance for all transactions</p>
                            </div>
                            <div className="bg-secondary-100 rounded-2xl p-8">
                                <h3 className="text-xl font-bold text-secondary-900 mb-4">ROI Impact</h3>
                                <ul className="space-y-2 text-secondary-700">
                                    <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> 35% increase in conversion rates</li>
                                    <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> 40% reduction in  payment failures</li>
                                    <li className="flex items-center"><span className="text-primary-600 mr-2">✓</span> 50% faster checkout experience</li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    {/* Use Cases */}
                    <h2 className="text-4xl font-bold text-secondary-900 mb-12 text-center">Built For Your Industry</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        {useCases.map((useCase, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                                <div className="text-5xl mb-4">{useCase.icon}</div>
                                <h3 className="text-lg font-bold text-secondary-900 mb-2">{useCase.title}</h3>
                                <p className="text-sm text-secondary-700">{useCase.desc}</p>
                            </div>
                        ))}
                    </div>

                    {/* Success Story */}
                    <div className="bg-gradient-to-br from-secondary-50 to-white rounded-2xl p-10 border-l-4 border-primary-600">
                        <div className="flex items-start gap-4 mb-4">
                            <div className="text-4xl">💼</div>
                            <div>
                                <h3 className="text-2xl font-bold text-secondary-900 mb-2">Success Story: GlobalRetail Inc.</h3>
                                <p className="text-secondary-700 mb-4">
                                    Leading e-commerce platform processing 5M monthly transactions increased revenue by 28% after implementing our payment solution.
                                </p>
                                <div className="grid grid-cols-3 gap-6 mb-4">
                                    <div>
                                        <div className="text-3xl font-bold text-primary-600">28%</div>
                                        <div className="text-sm text-secondary-600">Revenue Increase</div>
                                    </div>
                                    <div>
                                        <div className="text-3xl font-bold text-primary-600">92%</div>
                                        <div className="text-sm text-secondary-600">Fraud Reduction</div>
                                    </div>
                                    <div>
                                        <div className="text-3xl font-bold text-primary-600">2x</div>
                                        <div className="text-sm text-secondary-600">Faster Checkout</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800 text-white text-center">
                <div className="container-custom max-w-4xl">
                    <h2 className="text-4xl font-bold mb-4">Ready to Transform Your Payments?</h2>
                    <p className="text-xl text-white/90 mb-8">
                        Join 2,500+ enterprises using our digital payment solutions
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/contact" className="inline-block bg-white text-primary-700 px-8 py-4 rounded-lg font-semibold hover:bg-secondary-50 transition-colors">
                            Request Demo
                        </Link>
                        <Link href="/pricing" className="inline-block bg-primary-700 hover:bg-primary-800 text-white px-8 py-4 rounded-lg font-semibold border-2 border-white transition-colors">
                            View Pricing
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
