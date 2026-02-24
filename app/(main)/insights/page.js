'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function InsightsPage() {
    const [selectedCategory, setSelectedCategory] = useState('All');

    const categories = ['All', 'Industry Trends', 'Security', 'Case Study', 'Compliance', 'Technology', 'Identity'];

    const articles = [
        {
            title: 'The Future of Digital Payments in 2026',
            category: 'Industry Trends',
            date: 'Feb 15, 2026',
            readTime: '8 min read',
            excerpt: 'Exploring emerging payment technologies and their impact on global commerce, including the rise of embedded finance, BNPL solutions, and real-time payment systems.',
            featured: true
        },
        {
            title: 'Implementing Zero-Trust Security in Financial Services',
            category: 'Security',
            date: 'Feb 10, 2026',
            readTime: '12 min read',
            excerpt: 'Best practices for adopting zero-trust architecture in banking and fintech, covering identity verification, micro-segmentation, and continuous monitoring.',
            featured: false
        },
        {
            title: 'AI-Powered Fraud Detection: A Case Study',
            category: 'Case Study',
            date: 'Feb 5, 2026',
            readTime: '10 min read',
            excerpt: 'How machine learning reduced fraud by 85% for a leading e-commerce platform processing 5M monthly transactions while improving customer experience.',
            featured: true
        },
        {
            title: 'Regulatory Compliance in the Age of Digital Currencies',
            category: 'Compliance',
            date: 'Jan 28, 2026',
            readTime: '15 min read',
            excerpt: 'Navigating the evolving regulatory landscape for digital payment providers, including MiCA, FATF guidelines, and jurisdiction-specific requirements.',
            featured: false
        },
        {
            title: 'Multi-Factor Authentication: Beyond Passwords',
            category: 'Technology',
            date: 'Jan 20, 2026',
            readTime: '7 min read',
            excerpt: 'The evolution of authentication methods and biometric security, from FIDO2 standards to behavioral biometrics and passwordless authentication.',
            featured: false
        },
        {
            title: 'Building Trust in Digital Identity Systems',
            category: 'Identity',
            date: 'Jan 15, 2026',
            readTime: '11 min read',
            excerpt: 'How governments and enterprises are implementing secure digital ID solutions using blockchain, verifiable credentials, and decentralized identity.',
            featured: false
        },
        {
            title: 'Real-Time Payment Systems: Global Adoption Trends',
            category: 'Industry Trends',
            date: 'Jan 10, 2026',
            readTime: '9 min read',
            excerpt: 'Analysis of instant payment infrastructure adoption across markets, from FedNow and PIX to UPI and faster payment systems worldwide.',
            featured: false
        },
        {
            title: 'PCI DSS 4.0: What Changed and Why It Matters',
            category: 'Compliance',
            date: 'Jan 5, 2026',
            readTime: '13 min read',
            excerpt: 'Comprehensive guide to the latest PCI DSS requirements, new controls for cloud environments, and customized implementation approaches.',
            featured: false
        },
        {
            title: 'Tokenization vs Encryption: Choosing the Right Data Protection',
            category: 'Security',
            date: 'Dec 28, 2025',
            readTime: '8 min read',
            excerpt: 'Technical comparison of tokenization and encryption strategies for protecting sensitive payment and customer data in different use cases.',
            featured: false
        },
    ];

    const filteredArticles = selectedCategory === 'All' 
        ? articles 
        : articles.filter(article => article.category === selectedCategory);

    const featuredArticle = articles.find(a => a.featured);

    return (
        <main className="pt-20">\n            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                        Insights & Resources
                    </h1>
                    <p className="text-xl text-secondary-700 max-w-3xl mx-auto">
                        Industry insights, case studies, and thought leadership from our experts
                    </p>
                </div>
            </section>

            {/* Featured Article */}
            <section className="section-padding bg-gradient-to-br from-primary-600 to-primary-800 text-white">
                <div className="container-custom max-w-6xl">
                    <div className="flex items-center gap-2 mb-4">
                        <span className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">⭐ Featured</span>
                        <span className="bg-white/20 px-3 py-1 rounded-full text-sm">{featuredArticle.category}</span>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-4">{featuredArticle.title}</h2>
                            <p className="text-white/90 text-lg mb-6">{featuredArticle.excerpt}</p>
                            <div className="flex items-center gap-6 text-white/80 mb-6">
                                <span>{featuredArticle.date}</span>
                                <span>•</span>
                                <span>{featuredArticle.readTime}</span>
                            </div>
                            <Link href="#" className="inline-block bg-white text-primary-700 px-6 py-3 rounded-lg font-semibold hover:bg-secondary-50 transition-colors">
                                Read Full Article →
                            </Link>
                        </div>
                        <div className="h-96 bg-white/10 backdrop-blur-sm rounded-2xl"></div>
                    </div>
                </div>
            </section>

            {/* Category Filter */}
            <section className="section-padding bg-secondary-50">
                <div className="container-custom max-w-6xl">
                    <div className="flex flex-wrap justify-center gap-3 mb-12">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setSelectedCategory(category)}
                                className={`px-6 py-2 rounded-full font-semibold transition-colors ${
                                    selectedCategory === category
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-white text-secondary-700 hover:bg-secondary-100'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    {/* Articles Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredArticles.map((article, idx) => (
                            <div key={idx} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                                <div className="h-48 bg-gradient-to-br from-primary-100 to-secondary-100 flex items-center justify-center">
                                    <span className="text-6xl opacity-30">📰</span>
                                </div>
                                <div className="p-6">
                                    <div className="text-sm text-primary-600 font-semibold mb-2">{article.category}</div>
                                    <h3 className="text-xl font-bold text-secondary-900 mb-3 line-clamp-2">{article.title}</h3>
                                    <p className="text-secondary-700 mb-4 text-sm line-clamp-3">{article.excerpt}</p>
                                    <div className="flex items-center justify-between text-sm text-secondary-600 mb-4">
                                        <span>{article.date}</span>
                                        <span>{article.readTime}</span>
                                    </div>
                                    <Link href="#" className="text-primary-600 font-semibold hover:text-primary-700 text-sm">
                                        Read More →
                                    </Link>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Downloadable Resources */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-4 text-center">Downloadable Resources</h2>
                    <p className="text-xl text-secondary-700 text-center mb-12">
                        In-depth guides, whitepapers, and reports for security professionals
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: 'Payment Security Best Practices 2026',
                                type: 'Whitepaper',
                                pages: '42 pages',
                                description: 'Comprehensive guide covering PCI DSS 4.0, tokenization strategies, and fraud prevention frameworks for payment processors.',
                                icon: '📄'
                            },
                            {
                                title: 'State of Digital Fraud Report',
                                type: 'Research Report',
                                pages: '68 pages',
                                description: 'Annual analysis of fraud trends, attack vectors, and defensive strategies based on 10B+ transaction analysis.',
                                icon: '📊'
                            },
                            {
                                title: 'Zero-Trust Security Implementation Guide',
                                type: 'Technical Guide',
                                pages: '35 pages',
                                description: 'Step-by-step implementation guide for financial institutions adopting zero-trust architecture with real-world examples.',
                                icon: '🔒'
                            },
                            {
                                title: 'Compliance Automation Playbook',
                                type: 'Ebook',
                                pages: '56 pages',
                                description: 'Strategies for automating KYC, AML, and regulatory reporting across multiple jurisdictions with case studies.',
                                icon: '📚'
                            },
                        ].map((resource, idx) => (
                            <div key={idx} className="bg-gradient-to-br from-white to-primary-50 rounded-xl p-8 shadow-lg border-2 border-primary-200 hover:border-primary-400 transition-colors">
                                <div className="flex items-start gap-4">
                                    <div className="text-5xl">{resource.icon}</div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-2">
                                            <span className="bg-primary-600 text-white text-xs px-2 py-1 rounded">{resource.type}</span>
                                            <span className="text-sm text-secondary-600">{resource.pages}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-secondary-900 mb-2">{resource.title}</h3>
                                        <p className="text-secondary-700 mb-4 text-sm">{resource.description}</p>
                                        <button className="bg-primary-600 hover:bg-primary-700 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
                                            Download PDF
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Newsletter */}
            <section className="section-padding bg-gradient-to-r from-secondary-900 to-secondary-800 text-white">
                <div className="container-custom max-w-4xl text-center">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Stay Informed</h2>
                    <p className="text-xl mb-8 text-white/90">
                        Subscribe to our newsletter for weekly insights on payment security, fraud prevention, and regulatory updates
                    </p>
                    <div className="max-w-xl mx-auto">
                        <div className="flex flex-col sm:flex-row gap-3">
                            <input 
                                type="email" 
                                placeholder="Enter your email address"
                                className="flex-1 px-4 py-3 rounded-lg text-secondary-900 focus:ring-2 focus:ring-primary-500"
                            />
                            <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors whitespace-nowrap">
                                Subscribe
                            </button>
                        </div>
                        <p className="text-white/70 text-sm mt-4">
                            Join 15,000+ security professionals. Unsubscribe anytime.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
