import Link from 'next/link';

export default function TechnologyPage() {
    const techStack = [
        { 
            title: 'Cloud-Native Architecture', 
            description: 'Scalable, resilient infrastructure built for the cloud with multi-region deployment',
            details: 'Kubernetes orchestration, microservices architecture, auto-scaling up to 10,000 TPS, multi-AZ deployment across AWS, Azure, and GCP',
            icon: '☁️',
            metrics: ['99.99% Uptime', 'Multi-Region', 'Auto-Scaling']
        },
        { 
            title: 'AI & Machine Learning', 
            description: 'Advanced algorithms for fraud detection and risk assessment powered by deep learning',
            details: 'Neural networks trained on 50B+ transactions, real-time anomaly detection, adaptive learning models, GPU-accelerated inference',
            icon: '🤖',
            metrics: ['99.6% Accuracy', '&lt; 50ms Inference', 'Continuous Learning']
        },
        { 
            title: 'Blockchain Integration', 
            description: 'Distributed ledger technology for immutable audit trails and enhanced security',
            details: 'Ethereum and Hyperledger integration, smart contract support, decentralized identity verification, cryptographic proof of transactions',
            icon: '⛓️',
            metrics: ['Immutable', 'Decentralized', 'Cryptographic']
        },
        { 
            title: 'API-First Design', 
            description: 'RESTful APIs and SDKs for seamless integration with comprehensive documentation',
            details: 'OpenAPI 3.0 specification, SDKs for 12+ languages, webhook support, GraphQL endpoints, version management',
            icon: '🔌',
            metrics: ['12+ SDKs', '99.9% API Uptime', 'Real-time Webhooks']
        },
        { 
            title: 'Zero-Trust Security', 
            description: 'Multi-layered security with continuous verification and least-privilege access',
            details: 'End-to-end encryption (AES-256), TLS 1.3, mutual TLS, network segmentation, IP whitelisting, DDoS protection',
            icon: '🛡️',
            metrics: ['AES-256', 'Zero Knowledge', 'Multi-Layer']
        },
        { 
            title: 'Real-Time Processing', 
            description: 'Sub-second transaction processing and monitoring with event-driven architecture',
            details: 'Stream processing with Apache Kafka, in-memory caching, edge computing, CDN distribution across 200+ locations',
            icon: '⚡',
            metrics: ['&lt; 200ms Latency', 'Event-Driven', '200+ Edge Nodes']
        },
    ];

    return (
        <main className="pt-20">
            <section className="section-padding bg-gradient-to-br from-primary-50 to-secondary-50">
                <div className="container-custom text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                        Our Technology
                    </h1>
                    <p className="text-xl text-secondary-700 max-w-3xl mx-auto mb-4">
                        Built on cutting-edge security infrastructure and proven enterprise architecture
                    </p>
                    <p className="text-lg text-secondary-600 max-w-2xl mx-auto">
                        Processing 10M+ transactions daily with 99.99% uptime and &lt; 200ms latency
                    </p>
                </div>
            </section>

            {/* Technology Stack Details */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-12 text-center">Technology Stack</h2>
                    <div className="space-y-12">
                        {techStack.map((tech, idx) => (
                            <div key={idx} className="bg-white rounded-2xl shadow-xl overflow-hidden">
                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
                                    <div className="lg:col-span-2 p-8">
                                        <div className="flex items-start gap-4 mb-4">
                                            <div className="text-5xl">{tech.icon}</div>
                                            <div>
                                                <h3 className="text-2xl font-bold text-secondary-900 mb-2">{tech.title}</h3>
                                                <p className="text-lg text-secondary-700 mb-4">{tech.description}</p>
                                                <p className="text-secondary-600">{tech.details}</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-gradient-to-br from-primary-600 to-primary-700 p-8 flex flex-col justify-center">
                                        <h4 className="text-white font-bold mb-4 text-lg">Key Metrics</h4>
                                        <ul className="space-y-3">
                                            {tech.metrics.map((metric, i) => (
                                                <li key={i} className="flex items-center text-white">
                                                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                    </svg>
                                                    {metric}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Infrastructure Stats */}
            <section className="section-padding bg-secondary--50">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-4 text-center">Infrastructure at Scale</h2>
                    <p className="text-xl text-secondary-700 text-center mb-12">
                        Enterprise-grade infrastructure trusted by global leaders
                    </p>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
                        {[
                            { number: '99.99%', label: 'Uptime SLA', icon: '⏰' },
                            { number: '10M+', label: 'Daily Transactions', icon: '📊' },
                            { number: '&lt; 200ms', label: 'Average Latency', icon: '⚡' },
                            { number: '15+', label: 'Data Centers', icon: '🌐' },
                            { number: '10,000', label: 'TPS Capacity', icon: '🔥' },
                            { number: '256-bit', label: 'Encryption', icon: '🔒' },
                            { number: '24/7', label: 'Monitoring', icon: '👁️' },
                            { number: 'SOC 2', label: 'Type II Certified', icon: '✅' },
                        ].map((stat, idx) => (
                            <div key={idx} className="text-center bg-white rounded-xl p-6 shadow-lg">
                                <div className="text-4xl mb-3">{stat.icon}</div>
                                <div className="text-3xl font-bold text-primary-600 mb-2">{stat.number}</div>
                                <div  className="text-secondary-700 font-medium text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Security & Compliance */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <div className="bg-gradient-to-br from-secondary-900 to-secondary-800 text-white rounded-2xl p-12">
                        <h2 className="text-4xl font-bold mb-4 text-center">Security Certifications & Compliance</h2>
                        <p className="text-white/80 text-center mb-10 max-w-3xl mx-auto">
                            Our commitment to security is validated by industry-leading certifications and continuous compliance
                        </p>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
                            {[
                                { cert: 'ISO 27001', desc: 'Information Security Management' },
                                { cert: 'PCI DSS Level 1', desc: 'Payment Card Security' },
                                { cert: 'SOC 2 Type II', desc: 'Service Organization Controls' },
                                { cert: 'GDPR Compliant', desc: 'Data Protection Regulation' },
                                { cert: 'CCPA', desc: 'California Privacy Act' },
                                { cert: 'HIPAA Ready', desc: 'Healthcare Compliance' },
                                { cert: 'FedRAMP', desc: 'Federal Cloud Security' },
                                { cert: 'CSA STAR', desc: 'Cloud Security Alliance' },
                            ].map((item, idx) => (
                                <div key={idx} className="bg-white/10 backdrop-blur-sm rounded-lg p-6 text-center hover:bg-white/20 transition-colors">
                                    <div className="text-3xl font-bold mb-2">{item.cert}</div>
                                    <div className="text-sm text-white/70">{item.desc}</div>
                                </div>
                            ))}
                        </div>
                        <div className="text-center">
                            <Link href="/contact" className="inline-block bg-white text-secondary-900 px-8 py-3 rounded-lg font-semibold hover:bg-secondary-100 transition-colors">
                                Request Compliance Documentation
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Developer Resources */}
            <section className="section-padding bg-secondary-50">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-4 text-center">Developer Resources</h2>
                    <p className="text-xl text-secondary-700 text-center mb-12">
                        Everything you need to integrate and build on our platform
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                title: 'API Documentation',
                                description: 'Complete RESTful API reference with interactive examples and code samples',
                                features: ['OpenAPI 3.0 Spec', 'Interactive Console', 'Code Examples', 'Postman Collection'],
                                icon: '📚',
                                link: '/contact'
                            },
                            {
                                title: 'SDKs & Libraries',
                                description: 'Official SDKs for popular programming languages and frameworks',
                                features: ['JavaScript/Node.js', 'Python', 'Java', 'PHP', 'Ruby', '.NET', 'Go', 'Mobile (iOS/Android)'],
                                icon: '🛠️',
                                link: '/contact'
                            },
                            {
                                title: 'Developer Portal',
                                description: 'Sandbox environment, testing tools, and comprehensive guides',
                                features: ['Sandbox Environment', 'Test Credentials', 'Webhook Testing', 'API Key Management'],
                                icon: '💻',
                                link: '/contact'
                            },
                        ].map((resource, idx) => (
                            <div key={idx} className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
                                <div className="text-5xl mb-4">{resource.icon}</div>
                                <h3 className="text-2xl font-bold text-secondary-900 mb-3">{resource.title}</h3>
                                <p className="text-secondary-700 mb-6">{resource.description}</p>
                                <ul className="space-y-2 mb-6">
                                    {resource.features.map((feature, i) => (
                                        <li key={i} className="flex items-center text-secondary-600 text-sm">
                                            <svg className="w-4 h-4 text-primary-600 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                                <Link href={resource.link} className="text-primary-600 font-semibold hover:text-primary-700">
                                    Access Now →
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Architecture Highlights */}
            <section className="section-padding">
                <div className="container-custom max-w-6xl">
                    <h2 className="text-4xl font-bold text-secondary-900 mb-12 text-center">Architecture Highlights</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            {
                                title: 'Microservices Architecture',
                                description: 'Independently deployable services for maximum agility and scalability',
                                benefits: ['Independent scaling', 'Technology diversity', 'Fault isolation', 'Faster deployments']
                            },
                            {
                                title: 'Event-Driven Design',
                                description: 'Asynchronous communication patterns for real-time responsiveness',
                                benefits: ['Real-time processing', 'Loose coupling', 'Scalable messaging', 'Event replay']
                            },
                            {
                                title: 'Multi-Tenant SaaS',
                                description: 'Secure data isolation with shared infrastructure efficiency',
                                benefits: ['Data isolation', 'Cost efficiency', 'Centralized updates', 'Custom configurations']
                            },
                            {
                                title: 'Disaster Recovery',
                                description: 'Automated backup and failover with RPO &lt; 15 minutes',
                                benefits: ['Multi-region backup', 'Automated failover', 'Point-in-time recovery', '99.99% durability']
                            },
                        ].map((arch, idx) => (
                            <div key={idx} className="bg-gradient-to-br from-white to-secondary-50 rounded-xl p-8 shadow-lg border border-secondary-200">
                                <h3 className="text-2xl font-bold text-secondary-900 mb-3">{arch.title}</h3>
                                <p className="text-secondary-700 mb-6">{arch.description}</p>
                                <div className="grid grid-cols-2 gap-3">
                                    {arch.benefits.map((benefit, i) => (
                                        <div key={i} className="flex items-center text-sm text-secondary-600">
                                            <span className="text-primary-600 mr-2">✓</span>
                                            {benefit}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="section-padding bg-gradient-to-r from-primary-600 to-primary-800 text-white text-center">
                <div className="container-custom max-w-4xl">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6">Start Building Today</h2>
                    <p className="text-xl mb-8 text-white/90">
                        Access our developer sandbox and start integrating with our APIs in minutes
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link 
                            href="/signup" 
                            className="inline-block bg-white hover:bg-secondary-50 text-primary-700 px-8 py-4 rounded-lg transition-colors font-semibold text-lg shadow-lg"
                        >
                            Get API Keys
                        </Link>
                        <Link 
                            href="/contact" 
                            className="inline-block bg-primary-700 hover:bg-primary-800 text-white px-8 py-4 rounded-lg transition-colors font-semibold text-lg border-2 border-white"
                        >
                            View Documentation
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}
