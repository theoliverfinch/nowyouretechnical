import { Target, MessageCircle, ClipboardCheck, Repeat, Shuffle } from 'lucide-react';

const skills = [
  {
    icon: Target,
    title: 'Problem Decomposition',
    description: 'Turn friction and frustration into clear, buildable specs. Every AI tool requires clear input—this skill is universal.',
  },
  {
    icon: MessageCircle,
    title: 'AI Communication',
    description: 'Write prompts that get results, every time. Learn to iterate through conversation with any AI system.',
  },
  {
    icon: ClipboardCheck,
    title: 'Product Ownership',
    description: 'Know what to build, scope ruthlessly, and recognize "done." Human judgment AI can\'t replace.',
  },
  {
    icon: Repeat,
    title: 'Iterative Mindset',
    description: 'Ship ugly, improve later, don\'t restart. The universal principle of building anything.',
  },
  {
    icon: Shuffle,
    title: 'Tool-Agnostic Judgment',
    description: 'Know what\'s buildable, what\'s hard, and when to use what—regardless of which platform you\'re on.',
  },
];

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-28 bg-neutral-900/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-6">
            What You're Actually Learning
          </h2>
          <p className="text-lg text-neutral-400 max-w-3xl mx-auto">
            We use specific tools in the workshop—Claude, Bolt.new—but that's not what you're paying for. 
            You're learning the skill of working with AI builders. <span className="text-neutral-200 font-medium">Period.</span>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.title}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 card-hover"
            >
              <div className="w-12 h-12 bg-accent-500/10 rounded-xl flex items-center justify-center mb-4">
                <skill.icon className="w-6 h-6 text-accent-500" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-50 mb-2">{skill.title}</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">{skill.description}</p>
            </div>
          ))}
          
          {/* Bonus card */}
          <div className="sm:col-span-2 lg:col-span-3 bg-gradient-to-r from-accent-500/10 to-accent-600/10 border border-accent-500/20 rounded-2xl p-6 text-center">
            <p className="text-lg text-neutral-300">
              <span className="font-semibold text-accent-400">The tools change constantly.</span>
              {' '}What you're learning doesn't. Think of it like driving: car models change, but you don't re-learn driving for each new car.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
