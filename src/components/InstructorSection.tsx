export function InstructorSection() {
  return (
    <section className="py-20 sm:py-28 bg-neutral-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-6">
            Who's Teaching This
          </h2>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 sm:p-12">
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
              {/* Photo placeholder */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-gradient-to-br from-accent-500/30 to-accent-600/30 rounded-2xl flex items-center justify-center border border-accent-500/20">
                  <span className="text-4xl">👋</span>
                </div>
              </div>

              <div className="text-center sm:text-left">
                <h3 className="text-2xl font-bold text-neutral-50 mb-4">
                  Hey, I'm Rusty.
                </h3>
                
                <div className="prose prose-invert max-w-none">
                  <p className="text-neutral-300 mb-4">
                    I've spent the last couple years figuring out how non-technical people can build real tools with AI. 
                    I've built dozens of tools myself—from business calculators to personal productivity apps to custom trackers.
                  </p>
                  
                  <p className="text-neutral-400 mb-4">
                    I created Now You&apos;re Technical because I kept meeting smart people who had great ideas but thought they needed 
                    to learn to code or hire expensive developers.
                  </p>
                  
                  <p className="text-neutral-300 font-medium">
                    They don't. And neither do you.
                  </p>
                  
                  <p className="text-neutral-400 mt-4">
                    My job is to show you the shortest path from idea to working tool—and give you a skill that works 
                    with any AI builder.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
