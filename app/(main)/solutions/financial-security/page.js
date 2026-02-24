import Link from 'next/link';

export default function FinancialSecurityPage() {
    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="text-6xl mb-6">🔒</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                            Financial Security
                        </h1>
                        <p className="text-xl text-secondary-700">
                            Enterprise-grade security infrastructure protecting your financial operations
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
                        {[
                            {
                                title: 'Data Encryption',
                                description: 'Military-grade AES-256 encryption for all sensitive data',
                                icon: '🔐',
                            },
                            {
                                title: 'Compliance Management',
                                description: 'Automated compliance with global financial regulations',
                                icon: '📋',
                            },
                            {
                                title: 'Threat Detection',
                                description: 'AI-powered real-time threat monitoring and response',
                                icon: '🎯',
                            },
                        ].map((feature, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-8 shadow-lg card-hover">
                                <div className="text-5xl mb-4">{feature.icon}</div>
                                <h3 className="text-xl font-bold text-secondary-900 mb-3">{feature.title}</h3>
                                <p className="text-secondary-700">{feature.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="bg-gradient-primary text-white rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold mb-4">Protect Your Financial Assets</h2>
                        <p className="text-white/90 mb-6">
                            Enterprise security trusted by leading financial institutions
                        </p>
                        <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-secondary-100">
                            Get Started
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
