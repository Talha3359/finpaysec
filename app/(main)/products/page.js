import Link from 'next/link';

export default function ProductsPage() {
    const products = [
        {
            name: 'PaySecure Gateway',
            tagline: 'Enterprise Payment Processing Platform',
            description: 'Complete payment processing gateway with advanced security features and global reach',
            longDescription: 'Our flagship payment gateway processes millions of transactions daily with 99.99% uptime. Built on cloud-native architecture with multi-region redundancy, it supports 150+ currencies and 200+ payment methods worldwide.',
            features: [
                'Multi-currency support (150+ currencies)',
                'Real-time processing (&lt; 200ms latency)',
                'Advanced fraud detection with ML',
                '3D Secure 2.0 authentication',
                'Smart routing and failover',
                'Tokenization and PCI DSS compliance',
                'Settlement in 42 currencies',
                'Detailed analytics dashboard',
                'API-first architecture',
                'Webhook notifications'
            ],
            useCases: ['E-commerce platforms', 'Digital marketplaces', 'Subscription services', 'Mobile payments'],
            icon: '💳',
            pricing: 'Starting at $299/month + 2.9% + $0.30 per transaction'
        },
        {
            name: 'SecureAuth Platform',
            tagline: 'Zero-Trust Identity Management',
            description: 'Enterprise authentication and identity management solution with passwordless options',
            longDescription: 'Industry-leading identity and access management platform supporting 10M+ daily authentications. Reduce security breaches by 95% with adaptive authentication, biometrics, and continuous risk assessment.',
            features: [
                'Multi-factor authentication (MFA)',
                'Single sign-on (SSO) across 500+ apps',
                'Biometric authentication (Face ID, Touch ID, fingerprint)',
                'Passwordless login options',
                'Adaptive risk-based authentication',
                'Session management and monitoring',
                'Directory services integration (AD, LDAP)',
                'OAuth 2.0 and SAML 2.0 support',
                'Mobile SDK for iOS and Android',
               'Compliance reporting (SOC 2, ISO 27001)'
            ],
            useCases: ['Enterprise portals', 'Banking applications', 'Healthcare systems', 'Government services'],
            icon: '🔐',
            pricing: 'Starting at $499/month + $2 per active user'
        },
        {
            name: 'FraudGuard AI',
            tagline: 'AI-Powered Fraud Prevention',
            description: 'Machine learning-powered fraud detection and prevention system with real-time decisioning',
            longDescription: 'Stop fraud before it happens with our proprietary AI engine trained on 50 billion+ transactions. Reduce false positives by 80% while catching 99.6% of fraudulent activities with adaptive machine learning models.',
            features: [
                'Real-time fraud scoring (&lt; 50ms)',
                'Machine learning risk models',
                'Behavioral biometrics analysis',
                'Device fingerprinting and tracking',
                'Velocity checks and pattern detection',
                'Network analysis and link mapping',
                'Automated rule engine',
                'Manual review queue management',
                'Chargeback prevention alerts',
                'Global fraud intelligence network'
            ],
            useCases: ['Payment processors', 'Cryptocurrency exchanges', 'Online gaming', 'Travel booking'],
            icon: '🛡️',
            pricing: 'Starting at $799/month + $0.05 per transaction analyzed'
        },
        {
            name: 'ComplianceHub',
            tagline: 'Automated Regulatory Compliance',
            description: 'Comprehensive compliance management and automated regulatory reporting',
            longDescription: 'Never miss a compliance deadline again. Our platform automates KYC, AML, and regulatory reporting across 45+ jurisdictions. Reduce compliance costs by 60% and audit preparation time by 75%.',
            features: [
                'KYC/AML verification and screening',
                'Automated regulatory reporting',
                'Sanctions list screening (OFAC, UN, EU)',
                'Transaction monitoring and alerts',
                'Audit trail generation',
                'Document management and e-signature',
                'Risk assessment and scoring',
                'Regulatory change tracking',
                'Compliance calendar and reminders',
                'White-label customer onboarding'
            ],
            useCases: ['Financial institutions', 'Fintech startups', 'Crypto platforms', 'Insurance companies'],
            icon: '📊',
            pricing: 'Starting at $599/month + usage-based screening fees'
        },
    ];

    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                        Our Products
                    </h1>
                    <p className="text-xl text-secondary-700 max-w-3xl mx-auto mb-4">
                        Enterprise-grade security products designed for modern financial operations
                    </p>
                    <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
                        Trusted by 2,500+ enterprises to secure $50B+ in transactions annually
                    </p>
                </div>
            </section>

            {/* Products Detail */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    {products.map((product, idx) => (
                        <div key={idx} className={`mb-20 ${idx % 2 === 0 ? '' : 'flex flex-col lg:flex-row-reverse'}`}>
                            <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                                    <div className="p-10 bg-gradient-to-br from-primary-600 to-primary-700 text-white flex flex-col justify-center">
                                        <div className="text-6xl mb-4">{product.icon}</div>
                                        <h2 className="text-4xl font-bold mb-3">{product.name}</h2>
                                        <p className="text-xl text-white/90 mb-6">{product.tagline}</p>
                                        <p className="text-white/80 mb-8">{product.longDescription}</p>
                                        <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                                            <p className="text-sm text-white/70 mb-1">Pricing</p>
                                            <p className="text-lg font-semibold">{product.pricing}</p>
                                        </div>
                                    </div>
                                    <div className="p-10">
                                        <h3 className="text-2xl font-bold text-secondary-900 mb-6">Key Features</h3>
                                        <ul className="space-y-3 mb-8">
                                            {product.features.map((feature, i) => (
                                                <li key={i} className="flex items-start text-secondary-700">
                                                    <svg className="w-6 h-6 text-primary-600 mr-3 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                    </svg>
                                                    <span>{feature}</span>
                                                </li>
                                            ))}
                                        </ul>
                                        <div className="border-t pt-6">
                                            <h4 className="font-bold text-secondary-900 mb-3">Common Use Cases</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {product.useCases.map((useCase, i) => (
                                                    <span key={i} className="bg-secondary-100 text-secondary-700 px-3 py-1 rounded-full text-sm">
                                                        {useCase}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-secondary-50 p-6 flex justify-between items-center border-t">
                                    <div className="text-sm text-secondary-700">
                                        <span className="font-semibold">Need a demo?</span> See how {product.name} can transform your operations
                                    </div>
                                    <div className="flex gap-3">
                                        <Link href="/contact" className="bg-primary-600 hover:bg-primary-700 text-white px-6 py-2 rounded-lg transition-colors font-semibold">
                                            Contact Sales
                                        </Link>
                                        <Link href="/pricing" className="bg-white hover:bg-secondary-100 text-secondary-900 px-6 py-2 rounded-lg transition-colors font-semibold border border-secondary-300">
                                            See Pricing
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Comparison Matrix */}
            <section className="section-padding bg-secondary-50">
                <div className="container-custom max-w-7xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-4 text-center">Product Comparison</h2>
                    <p className="text-xl text-secondary-700 text-center mb-12">
                        Find the right solution for your business needs
                    </p>
                    <div className="overflow-x-auto">
                        <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
                            <thead className="bg-primary-600 text-white">
                                <tr>
                                    <th className="p-4 text-left">Feature</th>
                                    <th className="p-4 text-center">PaySecure Gateway</th>
                                    <th className="p-4 text-center">SecureAuth Platform</th>
                                    <th className="p-4 text-center">FraudGuard AI</th>
                                    <th className="p-4 text-center">ComplianceHub</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-secondary-200">
                                {[
                                    { feature: 'Payment Processing', values: ['✓', '—', '—', '—'] },
                                    { feature: 'Multi-factor Auth', values: ['—', '✓', '—', '—'] },
                                    { feature: 'Fraud Detection', values: ['✓', '—', '✓', '—'] },
                                    { feature: 'KYC/AML', values: ['—', '—', '—', '✓'] },
                                    { feature: 'API Access', values: ['✓', '✓', '✓', '✓'] },
                                    { feature: 'Real-time Analytics', values: ['✓', '✓', '✓', '✓'] },
                                    { feature: 'Compliance Reporting', values: ['✓', '—', '—', '✓'] },
                                    { feature: '24/7 Support', values: ['✓', '✓', '✓', '✓'] },
                                ].map((row, idx) => (
                                    <tr key={idx} className={idx % 2 === 0 ? 'bg-secondary-50' : 'bg-white'}>
                                        <td className="p-4 font-semibold text-secondary-900">{row.feature}</td>
                                        {row.values.map((val, i) => (
                                            <td key={i} className="p-4 text-center">
                                                {val === '✓' ? (
                                                    <span className="text-green-600 text-2xl">✓</span>
                                                ) : (
                                                    <span className="text-secondary-400">—</span>
                                                )}
                                            </td>
                                        ))}
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Integration Partners */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-4 text-center">Seamless Integrations</h2>
                    <p className="text-xl text-secondary-700 text-center mb-12">
                        Connect with 500+ platforms and services
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 mb-12">
                        {[
                            'Salesforce', 'SAP', 'Oracle', 'Microsoft Azure', 'AWS', 'Google Cloud',
                            'Shopify', 'WooCommerce', 'Magento', 'Stripe', 'PayPal', 'Square',
                            'Okta', 'Auth0', 'OneLogin', 'Slack', 'Zendesk', 'HubSpot'
                        ].map((partner, idx) => (
                            <div key={idx} className="bg-white rounded-lg p-4 shadow hover:shadow-lg transition-shadow flex items-center justify-center text-center">
                                <p className="text-secondary-700 font-semibold text-sm">{partner}</p>
                            </div>
                        ))}
                    </div>
                    <div className="text-center">
                        <Link href="/technology" className="text-primary-600 font-semibold hover:text-primary-700 text-lg">
                            View All Integrations & API Documentation →
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800 text-white text-center">
                <div className="container-custom max-w-4xl">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Get Started?</h2>
                    <p className="text-xl mb-8 text-white/90">
                        Join 2,500+ enterprises securing their digital transactions with FinPaySec
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link 
                            href="/signup" 
                            className="inline-block bg-white hover:bg-secondary-50 text-primary-700 px-8 py-4 rounded-lg transition-colors font-semibold text-lg shadow-lg"
                        >
                            Start Free Trial
                        </Link>
                        <Link 
                            href="/contact" 
                            className="inline-block bg-primary-700 hover:bg-primary-800 text-white px-8 py-4 rounded-lg transition-colors font-semibold text-lg border-2 border-white"
                        >
                            Schedule Demo
                        </Link>
                    </div>
                    <p className="text-white/70 text-sm mt-6">
                        No credit card required • 30-day free trial • Cancel anytime
                    </p>
                </div>
            </section>
        </main>
    );
}
