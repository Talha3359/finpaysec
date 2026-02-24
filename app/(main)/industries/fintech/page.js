import Link from 'next/link';

export default function FintechPage() {
    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="text-6xl mb-6">💰</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                            Fintech Solutions
                        </h1>
                        <p className="text-xl text-secondary-700">
                            Powering the next generation of financial technology companies
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <div className="mb-12">
                        <h2 className="text-4xl font-bold text-secondary-900 mb-6 text-center">
                            Built for Innovation
                        </h2>
                        <p className="text-xl text-secondary-700 text-center max-w-3xl mx-auto mb-12">
                            Our flexible, API-first platform enables fintech companies to build, scale, and innovate faster.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: 'Fast Integration', description: 'RESTful APIs and SDKs for rapid deployment', icon: '⚡' },
                            { title: 'Scalable Infrastructure', description: 'Handle millions of transactions seamlessly', icon: '📈' },
                            { title: 'Compliance Ready', description: 'Built-in regulatory compliance features', icon: '✅' },
                        ].map((feature, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-8 shadow-lg text-center card-hover">
                                <div className="text-5xl mb-4">{feature.icon}</div>
                                <h3 className="text-xl font-bold text-secondary-900 mb-3">{feature.title}</h3>
                                <p className="text-secondary-700">{feature.description}</p>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 bg-gradient-primary text-white rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold mb-4">Launch Your Fintech Product</h2>
                        <p className="text-white/90 mb-6">
                            Get to market faster with our comprehensive fintech platform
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
