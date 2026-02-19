import { Check, X } from 'lucide-react';

const forYou = [
  'You\'ve wanted to build a tool but don\'t know how to code',
  'You\'re tired of software that doesn\'t quite fit your needs',
  'You\'re curious what AI can actually do (beyond chatbots)',
  'You learn best by doing, not watching',
  'You have a specific problem you want to solve',
  'You don\'t want to learn something that\'s obsolete in 6 months',
];

const notForYou = [
  'You\'re already a developer (you don\'t need this)',
  'You want to build the next Instagram (scope is personal tools)',
  'You just want to learn about AI (this is practical, not theoretical)',
];

export function WhoIsItForSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-6">
            Is This For You?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* For You */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-neutral-50 mb-6">
              This is for you if...
            </h3>
            <ul className="space-y-4">
              {forYou.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center mt-0.5">
                    <Check className="w-4 h-4 text-green-500" />
                  </div>
                  <span className="text-neutral-300">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Not For You */}
          <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8">
            <h3 className="text-xl font-semibold text-neutral-50 mb-6">
              This is NOT for you if...
            </h3>
            <ul className="space-y-4">
              {notForYou.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center mt-0.5">
                    <X className="w-4 h-4 text-red-500" />
                  </div>
                  <span className="text-neutral-400">{item}</span>
                </li>
              ))}
            </ul>
            
            <div className="mt-8 pt-6 border-t border-neutral-800">
              <p className="text-neutral-500 text-sm">
                Still unsure? <a href="mailto:hello@armature.dev" className="text-accent-400 hover:underline">Email me</a> and I'll give you an honest answer.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
