import { Sparkles, MessageSquare, Eye, RefreshCw } from 'lucide-react';

export function TransformSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-6">
            What changed: you don't need to code anymore.
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            AI can write code now. Real, working, deployable code.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-accent-500/10 rounded-xl flex items-center justify-center">
              <MessageSquare className="w-6 h-6 text-accent-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">Describe what you want</h3>
              <p className="text-neutral-400">
                Use plain English. No jargon. Just explain what you're trying to build like you would to a friend.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-accent-500/10 rounded-xl flex items-center justify-center">
              <Sparkles className="w-6 h-6 text-accent-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">The AI builds it</h3>
              <p className="text-neutral-400">
                Watch your tool come to life in seconds. Working interface, real functionality, ready to use.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-accent-500/10 rounded-xl flex items-center justify-center">
              <Eye className="w-6 h-6 text-accent-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">See it working</h3>
              <p className="text-neutral-400">
                Instantly preview what you've built. Click around. Try it out. See if it does what you need.
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex-shrink-0 w-12 h-12 bg-accent-500/10 rounded-xl flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-accent-500" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">Ask for changes</h3>
              <p className="text-neutral-400">
                "Make the button bigger." "Add a dark mode." "Save results to a file." It makes them.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-xl text-neutral-300 max-w-2xl mx-auto">
            This isn't about becoming a programmer. It's about learning to <span className="text-accent-400 font-semibold">direct an AI</span> that programs for you.
          </p>
          <p className="text-lg text-neutral-400 mt-4">
            If you can write a clear email, you can build software.
          </p>
        </div>
      </div>
    </section>
  );
}
