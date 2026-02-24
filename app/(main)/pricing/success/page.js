'use client';

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

function SuccessContent() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get('session_id');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (sessionId) {
            setLoading(false);
        }
    }, [sessionId]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-green-50 to-primary-50 flex items-center justify-center px-4 py-12">
            <div className="max-w-2xl w-full">
                <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
                    {loading ? (
                        <div className="flex flex-col items-center">
                            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-primary-600 mb-4"></div>
                            <p className="text-secondary-600">Processing your payment...</p>
                        </div>
                    ) : (
                        <>
                            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>

                            <h1 className="text-3xl md:text-4xl font-bold text-secondary-900 mb-4">
                                Payment Successful! 🎉
                            </h1>

                            <p className="text-lg text-secondary-700 mb-2">
                                Thank you for subscribing to FinPaySec
                            </p>

                            <p className="text-secondary-600 mb-8">
                                Your payment has been processed successfully. You will receive a confirmation email shortly with your subscription details.
                            </p>

                            {sessionId && (
                                <div className="bg-secondary-50 rounded-lg p-4 mb-8">
                                    <p className="text-xs text-secondary-500 mb-1">Session ID:</p>
                                    <p className="text-sm text-secondary-700 font-mono break-all">{sessionId}</p>
                                </div>
                            )}

                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <Link href="/dashboard" className="btn-primary">
                                    Go to Dashboard
                                </Link>
                                <Link href="/pricing" className="btn-outline">
                                    Back to Pricing
                                </Link>
                            </div>

                            <div className="mt-8 pt-8 border-t border-secondary-200">
                                <h3 className="font-semibold text-secondary-900 mb-4">What&apos;s Next?</h3>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                                    <div className="flex items-start">
                                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                                            <span className="text-primary-600 font-bold text-sm">1</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-secondary-900 text-sm">Check Your Email</p>
                                            <p className="text-xs text-secondary-600 mt-1">Confirmation and receipt sent</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                                            <span className="text-primary-600 font-bold text-sm">2</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-secondary-900 text-sm">Access Dashboard</p>
                                            <p className="text-xs text-secondary-600 mt-1">Start using all features</p>
                                        </div>
                                    </div>
                                    <div className="flex items-start">
                                        <div className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                                            <span className="text-primary-600 font-bold text-sm">3</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-secondary-900 text-sm">Get Support</p>
                                            <p className="text-xs text-secondary-600 mt-1">24/7 help available</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function SuccessPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
            </div>
        }>
            <SuccessContent />
        </Suspense>
    );
}
