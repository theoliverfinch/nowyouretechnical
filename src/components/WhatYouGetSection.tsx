import { Globe, Zap, BookOpen, Users, Video, Award } from 'lucide-react';

const items = [
  {
    icon: Globe,
    title: 'A working tool deployed on the internet',
    description: 'Not a demo. Not a mockup. A real URL you can share and use.',
  },
  {
    icon: Zap,
    title: 'The skill to build with any AI tool',
    description: 'Same frameworks work with Claude, Bolt, Lovable, whatever\'s next.',
  },
  {
    icon: BookOpen,
    title: 'A proven framework you\'ll use for years',
    description: 'The Napkin Spec. The Build Loop. Skills that don\'t expire.',
  },
  {
    icon: Users,
    title: '30 days of community support',
    description: 'Get help when you\'re stuck. Share what you\'re building.',
  },
  {
    icon: Video,
    title: 'All materials and recordings',
    description: 'Reference guides, prompt templates, session recordings.',
  },
  {
    icon: Award,
    title: 'Confidence that you can do this',
    description: 'You\'ve done it once. You can do it again—with any tool.',
  },
];

export function WhatYouGetSection() {
  return (
    <section className="py-20 sm:py-28 bg-neutral-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-6">
            What You Get
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.title}
              className="flex gap-4 p-6 bg-neutral-900 border border-neutral-800 rounded-2xl card-hover"
            >
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-accent-500/10 rounded-lg flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-accent-500" />
                </div>
              </div>
              <div>
                <h3 className="text-base font-semibold text-neutral-50 mb-1">{item.title}</h3>
                <p className="text-neutral-400 text-sm">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
