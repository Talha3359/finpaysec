'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { loadStripe } from '@stripe/stripe-js';

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

function PricingContent() {
    const [loading, setLoading] = useState(null); // Track which plan is loading
    const [showCanceledMessage, setShowCanceledMessage] = useState(false);
    const searchParams = useSearchParams();

    useEffect(() => {
        if (searchParams.get('canceled') === 'true') {
            setShowCanceledMessage(true);
            setTimeout(() => setShowCanceledMessage(false), 5000);
        }
    }, [searchParams]);

    const handleCheckout = async (planName, planPrice) => {
        setLoading(planName);

        try {
            const response = await fetch('/api/create-checkout-session', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    planName,
                    planPrice,
                }),
            });

            const { url, error } = await response.json();

            if (error) {
                console.error('Error:', error);
                alert('Failed to create checkout session. Please try again.');
                setLoading(null);
                return;
            }

            // Redirect to Stripe Checkout
            if (url) {
                window.location.href = url;
            }
        } catch (error) {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
            setLoading(null);
        }
    };

    const plans = [
        {
            name: 'Starter',
            price: '$499',
            period: '/month',
            description: 'Perfect for small businesses getting started with payment security',
            features: [
                'Basic payment security',
                'Standard encryption (AES-256)',
                'Up to 10,000 transactions/month',
                'Email support',
                'Basic fraud detection',
                'API access',
                'Monthly security reports',
            ],
            cta: 'Get Started',
            ctaLink: '/signup',
            popular: false,
        },
        {
            name: 'Business',
            price: '$1,499',
            period: '/month',
            description: 'Advanced security for growing enterprises',
            features: [
                'Advanced fraud detection & prevention',
                'Secure payment APIs',
                'Up to 100,000 transactions/month',
                'Priority support (24/7)',
                'Compliance dashboards',
                'Multi-factor authentication',
                'Real-time threat monitoring',
                'Custom integration support',
                'Advanced analytics',
            ],
            cta: 'Get Started',
            ctaLink: '/signup',
            popular: true,
        },
        {
            name: 'Enterprise',
            price: 'Custom',
            period: '',
            description: 'Complete security suite for large organizations',
            features: [
                'Full security suite',
                'Identity & authentication modules',
                'Unlimited transactions',
                'Dedicated account manager',
                'Custom integrations',
                'White-label solutions',
                'On-premise deployment options',
                'Advanced compliance tools',
                'SLA guarantees',
                'Custom training & onboarding',
            ],
            cta: 'Request Demo',
            ctaLink: '/contact',
            popular: false,
        },
    ];

    return (
        <main className="pt-20">
            {/* Hero Section */}
            <section className="section-padding bg-gradient-to-br from-secondary-50 to-primary-50">
                <div className="container-custom text-center">
                    <h1 className="text-5xl md:text-6xl font-bold text-secondary-900 mb-6">
                        Simple, Transparent Pricing
                    </h1>
                    <p className="text-xl text-secondary-700 max-w-3xl mx-auto">
                        Choose the perfect plan for your business. All plans include enterprise-grade security and compliance features.
                    </p>
                </div>
            </section>

            {/* Canceled Checkout Message */}
            {showCanceledMessage && (
                <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-in fade-in slide-in-from-top duration-300">
                    <div className="bg-amber-50 border-l-4 border-amber-500 rounded-lg shadow-lg p-4 max-w-md">
                        <div className="flex items-start">
                            <svg className="w-6 h-6 text-amber-500 mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                            <div>
                                <p className="font-semibold text-amber-800">Checkout Canceled</p>
                                <p className="text-sm text-amber-700 mt-1">No worries! You can select a plan whenever you&apos;re ready.</p>
                            </div>
                            <button
                                onClick={() => setShowCanceledMessage(false)}
                                className="ml-4 text-amber-500 hover:text-amber-700"
                            >
                                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Pricing Cards */}
            <section className="section-padding">
                <div className="container-custom">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {plans.map((plan, index) => (
                            <div
                                key={index}
                                className={`relative bg-white rounded-2xl shadow-lg border-2 transition-all duration-300 hover:shadow-2xl hover:-translate-y-2 ${plan.popular ? 'border-primary-600 scale-105' : 'border-secondary-200'
                                    }`}
                            >
                                {plan.popular && (
                                    <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                                        <span className="inline-block px-4 py-1 bg-primary-600 text-white text-sm font-semibold rounded-full">
                                            Most Popular
                                        </span>
                                    </div>
                                )}

                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-secondary-900 mb-2">{plan.name}</h3>
                                    <p className="text-secondary-700 text-sm mb-6">{plan.description}</p>

                                    <div className="mb-6">
                                        <span className="text-5xl font-bold text-secondary-900">{plan.price}</span>
                                        {plan.period && <span className="text-secondary-700 ml-2">{plan.period}</span>}
                                    </div>

                                    {plan.name === 'Enterprise' ? (
                                        <Link
                                            href={plan.ctaLink}
                                            className="block w-full text-center py-3 rounded-lg font-semibold transition-all duration-200 mb-8 bg-secondary-100 text-secondary-900 hover:bg-secondary-200"
                                        >
                                            {plan.cta}
                                        </Link>
                                    ) : (
                                        <button
                                            onClick={() => handleCheckout(plan.name, parseInt(plan.price.replace('$', '').replace(',', '')))}
                                            disabled={loading === plan.name}
                                            className={`block w-full text-center py-3 rounded-lg font-semibold transition-all duration-200 mb-8 disabled:opacity-70 disabled:cursor-not-allowed ${plan.popular
                                                    ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-md hover:shadow-lg'
                                                    : 'bg-secondary-100 text-secondary-900 hover:bg-secondary-200'
                                                }`}
                                        >
                                            {loading === plan.name ? (
                                                <span className="flex items-center justify-center">
                                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                                    </svg>
                                                    Processing...
                                                </span>
                                            ) : (
                                                plan.cta
                                            )}
                                        </button>
                                    )}

                                    <div className="space-y-4">
                                        <p className="text-sm font-semibold text-secondary-900 mb-3">What&apos;s included:</p>
                                        {plan.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-start">
                                                <svg className="w-5 h-5 text-primary-600 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                                </svg>
                                                <span className="text-secondary-700 text-sm">{feature}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="section-padding bg-secondary-50">
                <div className="container-custom max-w-4xl">
                    <h2 className="text-4xl font-bold text-secondary-900 text-center mb-12">
                        Frequently Asked Questions
                    </h2>
                    <div className="space-y-6">
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                                Can I upgrade or downgrade my plan?
                            </h3>
                            <p className="text-secondary-700">
                                Yes, you can change your plan at any time. Changes will be reflected in your next billing cycle.
                            </p>
                        </div>
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                                What payment methods do you accept?
                            </h3>
                            <p className="text-secondary-700">
                                We accept all major credit cards, wire transfers, and ACH payments for enterprise customers.
                            </p>
                        </div>
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                                Is there a free trial available?
                            </h3>
                            <p className="text-secondary-700">
                                Yes, we offer a 14-day free trial for all plans. No credit card required to get started.
                            </p>
                        </div>
                        <div className="bg-white rounded-lg p-6 shadow-sm">
                            <h3 className="text-lg font-semibold text-secondary-900 mb-2">
                                What kind of support do you provide?
                            </h3>
                            <p className="text-secondary-700">
                                All plans include email support. Business and Enterprise plans include 24/7 priority support with dedicated account managers for Enterprise customers.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section-padding bg-gradient-primary text-white">
                <div className="container-custom text-center">
                    <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
                    <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
                        Join thousands of businesses securing their payments with FinPaySec
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link href="/signup" className="btn-secondary">
                            Start Free Trial
                        </Link>
                        <Link href="/contact" className="inline-flex items-center justify-center px-6 py-3 rounded-lg font-semibold text-white border-2 border-white hover:bg-white hover:text-primary-600 transition-all duration-200">
                            Contact Sales
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default function PricingPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        }>
            <PricingContent />
        </Suspense>
    );
}
