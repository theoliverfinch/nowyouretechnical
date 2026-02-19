import Link from 'next/link';
import { CheckCircle, Calendar, Mail, BookOpen, Users, Download, ArrowRight } from 'lucide-react';

export default function ThankYouPage() {
  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Success header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500/20 rounded-full mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-50 mb-4">
            You're In! 🎉
          </h1>
          <p className="text-lg text-neutral-400">
            Your spot in the Armature Beta Cohort is confirmed.
          </p>
        </div>

        {/* What to expect */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 mb-8">
          <h2 className="text-xl font-semibold text-neutral-50 mb-6">What Happens Next</h2>

          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent-500/20 rounded-xl flex items-center justify-center">
                <Mail className="w-5 h-5 text-accent-500" />
              </div>
              <div>
                <h3 className="font-medium text-neutral-50 mb-1">Check Your Email</h3>
                <p className="text-neutral-400 text-sm">
                  You'll receive a confirmation email with all the details within the next few minutes. 
                  Check your spam folder if you don't see it.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent-500/20 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-accent-500" />
              </div>
              <div>
                <h3 className="font-medium text-neutral-50 mb-1">Mark Your Calendar</h3>
                <p className="text-neutral-400 text-sm">
                  <strong>Pre-Session:</strong> March 8, 2026 (Virtual, 1 hour)<br />
                  <strong>Build Day:</strong> March 15, 2026, 9:00 AM - 1:00 PM (In-Person, Clearwater FL)<br />
                  <strong>Follow-Up:</strong> March 22, 2026 (Virtual, 1 hour)
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent-500/20 rounded-xl flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-accent-500" />
              </div>
              <div>
                <h3 className="font-medium text-neutral-50 mb-1">Pre-Work (Before Pre-Session)</h3>
                <p className="text-neutral-400 text-sm">
                  Start thinking about what you want to build. What tool would make your life easier? 
                  We'll refine your idea together during the Pre-Session.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 bg-accent-500/20 rounded-xl flex items-center justify-center">
                <Users className="w-5 h-5 text-accent-500" />
              </div>
              <div>
                <h3 className="font-medium text-neutral-50 mb-1">Community Access</h3>
                <p className="text-neutral-400 text-sm">
                  You'll receive an invite to our private community where you can connect with 
                  other builders and get support. Keep an eye on your email!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Calendar invite download */}
        <div className="bg-neutral-900 border border-neutral-800 rounded-2xl p-6 mb-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <Download className="w-6 h-6 text-accent-500" />
              <div>
                <h3 className="font-medium text-neutral-50">Add to Calendar</h3>
                <p className="text-neutral-500 text-sm">Download calendar invites for all sessions</p>
              </div>
            </div>
            <button className="w-full sm:w-auto bg-neutral-800 hover:bg-neutral-700 text-neutral-50 px-6 py-3 rounded-lg font-medium transition-colors">
              Download .ics
            </button>
          </div>
        </div>

        {/* Pre-work section */}
        <div className="bg-gradient-to-r from-accent-500/10 to-accent-600/10 border border-accent-500/20 rounded-2xl p-8 mb-8">
          <h2 className="text-xl font-semibold text-neutral-50 mb-4">📝 Pre-Work Instructions</h2>
          <p className="text-neutral-300 mb-4">
            Before the Pre-Session, spend 15 minutes thinking about:
          </p>
          <ul className="space-y-2 text-neutral-400">
            <li className="flex items-start gap-2">
              <span className="text-accent-500 font-bold">1.</span>
              <span>What repetitive task do you wish you could automate?</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-500 font-bold">2.</span>
              <span>What tool do you wish existed but doesn't?</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-accent-500 font-bold">3.</span>
              <span>What information do you constantly look up or calculate?</span>
            </li>
          </ul>
          <p className="text-neutral-400 mt-4 text-sm">
            Don't worry about whether it's "possible" — we'll figure that out together.
          </p>
        </div>

        {/* Contact */}
        <div className="text-center">
          <p className="text-neutral-400 mb-4">
            Questions? Reach out anytime:
          </p>
          <a
            href="mailto:hello@armature.dev"
            className="inline-flex items-center gap-2 text-accent-400 hover:text-accent-300 font-medium transition-colors"
          >
            hello@armature.dev
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* Back home */}
        <div className="text-center mt-12">
          <Link
            href="/"
            className="text-neutral-500 hover:text-neutral-300 text-sm transition-colors"
          >
            ← Back to homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
