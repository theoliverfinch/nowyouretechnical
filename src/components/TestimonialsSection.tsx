import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "I built a client intake form in 2 hours that would have cost me $3,000 from a developer. And now I can modify it myself whenever I need to.",
    name: "Sarah M.",
    role: "Small Business Owner",
    avatar: "SM",
  },
  {
    quote: "I was skeptical that someone without a technical background could build real software. By lunch, I had a working meal planner deployed live.",
    name: "Michael R.",
    role: "Marketing Professional",
    avatar: "MR",
  },
  {
    quote: "The best part isn't the tool I built—it's that I've built three more since the workshop. The skill really does transfer.",
    name: "Jennifer L.",
    role: "Nonprofit Director",
    avatar: "JL",
  },
];

export function TestimonialsSection() {
  return (
    <section className="py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-6">
            What Builders Are Saying
          </h2>
          <p className="text-neutral-500 text-sm">
            * Testimonials from beta testers and early participants
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-accent-500/20" />
              
              <p className="text-neutral-300 mb-6 relative z-10">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-accent-500/20 rounded-full flex items-center justify-center">
                  <span className="text-accent-400 text-sm font-medium">{testimonial.avatar}</span>
                </div>
                <div>
                  <p className="text-neutral-50 font-medium text-sm">{testimonial.name}</p>
                  <p className="text-neutral-500 text-xs">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
