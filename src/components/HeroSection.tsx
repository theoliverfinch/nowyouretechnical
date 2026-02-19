'use client';

import Link from 'next/link';
import { ArrowRight, MapPin, Calendar, Users } from 'lucide-react';
import { CountdownTimer } from './CountdownTimer';

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-accent-500/5 via-transparent to-transparent" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-500/10 rounded-full blur-3xl opacity-30" />
      
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500"></span>
          </span>
          <span className="text-accent-400 text-sm font-medium">Beta Cohort — Only 10 Seats</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-50 mb-6 leading-tight">
          Now You&apos;re Technical:
          <br />
          <span className="text-gradient">Build Day</span>
        </h1>

        <p className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto mb-8">
          A hands-on workshop where you&apos;ll build a working tool and deploy it live on the internet. 
          In one day. The skill that works with any AI platform—now and in the future.
        </p>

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

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          <Link
            href="/register"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-400 text-neutral-950 px-8 py-4 rounded-xl font-bold text-lg transition-all glow-amber"
          >
            Join the Beta Cohort — $599
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            href="#how-it-works"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all"
          >
            Learn More
          </Link>
        </div>

        <CountdownTimer targetDate="2026-03-15T09:00:00" />

        <p className="text-neutral-500 text-sm mt-8">
          100% money-back guarantee if you don&apos;t build a working tool
        </p>
      </div>
    </section>
  );
}
