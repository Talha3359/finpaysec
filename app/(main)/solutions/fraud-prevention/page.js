import Link from 'next/link';

export default function FraudPreventionPage() {
    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="text-6xl mb-6">🎯</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                            Fraud Prevention
                        </h1>
                        <p className="text-xl text-secondary-700">
                            AI-powered fraud detection and prevention to protect your business
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <div className="bg-secondary-100 rounded-2xl p-8 flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-6xl mb-4">🤖</div>
                                <h3 className="text-2xl font-bold text-secondary-900 mb-2">AI-Powered Detection</h3>
                                <p className="text-secondary-700">Machine learning algorithms detect fraud in real-time</p>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-secondary-900 mb-4">
                                Stop Fraud Before It Happens
                            </h2>
                            <p className="text-secondary-700 mb-6">
                                Our advanced fraud prevention system uses artificial intelligence and machine learning to identify and block fraudulent transactions in real-time.
                            </p>
                            <ul className="space-y-3">
                                {[
                                    'Real-time transaction monitoring',
                                    'Behavioral analytics and anomaly detection',
                                    'Device fingerprinting',
                                    'Velocity checks and pattern recognition',
                                    'Automated fraud scoring',
                                    '24/7 fraud analyst support',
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
                    </div>

                    <div className="bg-gradient-primary text-white rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold mb-4">Protect Your Business from Fraud</h2>
                        <p className="text-white/90 mb-6">
                            Reduce chargebacks and protect revenue with our fraud prevention solutions
                        </p>
                        <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-secondary-100">
                            Request Demo
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
