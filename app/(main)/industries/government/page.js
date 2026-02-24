import Link from 'next/link';

export default function GovernmentPage() {
    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="text-6xl mb-6">🏛️</div>
                        <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                            Government Solutions
                        </h1>
                        <p className="text-xl text-secondary-700">
                            Secure digital identity and payment solutions for public sector organizations
                        </p>
                    </div>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="bg-gradient-primary text-white rounded-2xl p-8">
                            <h3 className="text-2xl font-bold mb-4">Trusted by 145 Governments</h3>
                            <p className="text-white/90 mb-6">
                                We provide secure identity verification, digital payment infrastructure, and currency technology to governments worldwide.
                            </p>
                            <div className="space-y-3">
                                {['Digital ID systems', 'E-government payment portals', 'Central bank digital currency (CBDC)', 'Secure citizen authentication'].map((item, idx) => (
                                    <div key={idx} className="flex items-center">
                                        <svg className="w-5 h-5 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                        </svg>
                                        <span>{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div>
                            <h2 className="text-3xl font-bold text-secondary-900 mb-6">
                                Public Sector Security
                            </h2>
                            <p className="text-secondary-700 mb-6">
                                Our government solutions meet the highest security standards and regulatory requirements for public sector organizations.
                            </p>
                            <ul className="space-y-4">
                                {[
                                    'FedRAMP and FISMA compliant',
                                    'Sovereign cloud deployment options',
                                    'Advanced encryption standards',
                                    'Audit trail and reporting',
                                    'Citizen privacy protection',
                                    'Interoperability with legacy systems',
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
                </div>
            </section>
        </main>
    );
}
