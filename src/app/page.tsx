import Link from 'next/link';
import { ArrowRight, Newspaper, Wrench } from 'lucide-react';

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-accent-500/5 via-transparent to-transparent" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent-500/10 rounded-full blur-3xl opacity-30" />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-20 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-neutral-50 mb-6 leading-tight">
            Now You&apos;re{' '}
            <span className="text-gradient">Technical.</span>
          </h1>

          <p className="text-lg sm:text-xl text-neutral-400 max-w-2xl mx-auto mb-10">
            Technical used to mean you could write code. Now it means you can identify problems and communicate clearly with AI.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="https://nowyouretechnical.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-accent-500 hover:bg-accent-400 text-neutral-950 px-8 py-4 rounded-xl font-bold text-lg transition-all glow-amber"
            >
              Read the Newsletter
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <Link
              href="/workshop"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-neutral-800 hover:bg-neutral-700 text-neutral-50 px-8 py-4 rounded-xl font-semibold text-lg transition-all"
            >
              Join the Workshop
            </Link>
          </div>
        </div>
      </section>

      {/* What is NYT */}
      <section className="py-20 sm:py-28 section-gradient">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-6">
            What is Now You&apos;re Technical?
          </h2>
          <div className="max-w-2xl mx-auto">
            <p className="text-lg text-neutral-300 mb-4">
              A newsletter and workshop series for people who aren&apos;t developers but refuse to be left behind.
            </p>
            <p className="text-neutral-400">
              We teach the real skill of the AI era: identifying problems clearly and communicating them to AI so it builds what you actually need. No code. No fluff. No guru energy.
            </p>
          </div>
        </div>
      </section>

      {/* Latest from the Newsletter */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-4">
              Latest from the Newsletter
            </h2>
            <p className="text-neutral-400">Practical AI thinking, delivered weekly.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: 'Why "Learn to Code" Is Dead Advice', desc: 'The skill that matters now isn\'t writing code — it\'s knowing what to build and how to ask for it.' },
              { title: 'The Prompt Is Not the Skill', desc: 'Everyone\'s teaching prompts. Almost nobody is teaching the thinking that makes prompts work.' },
              { title: 'You Don\'t Need a Developer', desc: 'That tool you\'ve been putting off? You can build it this weekend. Here\'s how to start.' },
            ].map((post) => (
              <a
                key={post.title}
                href="https://nowyouretechnical.substack.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 card-hover block"
              >
                <div className="w-10 h-10 bg-accent-500/10 rounded-xl flex items-center justify-center mb-4">
                  <Newspaper className="w-5 h-5 text-accent-500" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-50 mb-2">{post.title}</h3>
                <p className="text-neutral-400 text-sm">{post.desc}</p>
              </a>
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href="https://nowyouretechnical.substack.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-medium transition-colors"
            >
              Read all posts on Substack
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Workshop Teaser */}
      <section className="py-20 sm:py-28 bg-neutral-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-gradient-to-r from-accent-500/10 to-accent-600/10 border border-accent-500/20 rounded-2xl p-8 sm:p-12 text-center">
            <div className="w-14 h-14 bg-accent-500/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Wrench className="w-7 h-7 text-accent-500" />
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-4">
              Now You&apos;re Technical: Build Day
            </h2>
            <p className="text-lg text-neutral-300 mb-4 max-w-2xl mx-auto">
              A hands-on workshop where you build a working tool and deploy it live on the internet. In one day.
            </p>
            <p className="text-neutral-400 mb-8 max-w-xl mx-auto">
              No coding experience needed. You&apos;ll leave with a deployed tool and the durable skill of working with AI builders.
            </p>
            <Link
              href="/workshop"
              className="group inline-flex items-center gap-2 bg-accent-500 hover:bg-accent-400 text-neutral-950 px-8 py-4 rounded-xl font-bold text-lg transition-all glow-amber"
            >
              Learn More
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </section>

      {/* About Rusty Teaser */}
      <section className="py-20 sm:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="w-32 h-32 bg-gradient-to-br from-accent-500/30 to-accent-600/30 rounded-2xl flex items-center justify-center border border-accent-500/20">
                <span className="text-4xl">👋</span>
              </div>
            </div>
            <div className="text-center md:text-left">
              <h2 className="text-2xl font-bold text-neutral-50 mb-4">Meet Rusty</h2>
              <p className="text-neutral-300 mb-4">
                Rusty Walters leads Data, Innovation &amp; Intelligence at TE Connectivity. He&apos;s spent years bridging the gap between AI capability and practical application for non-technical people.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-medium transition-colors"
              >
                More about Rusty
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
