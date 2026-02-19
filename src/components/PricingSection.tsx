import Link from 'next/link';
import { Check, Shield, Calendar, MapPin, Clock } from 'lucide-react';

const included = [
  '6 hours of live, hands-on instruction',
  'Durable skills that work with any AI builder',
  'Build 2-3 working tools (using multiple platforms)',
  'Your own deployed tool live on the internet',
  'Complete prompt library and templates',
  '30 days community access',
  'All materials and session recordings',
  'Conditional money-back guarantee',
];

const valueStack = [
  { item: '6 hours of live instruction', value: '$1,500' },
  { item: 'Build 2-3 working tools', value: '$2,000' },
  { item: 'Your deployed tool', value: '$500' },
  { item: 'Prompt library & templates', value: '$200' },
  { item: '30 days community access', value: '$300' },
  { item: 'Session recordings', value: '$200' },
];

export function PricingSection() {
  const totalValue = 4700;
  const price = 599;
  const regularPrice = 750;
  const seatsRemaining = 7;

  return (
    <section id="pricing" className="py-20 sm:py-28 bg-neutral-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-6">
            Investment
          </h2>
        </div>

        <div className="max-w-lg mx-auto">
          {/* Main pricing card */}
          <div className="border-gradient p-8 sm:p-10">
            {/* Badge */}
            <div className="text-center mb-6">
              <span className="inline-block bg-accent-500 text-neutral-950 text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full">
                Beta Cohort Rate
              </span>
            </div>

            {/* Price */}
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-3 mb-2">
                <span className="text-neutral-500 line-through text-2xl">${regularPrice}</span>
                <span className="text-5xl sm:text-6xl font-bold text-neutral-50">${price}</span>
              </div>
              <p className="text-neutral-400 text-sm">
                20% off — Beta pricing for early adopters
              </p>
            </div>

            {/* Urgency */}
            <div className="bg-accent-500/10 border border-accent-500/20 rounded-xl p-4 mb-6 text-center">
              <p className="text-accent-400 font-medium">
                Only <span className="font-bold">{seatsRemaining} of 10</span> seats remaining
              </p>
            </div>

            {/* Event details */}
            <div className="grid grid-cols-2 gap-4 mb-6 text-sm">
              <div className="flex items-center gap-2 text-neutral-400">
                <Calendar className="w-4 h-4 text-accent-500" />
                <span>March 15, 2026</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-400">
                <MapPin className="w-4 h-4 text-accent-500" />
                <span>Clearwater, FL</span>
              </div>
              <div className="flex items-center gap-2 text-neutral-400 col-span-2">
                <Clock className="w-4 h-4 text-accent-500" />
                <span>6 hours total (Pre + Build Day + Follow-up)</span>
              </div>
            </div>

            {/* What's included */}
            <ul className="space-y-3 mb-8">
              {included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                  <span className="text-neutral-300 text-sm">{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA */}
            <Link
              href="/register"
              className="block w-full bg-accent-500 hover:bg-accent-400 text-neutral-950 text-center py-4 rounded-xl font-bold text-lg transition-all glow-amber"
            >
              Reserve Your Spot — ${price}
            </Link>

            {/* Guarantee */}
            <div className="mt-6 flex items-start gap-3 p-4 bg-neutral-800/50 rounded-xl">
              <Shield className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-neutral-300 text-sm font-medium">100% Money-Back Guarantee</p>
                <p className="text-neutral-500 text-xs mt-1">
                  Attend all sessions, complete the exercises, and if you don't have a working, 
                  deployed tool by the end—full refund. No questions asked.
                </p>
              </div>
            </div>
          </div>

          {/* Value comparison */}
          <div className="mt-8 bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
            <h4 className="text-neutral-50 font-semibold mb-4 text-center">Total Value</h4>
            <div className="space-y-2 mb-4">
              {valueStack.map((item) => (
                <div key={item.item} className="flex justify-between text-sm">
                  <span className="text-neutral-400">{item.item}</span>
                  <span className="text-neutral-500">{item.value}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-neutral-800 pt-4 flex justify-between">
              <span className="text-neutral-300 font-medium">Total Value</span>
              <span className="text-neutral-300 font-bold">${totalValue.toLocaleString()}</span>
            </div>
            <div className="flex justify-between mt-2">
              <span className="text-accent-400 font-medium">Your Investment</span>
              <span className="text-accent-400 font-bold">${price}</span>
            </div>
          </div>

          {/* Alternative comparison */}
          <div className="mt-8 text-center">
            <p className="text-neutral-500 text-sm mb-4">Compare to alternatives:</p>
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-neutral-400 text-xs">Hire a Developer</p>
                <p className="text-neutral-300 font-semibold">$10,000+</p>
              </div>
              <div>
                <p className="text-neutral-400 text-xs">Coding Bootcamp</p>
                <p className="text-neutral-300 font-semibold">$15,000+</p>
              </div>
              <div className="bg-accent-500/10 rounded-lg p-2 -mt-2">
                <p className="text-accent-400 text-xs">NYT Workshop</p>
                <p className="text-accent-400 font-bold">${price}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
