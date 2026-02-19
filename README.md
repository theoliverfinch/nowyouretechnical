# Armature Workshop Website

> Build software with AI. No code required.

Marketing website for the Armature workshop — teaching non-technical people to build software with AI.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Payments:** Stripe Checkout
- **Icons:** Lucide React
- **Database:** JSON file (simple, no external dependencies)

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in your values:

```bash
# Stripe Configuration
STRIPE_SECRET_KEY=sk_test_...
STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Site URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

### Mock Mode

If `STRIPE_SECRET_KEY` is not set, the checkout will redirect to the thank-you page with mock data. This is useful for development and testing without Stripe.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing page with all marketing sections |
| `/about` | Philosophy, instructor bio, who it's for |
| `/register` | Registration form + Stripe Checkout |
| `/thank-you` | Post-purchase confirmation |

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── about/page.tsx        # About page
│   ├── register/page.tsx     # Registration page
│   ├── thank-you/page.tsx    # Confirmation page
│   └── api/
│       ├── checkout/route.ts # Stripe checkout session
│       └── webhook/route.ts  # Stripe webhook handler
├── components/               # React components
│   ├── HeroSection.tsx
│   ├── ProblemSection.tsx
│   ├── TransformSection.tsx
│   ├── SkillsSection.tsx
│   ├── HowItWorksSection.tsx
│   ├── WhatYouGetSection.tsx
│   ├── WhoIsItForSection.tsx
│   ├── InstructorSection.tsx
│   ├── TestimonialsSection.tsx
│   ├── PricingSection.tsx
│   ├── FAQSection.tsx
│   ├── FinalCTASection.tsx
│   ├── CountdownTimer.tsx
│   ├── Navigation.tsx
│   └── Footer.tsx
└── lib/
    └── db.ts                 # JSON database for registrations
```

## Stripe Setup

1. Create a Stripe account at [stripe.com](https://stripe.com)
2. Get your API keys from the Dashboard
3. Set up a webhook endpoint pointing to `/api/webhook`
4. Configure the webhook to listen for:
   - `checkout.session.completed`
   - `checkout.session.expired`

## Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables
4. Deploy

### Other Platforms

The site is a standard Next.js app and can be deployed anywhere that supports Node.js.

## Customization

### Colors

The accent color (amber/orange) is defined in `tailwind.config.ts`. Update the `accent` color scale to change the theme.

### Content

All copy is in the component files. Update the sections in `src/components/` to modify content.

### Pricing

Update the price in:
- `src/components/PricingSection.tsx`
- `src/components/HeroSection.tsx`
- `src/components/FinalCTASection.tsx`
- `src/app/register/page.tsx`
- `src/app/api/checkout/route.ts` (the actual Stripe amount)

## License

Private — All rights reserved.
