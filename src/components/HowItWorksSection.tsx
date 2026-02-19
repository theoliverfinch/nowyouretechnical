import { Video, Users, CheckCircle } from 'lucide-react';

const sessions = [
  {
    icon: Video,
    badge: 'Pre-Session',
    title: '1 hour, virtual',
    description: 'Get your tools set up. Learn the mindset. Figure out exactly what you\'re going to build.',
    items: [
      'Account setup and tool access',
      'Core concepts and frameworks',
      'Refine your project idea',
    ],
  },
  {
    icon: Users,
    badge: 'Build Day',
    title: '4 hours, in-person',
    description: 'First, we build simple tools together—using multiple platforms to prove the skill transfers. Then you build YOUR project—with me there to help when you get stuck.',
    items: [
      'Hands-on guided builds',
      'Build across multiple platforms',
      'Personal project with live support',
      'Deploy to the internet',
    ],
    featured: true,
  },
  {
    icon: CheckCircle,
    badge: 'Follow-Up',
    title: '1 hour, virtual',
    description: 'Show off what you built. Troubleshoot anything that\'s not working. Plan what you\'ll build next.',
    items: [
      'Demo your creation',
      'Troubleshooting session',
      'Next steps planning',
    ],
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-6">
            What Happens in the Workshop
          </h2>
          <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
            This is not a lecture. It's not a tutorial you watch. 
            It's you, <span className="text-neutral-200 font-medium">building something real.</span>
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {sessions.map((session) => (
            <div
              key={session.badge}
              className={`relative rounded-2xl p-6 sm:p-8 ${
                session.featured
                  ? 'bg-gradient-to-b from-accent-500/20 to-neutral-900 border-2 border-accent-500/50'
                  : 'bg-neutral-900 border border-neutral-800'
              }`}
            >
              {session.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent-500 text-neutral-950 text-xs font-bold px-3 py-1 rounded-full">
                  THE MAIN EVENT
                </div>
              )}
              
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                session.featured ? 'bg-accent-500' : 'bg-neutral-800'
              }`}>
                <session.icon className={`w-6 h-6 ${session.featured ? 'text-neutral-950' : 'text-accent-500'}`} />
              </div>
              
              <div className="mb-2">
                <span className={`text-xs font-bold uppercase tracking-wider ${
                  session.featured ? 'text-accent-400' : 'text-neutral-500'
                }`}>
                  {session.badge}
                </span>
              </div>
              
              <h3 className="text-lg font-semibold text-neutral-50 mb-3">{session.title}</h3>
              <p className="text-neutral-400 text-sm mb-6">{session.description}</p>
              
              <ul className="space-y-2">
                {session.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <CheckCircle className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                      session.featured ? 'text-accent-500' : 'text-neutral-600'
                    }`} />
                    <span className="text-neutral-300">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-xl font-semibold text-accent-400">
            By the end of Build Day, your tool is live on the internet.
          </p>
        </div>
      </div>
    </section>
  );
}
