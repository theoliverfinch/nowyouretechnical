'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-neutral-950/80 backdrop-blur-lg border-b border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center group-hover:bg-accent-400 transition-colors">
              <Zap className="w-5 h-5 text-neutral-950" />
            </div>
            <span className="text-xl font-bold text-neutral-50">Now You&apos;re Technical</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/workshop" className="text-neutral-400 hover:text-neutral-50 transition-colors text-sm font-medium">
              Workshop
            </Link>
            <a href="https://nowyouretechnical.substack.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-neutral-50 transition-colors text-sm font-medium">
              Newsletter
            </a>
            <Link href="/about" className="text-neutral-400 hover:text-neutral-50 transition-colors text-sm font-medium">
              About
            </Link>
            <Link
              href="/workshop"
              className="bg-accent-500 hover:bg-accent-400 text-neutral-950 px-4 py-2 rounded-lg font-semibold text-sm transition-all glow-amber"
            >
              Join the Workshop
            </Link>
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-neutral-400 hover:text-neutral-50"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-neutral-800 mobile-menu-enter">
            <div className="flex flex-col gap-4">
              <Link href="/workshop" onClick={() => setIsOpen(false)} className="text-neutral-400 hover:text-neutral-50 transition-colors text-sm font-medium py-2">
                Workshop
              </Link>
              <a href="https://nowyouretechnical.substack.com" target="_blank" rel="noopener noreferrer" onClick={() => setIsOpen(false)} className="text-neutral-400 hover:text-neutral-50 transition-colors text-sm font-medium py-2">
                Newsletter
              </a>
              <Link href="/about" onClick={() => setIsOpen(false)} className="text-neutral-400 hover:text-neutral-50 transition-colors text-sm font-medium py-2">
                About
              </Link>
              <Link href="/workshop" onClick={() => setIsOpen(false)} className="bg-accent-500 hover:bg-accent-400 text-neutral-950 px-4 py-3 rounded-lg font-semibold text-sm text-center transition-all">
                Join the Workshop
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
