import Link from 'next/link';

export default function AboutPage() {
    const timeline = [
        { year: '1996', event: 'Founded', description: 'FinPaySec established as a security technology provider' },
        { year: '2005', event: 'Global Expansion', description: 'Expanded operations to 50+ countries' },
        { year: '2012', event: 'Innovation Milestone', description: 'Launched AI-powered fraud detection platform' },
        { year: '2018', event: 'Industry Leadership', description: 'Processed over $1 trillion in secure transactions' },
        { year: '2023', event: 'Digital Transformation', description: 'Introduced blockchain-based identity solutions' },
        { year: '2026', event: 'Market Leader', description: 'Trusted by 2,500+ enterprise clients globally' },
    ];

    const leadership = [
        { name: 'Sarah Chen', role: 'Chief Executive Officer', experience: '25+ years in fintech innovation' },
        { name: 'Michael Rodriguez', role: 'Chief Technology Officer', experience: 'Former VP of Security at Fortune 100 bank' },
        { name: 'Dr. Aisha Patel', role: 'Chief Security Officer', experience: 'Ph.D. in Cryptography, 20+ patents' },
        { name: 'James Thompson', role: 'Chief Operating Officer', experience: '30+ years in enterprise operations' },
    ];

    const awards = [
        { title: 'Best Payment Security Platform 2026', org: 'Global Fintech Awards' },
        { title: 'Innovation Excellence Award', org: 'Digital Banking Summit' },
        { title: 'Cybersecurity Leader of the Year', org: 'Tech Innovation Forum' },
        { title: 'Top 50 Fintech Companies', org: 'Financial Times' },
    ];

    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                        About FinPaySec
                    </h1>
                    <p className="text-xl text-secondary-700 max-w-3xl mx-auto">
                        Over 170 years of combined experience in innovation, shaping trust in the digital age through cutting-edge security technology
                    </p>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
                        <div className="bg-gradient-to-br from-primary-600 to-primary-700 text-white rounded-2xl p-10">
                            <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
                            <p className="text-white/90 text-lg leading-relaxed">
                                To empower businesses and institutions worldwide with the most advanced security technology, 
                                creating unshakeable confidence in digital financial transactions. We strive to make secure 
                                payments accessible, reliable, and seamless for everyone.
                            </p>
                        </div>
                        <div className="bg-gradient-to-br from-secondary-700 to-secondary-900 text-white rounded-2xl p-10">
                            <h2 className="text-3xl font-bold mb-4">Our Vision</h2>
                            <p className="text-white/90 text-lg leading-relaxed">
                                To be the world&apos;s most trusted security technology partner, pioneering innovations 
                                that shape the future of digital commerce, financial services, and identity authentication 
                                for generations to come.
                            </p>
                        </div>
                    </div>

                    {/* Values */}
                    <h2 className="text-4xl font-bold text-secondary-900 mb-8 text-center">Core Values Driving Our Success</h2>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-16">
                        {[
                            { 
                                title: 'Innovation', 
                                icon: '💡',
                                description: 'Pioneering next-generation security solutions through continuous R&D and technological advancement' 
                            },
                            { 
                                title: 'Trust', 
                                icon: '🤝',
                                description: 'Building unbreakable confidence through proven reliability, transparency, and 99.9% uptime SLA' 
                            },
                            { 
                                title: 'Excellence', 
                                icon: '⭐',
                                description: 'Delivering world-class enterprise solutions that exceed industry standards and client expectations' 
                            },
                            { 
                                title: 'Integrity', 
                                icon: '🛡️',
                                description: 'Operating with unwavering ethics, compliance, and commitment to data privacy and security' 
                            },
                        ].map((value, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
                                <div className="text-5xl mb-4">{value.icon}</div>
                                <h3 className="text-xl font-bold text-secondary-900 mb-3">{value.title}</h3>
                                <p className="text-secondary-700 text-sm">{value.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Company Timeline */}
                    <h2 className="text-4xl font-bold text-secondary-900 mb-10 text-center">Our Journey</h2>
                    <div className="relative">
                        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary-200"></div>
                        <div className="space-y-8">
                            {timeline.map((item, idx) => (
                                <div key={idx} className={`flex items-center ${idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                                    <div className="w-1/2"></div>
                                    <div className="relative z-10 w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center mx-4">
                                        <span className="text-white font-bold text-sm">{item.year}</span>
                                    </div>
                                    <div className="w-1/2">
                                        <div className={`bg-white rounded-xl p-6 shadow-lg ${idx % 2 === 0 ? 'mr-8' : 'ml-8'}`}>
                                            <h3 className="text-xl font-bold text-secondary-900 mb-2">{item.event}</h3>
                                            <p className="text-secondary-700">{item.description}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Leadership Team */}
            <section className="section-padding bg-secondary-50">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-4 text-center">Leadership Team</h2>
                    <p className="text-xl text-secondary-700 text-center mb-12 max-w-3xl mx-auto">
                        Meet the visionaries behind FinPaySec&apos;s success - industry experts with decades of combined experience
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {leadership.map((leader, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-6 shadow-lg text-center hover:shadow-xl transition-shadow">
                                <div className="w-24 h-24 bg-gradient-to-br from-primary-100 to-primary-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                                    <span className="text-3xl font-bold text-primary-700">{leader.name.charAt(0)}</span>
                                </div>
                                <h3 className="text-lg font-bold text-secondary-900 mb-2">{leader.name}</h3>
                                <p className="text-primary-600 font-semibold text-sm mb-3">{leader.role}</p>
                                <p className="text-secondary-600 text-sm">{leader.experience}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Global Presence */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-8 text-center">Global Presence</h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                        {[
                            { number: '145', label: 'Countries Worldwide', icon: '🌍' },
                            { number: '2,500+', label: 'Enterprise Clients', icon: '🏢' },
                            { number: '$50B+', label: 'Secured Annually', icon: '💰' },
                            { number: '3,000+', label: 'Team Members', icon: '👥' },
                        ].map((stat, idx) => (
                            <div key={idx} className="text-center">
                                <div className="text-4xl mb-3">{stat.icon}</div>
                                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.number}</div>
                                <div className="text-secondary-700 font-medium">{stat.label}</div>
                            </div>
                        ))}
                    </div>

                    <p className="text-lg text-secondary-700 text-center max-w-4xl mx-auto mb-8">
                        With headquarters in New York and regional offices in London, Singapore, Tokyo, Dubai, and São Paulo, 
                        we provide 24/7 support and local expertise to our global client base. Our solutions protect billions 
                        of transactions every day across banking, fintech, e-commerce, and government sectors.
                    </p>
                </div>
            </section>

            {/* Awards & Recognition */}
            <section className="section-padding bg-gradient-to-br from-primary-600 to-primary-800 text-white">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold mb-4 text-center">Awards & Recognition</h2>
                    <p className="text-white/90 text-center mb-12 max-w-2xl mx-auto">
                        Recognized globally for excellence in security innovation and customer success
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {awards.map((award, idx) => (
                            <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-white/20 transition-colors">
                                <div className="text-4xl mb-4">🏆</div>
                                <h3 className="text-lg font-bold mb-2">{award.title}</h3>
                                <p className="text-white/80 text-sm">{award.org}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Customer Testimonials */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-4 text-center">Trusted by Industry Leaders</h2>
                    <p className="text-xl text-secondary-700 text-center mb-12">
                        See what our clients say about partnering with FinPaySec
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                quote: "FinPaySec has been instrumental in securing our digital transformation. Their fraud prevention reduced our losses by 94% in the first year.",
                                author: "David Martinez",
                                role: "CTO, GlobalBank International",
                                company: "Fortune 500 Banking"
                            },
                            {
                                quote: "The seamless integration and 99.99% uptime have made FinPaySec our trusted partner for processing over 50 million monthly transactions.",
                                author: "Emily Chen",
                                role: "VP of Operations, PayFlow",
                                company: "Leading Fintech Platform"
                            },
                            {
                                quote: "Their compliance expertise and PCI DSS Level 1 certification gave us the confidence to expand globally while maintaining security standards.",
                                author: "Robert Johnson",
                                role: "CISO, RetailCorp",
                                company: "E-commerce Enterprise"
                            },
                        ].map((testimonial, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border-t-4 border-primary-600">
                                <p className="text-secondary-700 italic mb-6">&quot;{testimonial.quote}&quot;</p>
                                <div className="border-t pt-4">
                                    <p className="font-bold text-secondary-900">{testimonial.author}</p>
                                    <p className="text-sm text-primary-600">{testimonial.role}</p>
                                    <p className="text-xs text-secondary-600 mt-1">{testimonial.company}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Certifications & Compliance */}
            <section className="section-padding bg-secondary-50">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-12 text-center">
                        Industry-Leading Certifications & Compliance
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                        {[
                            { cert: 'ISO 27001', desc: 'Information Security Management' },
                            { cert: 'PCI DSS Level 1', desc: 'Payment Card Industry Standard' },
                            { cert: 'SOC 2 Type II', desc: 'Service Organization Controls' },
                            { cert: 'GDPR Compliant', desc: 'European Data Protection' },
                            { cert: 'CCPA Compliant', desc: 'California Consumer Privacy' },
                            { cert: 'HIPAA Ready', desc: 'Healthcare Information Security' },
                            { cert: 'FedRAMP', desc: 'Federal Government Cloud' },
                            { cert: 'CSA STAR', desc: 'Cloud Security Alliance' },
                        ].map((item, idx) => (
                            <div key={idx} className="bg-white rounded-lg p-6 text-center shadow hover:shadow-lg transition-shadow">
                                <div className="text-3xl mb-3">✓</div>
                                <h3 className="text-lg font-bold text-secondary-900 mb-1">{item.cert}</h3>
                                <p className="text-sm text-secondary-600">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-gradient-to-r from-secondary-900 to-secondary-800 text-white text-center">
                <div className="container-custom max-w-4xl">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Join Our Team</h2>
                    <p className="text-xl mb-4 text-white/90">
                        Be part of the team shaping the future of financial security
                    </p>
                    <p className="text-lg mb-8 text-white/80 max-w-2xl mx-auto">
                        We&apos;re always looking for talented engineers, security experts, and business leaders who are 
                        passionate about innovation and making digital transactions safer for everyone.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link 
                            href="/contact" 
                            className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg transition-colors font-semibold text-lg shadow-lg"
                        >
                            View Open Positions
                        </Link>
                        <Link 
                            href="/contact" 
                            className="inline-block bg-white hover:bg-secondary-50 text-secondary-900 px-8 py-4 rounded-lg transition-colors font-semibold text-lg shadow-lg"
                        >
                            Contact Us
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
