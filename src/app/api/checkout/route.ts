import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { saveRegistration } from '@/lib/db';

// Initialize Stripe (will fail gracefully if no key)
const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, phone, company } = body;

    // Validate required fields
    if (!name || !email || !phone) {
      return NextResponse.json(
        { error: 'Please fill in all required fields' },
        { status: 400 }
      );
    }

    // Save registration to database
    const registration = await saveRegistration({
      name,
      email,
      phone,
      company: company || null,
      status: 'pending',
      createdAt: new Date().toISOString(),
    });

    // If Stripe is not configured, return mock success
    if (!stripe) {
      console.log('Stripe not configured, returning mock checkout URL');
      return NextResponse.json({
        url: `/thank-you?session_id=mock_${registration.id}&name=${encodeURIComponent(name)}&email=${encodeURIComponent(email)}`,
      });
    }

    // Create Stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'usd',
            product_data: {
              name: 'Armature Workshop — Beta Cohort',
              description: 'March 15, 2026 • Clearwater, FL • 6 hours of hands-on instruction',
              images: ['https://armature.dev/og-image.png'], // Update with actual image
            },
            unit_amount: 59900, // $599 in cents
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${request.headers.get('origin')}/thank-you?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${request.headers.get('origin')}/register`,
      customer_email: email,
      metadata: {
        registrationId: registration.id,
        name,
        phone,
        company: company || '',
      },
      payment_intent_data: {
        metadata: {
          registrationId: registration.id,
          name,
          email,
          phone,
        },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Failed to create checkout session' },
      { status: 500 }
    );
  }
}
