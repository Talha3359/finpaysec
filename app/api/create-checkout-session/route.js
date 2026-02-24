import { NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createPayment } from '@/lib/db';
import { getSession } from '@/lib/auth';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const dynamic = 'force-dynamic';

export async function POST(request) {
    try {
        const { priceId, planName, planPrice } = await request.json();
        const session = getSession();
        const userEmail = session?.email || null;

        // Create checkout session
        const checkoutSession = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `FinPaySec ${planName} Plan`,
                            description: `Monthly subscription to ${planName} plan`,
                        },
                        unit_amount: planPrice * 100, // Amount in cents
                        recurring: {
                            interval: 'month',
                        },
                    },
                    quantity: 1,
                },
            ],
            mode: 'subscription',
            success_url: `${request.headers.get('origin')}/pricing/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${request.headers.get('origin')}/pricing?canceled=true`,
            metadata: {
                planName: planName,
                planPrice: planPrice,
                userEmail: userEmail || 'guest',
            },
        });

        // Save payment record to database
        createPayment(userEmail, planName, planPrice, checkoutSession.id);

        return NextResponse.json({ sessionId: checkoutSession.id, url: checkoutSession.url });
    } catch (error) {
        console.error('Stripe checkout error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create checkout session' },
            { status: 500 }
        );
    }
}
