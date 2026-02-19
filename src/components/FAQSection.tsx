'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const faqs = [
  {
    question: 'Do I need any technical background?',
    answer: 'No. This workshop is designed for non-technical people. If you can write a clear email, you have the core skill needed.',
  },
  {
    question: 'What kind of tools can I build?',
    answer: 'Calculators, generators, trackers, forms, comparison tools. Think personal productivity tools, small business tools, hobby organizers. Not social networks or enterprise software.',
  },
  {
    question: 'Will I really have something working by the end?',
    answer: 'Yes. Every participant leaves Build Day with a deployed tool at a real URL. That\'s the whole point—and it\'s backed by our money-back guarantee.',
  },
  {
    question: 'What if the tools you teach become outdated?',
    answer: 'Great question—that\'s why we teach the skill, not just the tool. We use multiple platforms in the workshop to prove the frameworks transfer. When better tools come out, you\'ll know how to use them immediately.',
  },
  {
    question: 'What if I get stuck after the workshop?',
    answer: 'You get 30 days of community access where you can ask questions and get help. Plus all the reference materials and recordings.',
  },
  {
    question: 'What do I need to bring?',
    answer: 'A laptop and charger. We provide everything else—WiFi, refreshments, and all the materials you need.',
  },
  {
    question: 'What if I can\'t attend one of the sessions?',
    answer: 'All sessions are recorded. The Pre-Session and Follow-Up can be done async if needed. Build Day is really important to attend live—that\'s where the magic happens.',
  },
  {
    question: 'Is there a refund policy?',
    answer: 'Yes. Attend all sessions, do the work, and if you don\'t have a working tool by the end, full refund. No questions asked. I\'m confident in the outcome.',
  },
];

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-20 sm:py-28">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-6">
            Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={faq.question}
              className="bg-neutral-900 border border-neutral-800 rounded-xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-neutral-800/50 transition-colors"
              >
                <span className="text-neutral-50 font-medium pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-neutral-400 flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              
              {openIndex === index && (
                <div className="px-5 pb-5">
                  <p className="text-neutral-400 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-neutral-400">
            Have another question?{' '}
            <a href="mailto:hello@armature.dev" className="text-accent-400 hover:underline">
              Email me
            </a>
            . I respond personally.
          </p>
        </div>
      </div>
    </section>
  );
}
