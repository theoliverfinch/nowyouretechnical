import Link from 'next/link';
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react';

export function FinalCTASection() {
  return (
    <section className="py-20 sm:py-28 bg-gradient-to-b from-transparent via-accent-500/5 to-transparent">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-neutral-50 mb-6">
          Ready to build?
        </h2>
        
        <p className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto mb-4">
          You have an idea for something that should exist.
        </p>
        
        <p className="text-lg sm:text-xl text-neutral-300 mb-8">
          In one day, it can.
        </p>

        <p className="text-neutral-400 mb-10">
          And you'll have a skill that works with any AI tool—now and for years to come.
        </p>

        {/* Event details */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-10">
          <div className="flex items-center gap-2 text-neutral-300">
            <Calendar className="w-5 h-5 text-accent-500" />
            <span>March 15, 2026</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-300">
            <MapPin className="w-5 h-5 text-accent-500" />
            <span>Clearwater, FL</span>
          </div>
          <div className="flex items-center gap-2 text-neutral-300">
            <Users className="w-5 h-5 text-accent-500" />
            <span>10 spots only</span>
          </div>
        </div>

        {/* CTA */}
        <Link
          href="/register"
          className="group inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-400 text-neutral-950 px-10 py-5 rounded-xl font-bold text-xl transition-all glow-amber"
        >
          Join the Beta Cohort — $599
          <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
        </Link>

        <p className="text-neutral-500 text-sm mt-8">
          Questions?{' '}
          <a href="mailto:hello@nowyouretechnical.com" className="text-accent-400 hover:underline">
            Email hello@nowyouretechnical.com
          </a>
          . I respond personally.
        </p>
      </div>
    </section>
  );
}
