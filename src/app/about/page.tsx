import Link from 'next/link';
import { ArrowRight, Check, X, Lightbulb, Target, Zap } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Hero */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl font-bold text-neutral-50 mb-6">
            Why Now You&apos;re Technical Exists
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            Technical used to mean you could write code. That definition is dead.
          </p>
        </div>

        {/* Philosophy */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-neutral-50 mb-6">The New Definition of Technical</h2>
          <div className="prose prose-invert max-w-none">
            <p className="text-neutral-300 text-lg leading-relaxed mb-6">
              For decades, &quot;technical&quot; meant you could write code. It was a binary—you either had the skill or you didn&apos;t. That created a wall between the people who had ideas and the people who could build them.
            </p>
            <p className="text-neutral-400 leading-relaxed mb-6">
              AI knocked that wall down. Today, being technical means you can identify a problem clearly, break it into buildable pieces, and communicate with AI to create a solution. That&apos;s it.
            </p>
            <p className="text-neutral-400 leading-relaxed">
              Now You&apos;re Technical exists to teach that skill—through a weekly newsletter and hands-on workshops. No hype. No guru energy. Just practical education for people who want to build things.
            </p>
          </div>
        </section>

        {/* The Problem */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-neutral-50 mb-6">The Problem We Saw</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-4">
                <X className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">Tool-Specific Courses</h3>
              <p className="text-neutral-400 text-sm">
                &quot;Learn Bolt.new&quot; or &quot;Master ChatGPT&quot; — obsolete the moment a better tool launches.
              </p>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-4">
                <X className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">Coding Bootcamps</h3>
              <p className="text-neutral-400 text-sm">
                $15,000+ and 12 weeks to learn something AI can now do for you. Overkill for most people.
              </p>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
              <div className="w-12 h-12 bg-red-500/10 rounded-xl flex items-center justify-center mb-4">
                <X className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">YouTube Tutorials</h3>
              <p className="text-neutral-400 text-sm">
                Endless hours watching, 5% completion rates, and no one to help when you&apos;re stuck.
              </p>
            </div>
          </div>
        </section>

        {/* Our Approach */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-neutral-50 mb-6">Our Approach</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-neutral-900 border border-accent-500/30 rounded-2xl p-6">
              <div className="w-12 h-12 bg-accent-500/10 rounded-xl flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-accent-500" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">Teach the Skill</h3>
              <p className="text-neutral-400 text-sm">
                Problem decomposition, AI communication, product ownership. Skills that transfer to any platform.
              </p>
            </div>
            <div className="bg-neutral-900 border border-accent-500/30 rounded-2xl p-6">
              <div className="w-12 h-12 bg-accent-500/10 rounded-xl flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-accent-500" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">Build Something Real</h3>
              <p className="text-neutral-400 text-sm">
                Not exercises. Not demos. Your actual tool, solving your actual problem, deployed on the actual internet.
              </p>
            </div>
            <div className="bg-neutral-900 border border-accent-500/30 rounded-2xl p-6">
              <div className="w-12 h-12 bg-accent-500/10 rounded-xl flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-accent-500" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">Prove It Transfers</h3>
              <p className="text-neutral-400 text-sm">
                We use multiple AI platforms during the workshop to show you the frameworks work everywhere.
              </p>
            </div>
          </div>
        </section>

        {/* About Rusty */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-neutral-50 mb-6">About Rusty</h2>
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8">
            <div className="flex flex-col md:flex-row gap-8">
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-gradient-to-br from-accent-500/30 to-accent-600/30 rounded-2xl flex items-center justify-center border border-accent-500/20">
                  <span className="text-4xl">👨‍💻</span>
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-bold text-neutral-50 mb-4">Rusty Walters</h3>
                <div className="prose prose-invert max-w-none">
                  <p className="text-neutral-300 mb-4">
                    Rusty leads Data, Innovation &amp; Intelligence at TE Connectivity, where he builds the bridge between AI capability and practical application for non-technical people every day.
                  </p>
                  <p className="text-neutral-400 mb-4">
                    He&apos;s spent years obsessively building things with AI—dozens of tools from business calculators to tracking systems to productivity apps—and teaching others to do the same.
                  </p>
                  <p className="text-neutral-400 mb-4">
                    He created Now You&apos;re Technical because he kept watching smart people assume they needed developers or coding bootcamps to build the tools they needed. They don&apos;t.
                  </p>
                  <p className="text-neutral-300 font-medium">
                    The newsletter is the thinking. The workshop is the doing. Both exist to make you dangerous with AI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Who This Is For */}
        <section className="mb-20">
          <h2 className="text-2xl font-bold text-neutral-50 mb-6">Who This Is (and Isn&apos;t) For</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-green-500 mb-4">Perfect For</h3>
              <ul className="space-y-3">
                {[
                  'Non-technical people with ideas',
                  'Small business owners who need custom tools',
                  'Professionals who want to add a new capability',
                  'Anyone tired of software that doesn\'t quite fit',
                  'People who learn by doing, not watching',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-red-500 mb-4">Not For</h3>
              <ul className="space-y-3">
                {[
                  'Experienced developers (you already have this skill)',
                  'People looking to build the next startup',
                  'Anyone wanting theoretical AI knowledge',
                  'Those expecting passive video content',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                    <span className="text-neutral-400">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-accent-500/10 to-accent-600/10 border border-accent-500/20 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-neutral-50 mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-neutral-400 mb-8 max-w-xl mx-auto">
              Read the newsletter for weekly thinking on AI and building. Join the workshop to put it into practice.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://nowyouretechnical.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-400 text-neutral-950 px-8 py-4 rounded-xl font-bold text-lg transition-all glow-amber"
              >
                Read the Newsletter
                <ArrowRight className="w-5 h-5" />
              </a>
              <Link
                href="/workshop"
                className="inline-flex items-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all"
              >
                Join the Workshop
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
