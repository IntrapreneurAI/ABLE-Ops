import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Calendar, FileText, Lightbulb, ArrowRight, Mail } from "lucide-react";
import { Link } from "wouter";

export default function ThankYou() {
  const nextSteps = [
    {
      icon: Mail,
      title: "Check Your Email",
      description: "You'll receive a confirmation email with calendar invite and meeting details within the next few minutes."
    },
    {
      icon: Calendar,
      title: "Add to Your Calendar",
      description: "Click the calendar link in your email to add the consultation to your preferred calendar app."
    },
    {
      icon: FileText,
      title: "Prepare Your Questions",
      description: "Think about your biggest AI challenges and opportunities. We'll address them during our call."
    },
    {
      icon: Lightbulb,
      title: "Review the Framework",
      description: "Familiarize yourself with the ABLE Leadership framework to get the most out of our conversation."
    }
  ];

  const preparation = [
    "Current AI initiatives or tools you're using (if any)",
    "Key operational challenges you're facing",
    "Your goals for AI transformation",
    "Budget and timeline considerations",
    "Team size and organizational structure"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 sticky top-0 bg-slate-950/95 backdrop-blur-sm z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/able-leadership-logo.png" alt="ABLE Leadership" className="h-12 w-auto" />
              <span className="text-2xl font-bold text-white">AbleOps</span>
            </div>
            <Badge className="hidden lg:flex bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 border-cyan-500/20">
              Powered by The AI CEO
            </Badge>
          </div>
        </div>
      </header>

      <main className="py-20">
        <div className="container max-w-4xl">
          {/* Success Message */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 border-2 border-green-500/30 mb-6">
              <CheckCircle2 className="h-10 w-10 text-green-400" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              You're All Set! 🎉
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-8">
              Thank you for booking your free AI leadership consultation with RJ Grimshaw. We're excited to help you transform AI uncertainty into strategic advantage.
            </p>
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 text-lg px-6 py-2">
              Consultation Confirmed
            </Badge>
          </div>

          {/* What Happens Next */}
          <Card className="bg-slate-800/30 border-slate-700 mb-12">
            <CardHeader>
              <CardTitle className="text-white text-2xl">What Happens Next</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                {nextSteps.map((step, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                        <step.icon className="h-6 w-6 text-cyan-400" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-white font-semibold mb-2">{step.title}</h3>
                      <p className="text-slate-400 text-sm">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Preparation Checklist */}
          <Card className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/20 mb-12">
            <CardHeader>
              <CardTitle className="text-white text-2xl">How to Prepare for Your Call</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 mb-6">
                To make the most of our 30-minute consultation, consider having the following information ready:
              </p>
              <ul className="space-y-3">
                {preparation.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 p-4 bg-slate-800/50 rounded-lg border border-slate-700">
                <p className="text-slate-300 text-sm">
                  <strong className="text-cyan-400">Pro Tip:</strong> Don't worry if you don't have all this information. We'll work with whatever you have and help you identify what's most important for your situation.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* What to Expect */}
          <Card className="bg-slate-800/30 border-slate-700 mb-12">
            <CardHeader>
              <CardTitle className="text-white text-2xl">What to Expect During the Call</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-semibold">
                  1
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Discovery (10 min)</h4>
                  <p className="text-sm">We'll discuss your current situation, challenges, and AI transformation goals.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-semibold">
                  2
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Assessment (10 min)</h4>
                  <p className="text-sm">We'll evaluate your AI readiness and identify quick wins and strategic opportunities.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 font-semibold">
                  3
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-1">Recommendations (10 min)</h4>
                  <p className="text-sm">We'll outline a high-level roadmap and discuss how Fractional AI Officer services can help.</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Resources */}
          <Card className="bg-slate-800/30 border-slate-700 mb-12">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Resources to Review</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-300 mb-6">
                Get a head start by exploring these resources before our call:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <Link href="/#framework">
                  <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/30 transition-colors cursor-pointer">
                    <CardContent className="pt-6">
                      <h4 className="text-white font-semibold mb-2">ABLE Framework</h4>
                      <p className="text-slate-400 text-sm">Learn about our proven 4-phase approach to AI transformation.</p>
                    </CardContent>
                  </Card>
                </Link>
                <Link href="/case-study">
                  <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/30 transition-colors cursor-pointer">
                    <CardContent className="pt-6">
                      <h4 className="text-white font-semibold mb-2">Success Story</h4>
                      <p className="text-slate-400 text-sm">See how we helped TechFlow achieve 47% revenue growth.</p>
                    </CardContent>
                  </Card>
                </Link>
                <Link href="/#services">
                  <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/30 transition-colors cursor-pointer">
                    <CardContent className="pt-6">
                      <h4 className="text-white font-semibold mb-2">Service Tiers</h4>
                      <p className="text-slate-400 text-sm">Explore our Fractional AI Officer service offerings.</p>
                    </CardContent>
                  </Card>
                </Link>
                <Link href="/#leadership">
                  <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/30 transition-colors cursor-pointer">
                    <CardContent className="pt-6">
                      <h4 className="text-white font-semibold mb-2">Leadership Quiz</h4>
                      <p className="text-slate-400 text-sm">Assess your AI leadership readiness in 5 minutes.</p>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Questions Before Our Call?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Feel free to reach out if you have any questions or need to reschedule.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/">
                <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
                  <ArrowRight className="mr-2 h-5 w-5" />
                  Back to Home
                </Button>
              </Link>
              <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800" asChild>
                <a href="https://www.theaiceo.ai" target="_blank" rel="noopener noreferrer">
                  Visit The AI CEO
                </a>
              </Button>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 mt-20">
        <div className="container">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-6">
            <div className="flex items-center gap-4">
              <img src="/veteran-owned-badge.jpg" alt="Veteran Owned Business" className="h-16 w-16 rounded-full" />
              <div className="text-left">
                <p className="text-white font-semibold">Veteran Owned Business</p>
                <p className="text-slate-400 text-sm">Proudly serving America</p>
              </div>
            </div>
            <div className="flex gap-6 text-sm">
              <Link href="/privacy-policy" className="text-slate-400 hover:text-cyan-400 transition-colors">Privacy Policy</Link>
              <Link href="/terms-of-service" className="text-slate-400 hover:text-cyan-400 transition-colors">Terms of Service</Link>
            </div>
          </div>
          <div className="text-center text-slate-400">
            <p>© 2024 AbleOps. Powered by <a href="https://www.theaiceo.ai" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300">The AI CEO</a></p>
          </div>
        </div>
      </footer>
    </div>
  );
}
