'use client';

import { useState } from 'react';

export default function ContactPage() {
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        message: '',
    });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 3000);
    };

    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                        Contact Us
                    </h1>
                    <p className="text-xl text-secondary-700 max-w-3xl mx-auto">
                        Get in touch with our team to learn how we can secure your financial operations
                    </p>
                </div>
            </section>

            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Contact Form */}
                        <div className="bg-white rounded-2xl shadow-lg p-8">
                            <h2 className="text-2xl font-bold text-secondary-900 mb-6">Send us a message</h2>

                            {submitted && (
                                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-700 text-sm">
                                    Thank you! We&apos;ll get back to you soon.
                                </div>
                            )}

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div>
                                    <label className="block text-sm font-semibold text-secondary-700 mb-2">
                                        Full Name
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-secondary-700 mb-2">
                                        Company
                                    </label>
                                    <input
                                        type="text"
                                        value={formData.company}
                                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-secondary-700 mb-2">
                                        Email
                                    </label>
                                    <input
                                        type="email"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                        required
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-secondary-700 mb-2">
                                        Phone
                                    </label>
                                    <input
                                        type="tel"
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-secondary-700 mb-2">
                                        Message
                                    </label>
                                    <textarea
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        rows={5}
                                        className="w-full px-4 py-3 border border-secondary-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                                        required
                                    ></textarea>
                                </div>

                                <button type="submit" className="w-full btn-primary py-3.5">
                                    Send Message
                                </button>
                            </form>
                        </div>

                        {/* Contact Information */}
                        <div>
                            <div className="bg-gradient-primary text-white rounded-2xl p-8 mb-8">
                                <h2 className="text-2xl font-bold mb-6">Get in Touch</h2>
                                <div className="space-y-6">
                                    <div className="flex items-start">
                                        <svg className="w-6 h-6 mr-4 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                        </svg>
                                        <div>
                                            <div className="font-semibold mb-1">Email</div>
                                            <div className="text-white/90">contact@finpaysec.com</div>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <svg className="w-6 h-6 mr-4 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                                        </svg>
                                        <div>
                                            <div className="font-semibold mb-1">Phone</div>
                                            <div className="text-white/90">+1 (555) 123-4567</div>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <svg className="w-6 h-6 mr-4 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                        </svg>
                                        <div>
                                            <div className="font-semibold mb-1">Headquarters</div>
                                            <div className="text-white/90">
                                                123 Security Boulevard<br />
                                                San Francisco, CA 94102<br />
                                                United States
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-secondary-50 rounded-2xl p-8">
                                <h3 className="text-xl font-bold text-secondary-900 mb-4">Business Hours (PST)</h3>
                                <div className="space-y-2 text-secondary-700">
                                    <div className="flex justify-between">
                                        <span>Monday - Friday</span>
                                        <span className="font-semibold">9:00 AM - 6:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Saturday</span>
                                        <span className="font-semibold">10:00 AM - 4:00 PM</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span>Sunday</span>
                                        <span className="font-semibold">Closed</span>
                                    </div>
                                </div>
                                <div className="mt-4 pt-4 border-t border-secondary-200">
                                    <p className="text-sm text-secondary-600">
                                        <strong>24/7 Support</strong> available for Enterprise clients
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Global Offices */}
            <section className="section-padding bg-secondary-50">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-4 text-center">Global Offices</h2>
                    <p className="text-xl text-secondary-700 text-center mb-12">
                        Local presence, global reach - we&apos;re here to serve you worldwide
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                city: 'San Francisco',
                                country: 'United States',
                                address: '123 Security Blvd, CA 94102',
                                phone: '+1 (555) 123-4567',
                                email: 'us@finpaysec.com',
                                icon: '🇺🇸'
                            },
                            {
                                city: 'London',
                                country: 'United Kingdom',
                                address: '456 Fintech Street, EC2A 4BX',
                                phone: '+44 20 7123 4567',
                                email: 'uk@finpaysec.com',
                                icon: '🇬🇧'
                            },
                            {
                                city: 'Singapore',
                                country: 'Singapore',
                                address: '789 Marina Boulevard, 018980',
                                phone: '+65 6123 4567',
                                email: 'sg@finpaysec.com',
                                icon: '🇸🇬'
                            },
                            {
                                city: 'Tokyo',
                                country: 'Japan',
                                address: '1-2-3 Shibuya, Tokyo 150-0002',
                                phone: '+81 3 1234 5678',
                                email: 'jp@finpaysec.com',
                                icon: '🇯🇵'
                            },
                            {
                                city: 'Dubai',
                                country: 'United Arab Emirates',
                                address: 'DIFC, Gate Village 10',
                                phone: '+971 4 123 4567',
                                email: 'ae@finpaysec.com',
                                icon: '🇦🇪'
                            },
                            {
                                city: 'São Paulo',
                                country: 'Brazil',
                                address: 'Av. Paulista, 1000, 01310-100',
                                phone: '+55 11 3123 4567',
                                email: 'br@finpaysec.com',
                                icon: '🇧🇷'
                            },
                        ].map((office, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                                <div className="text-4xl mb-3">{office.icon}</div>
                                <h3 className="text-xl font-bold text-secondary-900 mb-1">{office.city}</h3>
                                <p className="text-sm text-secondary-600 mb-4">{office.country}</p>
                                <div className="space-y-2 text-sm text-secondary-700">
                                    <p>{office.address}</p>
                                    <p>{office.phone}</p>
                                    <p className="text-primary-600">{office.email}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Support Channels */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-12 text-center">How Can We Help?</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'Sales Inquiries',
                                description: 'Learn about our products, pricing, and schedule a demo with our sales team',
                                icon: '💼',
                                contact: 'sales@finpaysec.com',
                                hours: '9 AM - 6 PM PST',
                                cta: 'Contact Sales'
                            },
                            {
                                title: 'Technical Support',
                                description: '24/7 technical assistance for existing clients with dedicated support portal',
                                icon: '🛠️',
                                contact: 'support@finpaysec.com',
                                hours: '24/7 for Enterprise',
                                cta: 'Get Support'
                            },
                            {
                                title: 'Partnership & Integrations',
                                description: 'Explore partnership opportunities and integration possibilities',
                                icon: '🤝',
                                contact: 'partnerships@finpaysec.com',
                                hours: '9 AM - 6 PM PST',
                                cta: 'Partner With Us'
                            },
                        ].map((channel, idx) => (
                            <div key={idx} className="bg-gradient-to-br from-white to-primary-50 rounded-xl p-8 shadow-lg border border-primary-200 text-center">
                                <div className="text-5xl mb-4">{channel.icon}</div>
                                <h3 className="text-xl font-bold text-secondary-900 mb-3">{channel.title}</h3>
                                <p className="text-secondary-700 mb-4 text-sm">{channel.description}</p>
                                <div className="bg-white rounded-lg p-4 mb-4 text-sm">
                                    <p className="text-primary-600 font-semibold mb-1">{channel.contact}</p>
                                    <p className="text-secondary-600">{channel.hours}</p>
                                </div>
                                <button className="btn-primary w-full">{channel.cta}</button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-padding bg-secondary-50">
                <div className="container-custom max-w-4xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-4 text-center">Frequently Asked Questions</h2>
                    <p className="text-xl text-secondary-700 text-center mb-12">
                        Quick answers to common questions
                    </p>
                    <div className="space-y-6">
                        {[
                            {
                                q: 'What is your typical response time?',
                                a: 'We respond to sales inquiries within 24 hours on business days. Enterprise support clients receive response within 1 hour for critical issues.'
                            },
                            {
                                q: 'Do you offer on-site consultations?',
                                a: 'Yes, for Enterprise clients we offer on-site consultations and implementation support. Contact our sales team to discuss your requirements.'
                            },
                            {
                                q: 'Can I schedule a product demo?',
                                a: 'Absolutely! You can schedule a personalized demo by contacting our sales team or filling out the contact form above. Demos typically last 30-45 minutes.'
                            },
                            {
                                q: 'What languages do you support?',
                                a: 'Our platform and documentation are available in 20+ languages. Our support team can assist in English, Spanish, French, German, Japanese, and Mandarin.'
                            },
                            {
                                q: 'How do I report a security issue?',
                                a: 'Security issues should be reported immediately to security@finpaysec.com. We have a 24/7 security response team for critical vulnerabilities.'
                            },
                        ].map((faq, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-6 shadow-lg">
                                <h3 className="text-lg font-bold text-secondary-900 mb-2">{faq.q}</h3>
                                <p className="text-secondary-700">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800 text-white text-center">
                <div className="container-custom max-w-4xl">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Still Have Questions?</h2>
                    <p className="text-xl mb-8 text-white/90">
                        Our team is ready to help you find the perfect security solution
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a 
                            href="mailto:contact@finpaysec.com"
                            className="inline-block bg-white hover:bg-secondary-50 text-primary-700 px-8 py-4 rounded-lg transition-colors font-semibold text-lg shadow-lg"
                        >
                            Email Us
                        </a>
                        <a 
                            href="tel:+15551234567"
                            className="inline-block bg-primary-700 hover:bg-primary-800 text-white px-8 py-4 rounded-lg transition-colors font-semibold text-lg border-2 border-white"
                        >
                            Call Now
                        </a>
                    </div>
                </div>
            </section>
        </main>
    );
}
