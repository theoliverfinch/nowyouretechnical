import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { updateRegistration } from '@/lib/db';

const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY)
  : null;

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(request: NextRequest) {
  if (!stripe || !webhookSecret) {
    console.log('Stripe webhook not configured');
    return NextResponse.json({ received: true });
  }

  const body = await request.text();
  const signature = request.headers.get('stripe-signature');

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
  }

  // Handle the event
  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      const registrationId = session.metadata?.registrationId;

      if (registrationId) {
        await updateRegistration(registrationId, {
          status: 'completed',
          stripeSessionId: session.id,
          paymentIntentId: session.payment_intent as string,
        });

        console.log(`Registration ${registrationId} marked as completed`);

        // TODO: Send confirmation email via Resend
        // await sendConfirmationEmail({
        //   to: session.customer_email,
        //   name: session.metadata?.name,
        // });
      }
      break;
    }

    case 'checkout.session.expired': {
      const session = event.data.object as Stripe.Checkout.Session;
      const registrationId = session.metadata?.registrationId;

      if (registrationId) {
        await updateRegistration(registrationId, {
          status: 'cancelled',
        });
        console.log(`Registration ${registrationId} marked as cancelled (session expired)`);
      }
      break;
    }

    default:
      console.log(`Unhandled event type: ${event.type}`);
  }

  return NextResponse.json({ received: true });
}
