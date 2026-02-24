import Link from 'next/link';

export default function EnterprisesPage() {
    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="text-6xl mb-6">🏢</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                            Enterprise Solutions
                        </h1>
                        <p className="text-xl text-secondary-700">
                            Comprehensive payment security for large-scale enterprise operations
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <div>
                            <h2 className="text-3xl font-bold text-secondary-900 mb-6">
                                Enterprise-Scale Security
                            </h2>
                            <p className="text-secondary-700 mb-6">
                                Our enterprise solutions are designed to handle the complex security requirements of large organizations with global operations.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    'Multi-location deployment',
                                    'Custom integration with ERP systems',
                                    'Advanced analytics and reporting',
                                    'Dedicated support team',
                                    'White-label solutions available',
                                    'On-premise or cloud deployment',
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
                        <div className="bg-gradient-primary text-white rounded-2xl p-8">
                            <h3 className="text-2xl font-bold mb-4">Fortune 500 Trust</h3>
                            <p className="text-white/90 mb-6">
                                Join leading global enterprises using our security solutions to protect their payment operations.
                            </p>
                            <div className="bg-white/20 rounded-lg p-6 mb-6">
                                <div className="text-4xl font-bold mb-2">2,500+</div>
                                <div className="text-white/90">Enterprise Customers</div>
                            </div>
                            <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-secondary-100">
                                Contact Sales
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
