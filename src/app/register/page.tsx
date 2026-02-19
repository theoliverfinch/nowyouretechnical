'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Calendar, MapPin, Clock, Shield, Check, Loader2 } from 'lucide-react';

export default function RegisterPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      // Create checkout session
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const { url, error } = await response.json();

      if (error) {
        alert(error);
        setIsLoading(false);
        return;
      }

      // Redirect to Stripe Checkout
      window.location.href = url;
    } catch (err) {
      console.error('Error:', err);
      alert('Something went wrong. Please try again.');
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Back link */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-neutral-400 hover:text-neutral-50 mb-8 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to home
        </Link>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left side - Form */}
          <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-4">
              Reserve Your Spot
            </h1>
            <p className="text-neutral-400 mb-8">
              Complete your registration below. You'll be redirected to our secure payment page.
            </p>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-neutral-300 mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                  placeholder="John Smith"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-neutral-300 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-neutral-300 mb-2">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  id="phone"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                  placeholder="(555) 123-4567"
                />
              </div>

              <div>
                <label htmlFor="company" className="block text-sm font-medium text-neutral-300 mb-2">
                  Company / Organization <span className="text-neutral-500">(optional)</span>
                </label>
                <input
                  type="text"
                  id="company"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-neutral-50 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                  placeholder="Acme Inc."
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full bg-accent-500 hover:bg-accent-400 disabled:bg-accent-600 disabled:cursor-not-allowed text-neutral-950 py-4 rounded-xl font-bold text-lg transition-all glow-amber flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Continue to Payment — $599
                  </>
                )}
              </button>

              <p className="text-neutral-500 text-sm text-center">
                By registering, you agree to our terms of service.
              </p>
            </form>
          </div>

          {/* Right side - Order summary */}
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-neutral-50 mb-6">Order Summary</h2>

              {/* Event details */}
              <div className="space-y-4 mb-6 pb-6 border-b border-neutral-800">
                <div className="flex items-center gap-3 text-neutral-300">
                  <Calendar className="w-5 h-5 text-accent-500" />
                  <div>
                    <p className="font-medium">March 15, 2026</p>
                    <p className="text-sm text-neutral-500">Build Day</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-neutral-300">
                  <MapPin className="w-5 h-5 text-accent-500" />
                  <div>
                    <p className="font-medium">Clearwater, FL</p>
                    <p className="text-sm text-neutral-500">In-person workshop</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 text-neutral-300">
                  <Clock className="w-5 h-5 text-accent-500" />
                  <div>
                    <p className="font-medium">6 Hours Total</p>
                    <p className="text-sm text-neutral-500">Pre-Session + Build Day + Follow-Up</p>
                  </div>
                </div>
              </div>

              {/* What's included */}
              <div className="mb-6 pb-6 border-b border-neutral-800">
                <h3 className="text-sm font-medium text-neutral-400 uppercase tracking-wider mb-4">
                  What's Included
                </h3>
                <ul className="space-y-2">
                  {[
                    'Live hands-on instruction',
                    'Build 2-3 working tools',
                    'Your deployed tool',
                    '30 days community access',
                    'All materials & recordings',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-neutral-300">
                      <Check className="w-4 h-4 text-accent-500" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-neutral-400">Workshop (Beta Rate)</span>
                  <span className="text-neutral-50 font-semibold">$599</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-neutral-500">Regular price</span>
                  <span className="text-neutral-500 line-through">$750</span>
                </div>
              </div>

              <div className="flex justify-between items-center text-lg font-bold py-4 border-t border-neutral-800">
                <span className="text-neutral-50">Total</span>
                <span className="text-accent-400">$599</span>
              </div>

              {/* Guarantee */}
              <div className="flex items-start gap-3 mt-6 p-4 bg-neutral-800/50 rounded-xl">
                <Shield className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-neutral-300 text-sm font-medium">Money-Back Guarantee</p>
                  <p className="text-neutral-500 text-xs mt-1">
                    Don't build a working tool? Full refund. No questions asked.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
