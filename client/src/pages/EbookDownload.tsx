import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Download, ArrowRight, Loader2 } from "lucide-react";
import { trpc } from "@/lib/trpc";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function EbookDownload() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [, setLocation] = useLocation();

  const captureLead = trpc.ebook.captureLead.useMutation({
    onSuccess: () => {
      toast.success("Success! Check your email for the download link.");
      setLocation("/ebook-thank-you");
    },
    onError: (error) => {
      toast.error(error.message || "Something went wrong. Please try again.");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      toast.error("Please fill in all fields");
      return;
    }
    captureLead.mutate({ name, email });
  };

  const benefits = [
    "How to think like an AI-first executive",
    "Real-world business use cases for AI",
    "The actual tools used by top leaders",
    "5-minute AI playbook for immediate implementation",
    "Avoid the shiny-object trap",
    "Use cases from work with Fortune 500 leaders",
  ];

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

      {/* Hero Section */}
      <section className="py-20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                Free E-book Download
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                The AI EDGE:{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Unlocking Competitive Advantage Through AI
                </span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                By RJ Grimshaw, Founder of The AI CEO
              </p>
              <p className="text-lg text-slate-400 italic">
                "AI isn't coming. It's already here. The winners are those who lead with it."
              </p>

              <div className="space-y-3">
                <h3 className="text-xl font-semibold text-white">What You'll Learn:</h3>
                <ul className="space-y-2">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-3 text-slate-300">
                      <CheckCircle2 className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-xl p-6">
                <h4 className="text-white font-semibold mb-2">Who This Is For:</h4>
                <div className="grid grid-cols-2 gap-3 text-sm text-slate-300">
                  <div>• Founders & Entrepreneurs</div>
                  <div>• Executives & Leadership Teams</div>
                  <div>• Advisors & Coaches</div>
                  <div>• Professionals seeking leverage</div>
                </div>
              </div>
            </div>

            {/* Form Card */}
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl rounded-full"></div>
              <Card className="relative bg-slate-900/50 backdrop-blur-sm border-slate-700">
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mx-auto mb-4">
                    <Download className="h-8 w-8 text-cyan-400" />
                  </div>
                  <CardTitle className="text-2xl text-white text-center">
                    Get Your Free Copy
                  </CardTitle>
                  <CardDescription className="text-slate-300 text-center">
                    Enter your details below to receive instant access to The AI EDGE e-book
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label htmlFor="name" className="text-sm font-medium text-slate-300 mb-2 block">
                        Full Name
                      </label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                        required
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="text-sm font-medium text-slate-300 mb-2 block">
                        Email Address
                      </label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500"
                        required
                      />
                    </div>
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-semibold"
                      disabled={captureLead.isPending}
                    >
                      {captureLead.isPending ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Processing...
                        </>
                      ) : (
                        <>
                          Download Free E-book
                          <ArrowRight className="ml-2 h-5 w-5" />
                        </>
                      )}
                    </Button>
                    <p className="text-xs text-slate-400 text-center">
                      By downloading, you agree to receive occasional emails from The AI CEO. 
                      Unsubscribe anytime.
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* E-book Preview Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-white mb-4">Inside The AI EDGE</h2>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              A comprehensive guide to AI leadership and implementation
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="bg-slate-800/30 border-slate-700">
              <CardHeader>
                <div className="text-3xl mb-2">📊</div>
                <CardTitle className="text-white">Chapter 1-2</CardTitle>
                <CardDescription className="text-slate-300">
                  Why AI EDGE Matters & Becoming an AI-First Executive
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-slate-800/30 border-slate-700">
              <CardHeader>
                <div className="text-3xl mb-2">🎯</div>
                <CardTitle className="text-white">Chapter 3-4</CardTitle>
                <CardDescription className="text-slate-300">
                  AI Across Business Functions & Tools I Personally Use
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-slate-800/30 border-slate-700">
              <CardHeader>
                <div className="text-3xl mb-2">⚠️</div>
                <CardTitle className="text-white">Chapter 5-6</CardTitle>
                <CardDescription className="text-slate-300">
                  Avoid the Shiny-Object Trap & Real Use Cases
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-slate-800/30 border-slate-700">
              <CardHeader>
                <div className="text-3xl mb-2">🚀</div>
                <CardTitle className="text-white">Chapter 7-8</CardTitle>
                <CardDescription className="text-slate-300">
                  5-Minute AI Playbook & Final Thoughts + Bonus Resources
                </CardDescription>
              </CardHeader>
            </Card>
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
