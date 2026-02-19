import Link from 'next/link';
import { Zap, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-neutral-900 border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-accent-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-neutral-950" />
              </div>
              <span className="text-xl font-bold text-neutral-50">Now You&apos;re Technical</span>
            </Link>
            <p className="text-neutral-400 text-sm max-w-md mb-4">
              Technical used to mean you could write code. Now it means you can identify problems and communicate clearly with AI.
            </p>
            <a
              href="mailto:hello@nowyouretechnical.com"
              className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 text-sm transition-colors"
            >
              <Mail className="w-4 h-4" />
              hello@nowyouretechnical.com
            </a>
          </div>

          <div>
            <h4 className="text-neutral-50 font-semibold mb-4">Explore</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/workshop" className="text-neutral-400 hover:text-neutral-50 text-sm transition-colors">
                  Workshop
                </Link>
              </li>
              <li>
                <a href="https://nowyouretechnical.substack.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-neutral-50 text-sm transition-colors">
                  Newsletter
                </a>
              </li>
              <li>
                <Link href="/about" className="text-neutral-400 hover:text-neutral-50 text-sm transition-colors">
                  About
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-neutral-50 font-semibold mb-4">Connect</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://nowyouretechnical.substack.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-neutral-50 text-sm transition-colors">
                  Substack
                </a>
              </li>
              <li>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-neutral-400 hover:text-neutral-50 text-sm transition-colors">
                  LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-neutral-800 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 text-sm">
            © {new Date().getFullYear()} Now You&apos;re Technical. All rights reserved.
          </p>
          <p className="text-neutral-600 text-xs">
            The tools change. The skill doesn&apos;t.
          </p>
        </div>
      </div>
    </footer>
  );
}
