import Link from 'next/link';

export default function IdentityAuthenticationPage() {
    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="text-6xl mb-6">🛡️</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                            Identity & Authentication
                        </h1>
                        <p className="text-xl text-secondary-700">
                            Advanced identity verification and multi-factor authentication solutions
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <div className="mb-16">
                        <h2 className="text-4xl font-bold text-secondary-900 mb-8 text-center">
                            Comprehensive Identity Solutions
                        </h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {[
                                'Biometric authentication (fingerprint, facial recognition)',
                                'Multi-factor authentication (MFA)',
                                'Single sign-on (SSO) integration',
                                'Risk-based authentication',
                                'Identity verification and KYC',
                                'Passwordless authentication',
                            ].map((feature, idx) => (
                                <div key={idx} className="flex items-start bg-white rounded-lg p-6 shadow-sm">
                                    <svg className="w-6 h-6 text-primary-600 mr-4 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span className="text-secondary-700 font-medium">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-gradient-primary text-white rounded-2xl p-12 text-center">
                        <h2 className="text-3xl font-bold mb-4">Secure Every Identity</h2>
                        <p className="text-white/90 mb-6">
                            Protect your users with cutting-edge authentication technology
                        </p>
                        <Link href="/contact" className="btn-primary bg-white text-primary-600 hover:bg-secondary-100">
                            Learn More
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
