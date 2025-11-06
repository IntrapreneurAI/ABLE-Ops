import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Download, ArrowRight, Mail } from "lucide-react";
import { Link } from "wouter";

export default function EbookThankYou() {
  // The ebook PDF URL from the Notion page
  const ebookUrl = "https://open-seeder-af6.notion.site/The-AI-CEO-AI-EDGE-Ebook-2025-pdf-18e0e8848c1580b6a6faf7e5c4e7f2c3";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/able-leadership-logo.png" alt="ABLE Leadership" className="h-12 w-auto" />
              <span className="text-2xl font-bold text-white">AbleOps</span>
            </div>
            <Badge className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 border-cyan-500/20">
              Powered by The AI CEO
            </Badge>
          </div>
        </div>
      </header>

      {/* Success Section */}
      <section className="py-20">
        <div className="container max-w-4xl">
          <div className="text-center mb-12">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-green-500/20 to-cyan-500/20 flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="h-12 w-12 text-green-400" />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Success! 🎉
            </h1>
            <p className="text-2xl text-slate-300">
              Your AI EDGE E-book is Ready
            </p>
          </div>

          {/* Download Card */}
          <Card className="bg-slate-900/50 backdrop-blur-sm border-slate-700 mb-12">
            <CardHeader>
              <CardTitle className="text-2xl text-white flex items-center gap-3">
                <Download className="h-8 w-8 text-cyan-400" />
                Download Your E-book
              </CardTitle>
              <CardDescription className="text-slate-300 text-lg">
                Click the button below to access your free copy of The AI EDGE
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                size="lg"
                className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-semibold text-lg py-6"
                asChild
              >
                <a href={ebookUrl} target="_blank" rel="noopener noreferrer">
                  <Download className="mr-2 h-6 w-6" />
                  Download The AI EDGE E-book (PDF)
                </a>
              </Button>
            </CardContent>
          </Card>

          {/* What's Next Section */}
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-white mb-4">What's Next?</h2>
              <p className="text-xl text-slate-300">
                Here's how to get the most value from your e-book
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="bg-slate-800/30 border-slate-700">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center mb-4">
                    <span className="text-2xl">📖</span>
                  </div>
                  <CardTitle className="text-white">Step 1: Read</CardTitle>
                  <CardDescription className="text-slate-300">
                    Start with Chapter 7: The 5-Minute AI Playbook for immediate action steps
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-slate-800/30 border-slate-700">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <CardTitle className="text-white">Step 2: Implement</CardTitle>
                  <CardDescription className="text-slate-300">
                    Identify 3 repeatable tasks and prototype automation using the tools recommended
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="bg-slate-800/30 border-slate-700">
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-purple-500/20 flex items-center justify-center mb-4">
                    <span className="text-2xl">🚀</span>
                  </div>
                  <CardTitle className="text-white">Step 3: Scale</CardTitle>
                  <CardDescription className="text-slate-300">
                    Book a consultation to discuss custom AI strategy for your organization
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>

          {/* Email Confirmation */}
          <Card className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 mt-12">
            <CardHeader>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <Mail className="h-6 w-6 text-cyan-400" />
                </div>
                <div>
                  <CardTitle className="text-white mb-2">Check Your Email</CardTitle>
                  <CardDescription className="text-slate-300">
                    We've also sent you an email with the download link and additional resources. 
                    If you don't see it, check your spam folder.
                  </CardDescription>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* CTA Section */}
          <div className="mt-16 text-center space-y-6">
            <h3 className="text-3xl font-bold text-white">Ready to Take the Next Step?</h3>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Work directly with RJ Grimshaw to implement AI strategy in your organization
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950" asChild>
                <a href="https://calendly.com/rjgrimshaw/30-minute-call" target="_blank" rel="noopener noreferrer">
                  Book Free Consultation
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Link href="/">
                <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                  Explore ABLE Framework
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 bg-slate-950/50">
        <div className="container text-center text-slate-400 text-sm">
          <p>© 2025 AbleOps. Powered by The AI CEO</p>
        </div>
      </footer>
    </div>
  );
}
