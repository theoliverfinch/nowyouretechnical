export function ProblemSection() {
  return (
    <section className="py-20 sm:py-28 section-gradient">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <h2 className="text-2xl sm:text-3xl font-bold text-neutral-50 mb-8 text-center">
          Sound familiar?
        </h2>
        
        <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-8 sm:p-12">
          <div className="prose prose-lg prose-invert max-w-none">
            <p className="text-neutral-300 text-lg leading-relaxed mb-6">
              You have ideas for tools that would make your life easier.
            </p>
            
            <p className="text-neutral-400 leading-relaxed mb-6">
              A quote calculator for your business. A meal planner that knows your family's restrictions. 
              A tracker for your collection. Something—anything—that works <em>exactly</em> the way you need it to.
            </p>
            
            <p className="text-neutral-400 leading-relaxed mb-6">
              But you can't code. And developers cost $15,000+. And no-code platforms are somehow still complicated.
            </p>
            
            <p className="text-neutral-400 leading-relaxed mb-8">
              So you adapt. You use spreadsheets. You settle for software that's close enough. 
              You tell yourself you'll figure it out someday.
            </p>
            
            <p className="text-xl sm:text-2xl font-semibold text-accent-400 text-center">
              What if someday was March 15th?
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
