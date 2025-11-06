import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, ChevronDown, Search } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");

  const faqs: FAQItem[] = [
    {
      category: "About Fractional AI Officer Services",
      question: "What is a Fractional AI Officer?",
      answer: "A Fractional AI Officer is an experienced AI executive who provides strategic leadership and hands-on guidance on a part-time or project basis. Instead of hiring a full-time Chief AI Officer (which can cost $300K+ annually), you get access to executive-level AI expertise at a fraction of the cost. This model is ideal for organizations that need strategic AI leadership but don't require or can't afford a full-time executive."
    },
    {
      category: "About Fractional AI Officer Services",
      question: "How is this different from hiring an AI consultant?",
      answer: "While consultants typically provide recommendations and leave, a Fractional AI Officer acts as an integrated member of your leadership team. We don't just advise—we execute. This includes weekly strategy sessions, hands-on implementation support, staff training, vendor negotiations, and ongoing optimization. We're accountable for results, not just deliverables. Think of it as having a part-time C-suite executive rather than a project-based consultant."
    },
    {
      category: "About Fractional AI Officer Services",
      question: "Who is RJ Grimshaw?",
      answer: "RJ Grimshaw is the founder of The AI CEO and creator of the ABLE Leadership framework. As a veteran and experienced technology executive, RJ has helped dozens of organizations successfully navigate AI transformation. With deep expertise in AI strategy, implementation, and change management, RJ brings both technical knowledge and business acumen to every engagement."
    },
    {
      category: "ABLE Framework",
      question: "What is the ABLE Leadership framework?",
      answer: "ABLE is a proven four-phase framework for AI transformation: Analyze (assess current state and opportunities), Build (create strategic roadmap and architecture), Leverage (implement tools and train teams), and Execute (scale and optimize). This systematic approach ensures organizations don't just adopt AI tools, but transform their operations and culture to achieve sustainable competitive advantage."
    },
    {
      category: "ABLE Framework",
      question: "How long does the ABLE process take?",
      answer: "The timeline varies based on your organization's size, complexity, and goals. Typically, a complete ABLE cycle takes 6-12 months. However, you'll see quick wins within the first 30-60 days. The Analyze phase usually takes 4-6 weeks, Build takes 6-8 weeks, Leverage takes 8-12 weeks, and Execute is ongoing. We work in 90-day sprints to ensure continuous progress and measurable results."
    },
    {
      category: "ABLE Framework",
      question: "Can we start with just one phase?",
      answer: "While the ABLE framework is designed as an integrated system, we can tailor the approach to your needs. If you've already done assessment work, we might start with Build. If you have a strategy but need implementation help, we can focus on Leverage and Execute. During your free consultation, we'll assess where you are and recommend the best starting point."
    },
    {
      category: "Pricing & Contracts",
      question: "What are the service tiers and pricing?",
      answer: "We offer three tiers: (1) AI Advisor ($2K/month) - monthly strategy calls, async support, and curated resources; (2) AI Leadership Partner ($3K/month) - weekly strategy sessions, staff training materials, and priority support; (3) AI Fractional Officer ($7K+/month) - embedded leadership, custom implementation, and full executive partnership. All tiers include the ABLE framework methodology and access to our AI intelligence platform."
    },
    {
      category: "Pricing & Contracts",
      question: "Is there a minimum commitment?",
      answer: "We recommend a minimum 3-month engagement to see meaningful results, but we offer month-to-month contracts with 30-day notice. For the AI Fractional Officer tier, we typically recommend a 6-12 month engagement to complete a full ABLE cycle. However, we're flexible and will work with you to structure an engagement that makes sense for your organization and budget."
    },
    {
      category: "Pricing & Contracts",
      question: "What's included in the monthly fee?",
      answer: "All tiers include: ABLE framework methodology, strategic guidance, AI intelligence updates, email/Slack support, and access to our resource library. Higher tiers add: live training sessions, custom implementation plans, vendor negotiations, team workshops, executive presentations, and hands-on technical guidance. There are no hidden fees—what you see is what you pay."
    },
    {
      category: "Pricing & Contracts",
      question: "Do you offer custom packages for larger organizations?",
      answer: "Yes! For organizations with 500+ employees or complex multi-department needs, we create custom engagements. This might include multiple team members, on-site visits, board presentations, or specialized training programs. Contact us to discuss your specific requirements and we'll design a package that fits."
    },
    {
      category: "Implementation & Timeline",
      question: "How quickly can we get started?",
      answer: "Once you select a service tier and complete onboarding, we can typically start within 1-2 weeks. Your first session will focus on understanding your current state, defining success metrics, and creating a 90-day action plan. You'll leave that first meeting with clear next steps and immediate actions you can take."
    },
    {
      category: "Implementation & Timeline",
      question: "How much time will my team need to commit?",
      answer: "It depends on the tier and phase. Generally, expect: (1) Executive sponsor: 2-4 hours/week for strategy sessions and decision-making; (2) Project lead: 5-10 hours/week for coordination and implementation; (3) Department stakeholders: 1-2 hours/week for input and feedback; (4) End users: Training time varies (typically 2-8 hours total). We design everything to fit within normal work schedules—no nights and weekends required."
    },
    {
      category: "Implementation & Timeline",
      question: "What if we don't have technical staff?",
      answer: "No problem! The ABLE framework is designed for business leaders, not just technical teams. We translate complex AI concepts into business language and focus on practical applications. If you need technical implementation support, we can recommend trusted partners or provide hands-on guidance. Many of our most successful clients started with zero AI expertise."
    },
    {
      category: "Implementation & Timeline",
      question: "Do you work with remote teams?",
      answer: "Absolutely! All our services are designed for remote delivery via video calls, Slack, and collaborative tools. We've successfully worked with distributed teams across multiple time zones. If you prefer occasional on-site visits, we can arrange that for the AI Fractional Officer tier (travel expenses separate)."
    },
    {
      category: "Results & ROI",
      question: "What kind of results can we expect?",
      answer: "While results vary by organization, our clients typically see: 30-50% productivity improvements, 20-40% cost reductions in targeted areas, 15-25% revenue growth through AI-enabled opportunities, and 60-90% AI adoption rates. Most importantly, you'll gain strategic clarity, competitive advantage, and a culture of innovation. See our case study for a detailed example of TechFlow Manufacturing's 47% revenue growth."
    },
    {
      category: "Results & ROI",
      question: "How do you measure success?",
      answer: "We establish clear KPIs during the Analyze phase based on your specific goals. Common metrics include: time saved per employee, cost reduction in specific processes, revenue from AI-enabled products/services, customer satisfaction improvements, and employee AI adoption rates. We provide monthly progress reports with data-driven insights and recommendations."
    },
    {
      category: "Results & ROI",
      question: "What if we don't see results?",
      answer: "Our month-to-month contracts mean you're never locked in. If you're not seeing value, you can cancel with 30 days notice. That said, we're committed to your success. If progress stalls, we'll diagnose the issue, adjust our approach, and get back on track. In 5+ years of fractional work, we've maintained a 95%+ client retention rate because we deliver results."
    },
    {
      category: "Results & ROI",
      question: "Can you guarantee specific outcomes?",
      answer: "We can't guarantee specific numbers (too many variables outside our control), but we do guarantee our commitment, expertise, and proven methodology. We'll work tirelessly to help you succeed, and if we ever feel we're not the right fit, we'll tell you honestly and help you find a better solution. Our reputation is built on client success, not empty promises."
    },
    {
      category: "Getting Started",
      question: "What happens in the free consultation?",
      answer: "Your 30-minute consultation is a no-pressure conversation about your AI goals and challenges. We'll discuss: your current AI initiatives (if any), biggest pain points and opportunities, organizational readiness, potential quick wins, and whether our services are a good fit. You'll leave with actionable insights regardless of whether you engage our services. No sales pitch—just honest advice."
    },
    {
      category: "Getting Started",
      question: "What should I prepare for the consultation?",
      answer: "Come prepared to discuss: your business goals and challenges, current AI tools or initiatives, team size and structure, budget and timeline considerations, and any specific questions. Don't worry if you don't have all the answers—we'll help you figure it out. The more open you are about your situation, the more valuable the conversation will be."
    },
    {
      category: "Getting Started",
      question: "Is this only for tech companies?",
      answer: "Not at all! We work with organizations across industries: manufacturing, healthcare, professional services, retail, finance, education, and more. AI transformation is relevant for any business that wants to improve efficiency, reduce costs, or create new value. If you have processes, data, and customers, AI can help—and we can guide you."
    },
    {
      category: "Getting Started",
      question: "What if we're already working with AI vendors?",
      answer: "Perfect! We can help you maximize the value of your existing investments. Many clients come to us after purchasing AI tools that aren't delivering expected results. We'll assess your current vendors, optimize implementations, fill gaps, and ensure everything works together strategically. We're vendor-agnostic and focused on your success, not selling specific products."
    }
  ];

  // Filter FAQs based on search query
  const filteredFaqs = searchQuery.trim()
    ? faqs.filter(faq => 
        faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : faqs;

  const categories = Array.from(new Set(filteredFaqs.map(faq => faq.category)));

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 sticky top-0 bg-slate-950/95 backdrop-blur-sm z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <Link href="/">
              <Button variant="ghost" className="text-slate-300 hover:text-white">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Home
              </Button>
            </Link>
            <div className="flex items-center gap-3">
              <img src="/able-leadership-logo.png" alt="ABLE Leadership" className="h-8" />
              <span className="text-xl font-bold text-white hidden sm:inline">AbleOps</span>
            </div>
          </div>
        </div>
      </header>

      <main className="py-20">
        <div className="container max-w-4xl">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              Frequently Asked Questions
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Everything You Need to Know
            </h1>
            <p className="text-xl text-slate-300 max-w-2xl mx-auto">
              Get answers to common questions about Fractional AI Officer services, the ABLE framework, pricing, and implementation.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-8">
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
              <input
                type="text"
                placeholder="Search frequently asked questions..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Quick Links */}
          <Card className="bg-slate-800/30 border-slate-700 mb-12">
            <CardContent className="pt-6">
              <h3 className="text-white font-semibold mb-4">Jump to Section:</h3>
              <div className="flex flex-wrap gap-2">
                {categories.map((category, index) => (
                  <Button
                    key={index}
                    variant="outline"
                    size="sm"
                    className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-cyan-400"
                    onClick={() => {
                      const element = document.getElementById(`category-${index}`);
                      element?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* No Results Message */}
          {searchQuery.trim() && filteredFaqs.length === 0 && (
            <Card className="bg-slate-800/30 border-slate-700 mb-12">
              <CardContent className="pt-8 pb-8 text-center">
                <p className="text-slate-400 text-lg">No questions found matching "{searchQuery}"</p>
                <p className="text-slate-500 mt-2">Try different keywords or browse all questions below</p>
                <Button
                  variant="outline"
                  className="mt-4 border-slate-700 text-slate-300 hover:bg-slate-800"
                  onClick={() => setSearchQuery("")}
                >
                  Clear Search
                </Button>
              </CardContent>
            </Card>
          )}

          {/* FAQ Sections */}
          {categories.map((category, catIndex) => (
            <div key={catIndex} id={`category-${catIndex}`} className="mb-12">
              <h2 className="text-3xl font-bold text-white mb-6">{category}</h2>
              <div className="space-y-4">
                {filteredFaqs
                  .filter(faq => faq.category === category)
                  .map((faq, faqIndex) => {
                    const globalIndex = faqs.findIndex(f => f === faq);
                    const isOpen = openIndex === globalIndex;
                    
                    return (
                      <Card
                        key={faqIndex}
                        className={`bg-slate-800/30 border-slate-700 transition-all cursor-pointer hover:border-cyan-500/30 ${
                          isOpen ? 'border-cyan-500/30' : ''
                        }`}
                        onClick={() => toggleFAQ(globalIndex)}
                      >
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="text-lg font-semibold text-white flex-1">
                              {faq.question}
                            </h3>
                            <ChevronDown
                              className={`h-5 w-5 text-cyan-400 flex-shrink-0 transition-transform ${
                                isOpen ? 'transform rotate-180' : ''
                              }`}
                            />
                          </div>
                          {isOpen && (
                            <div className="mt-4 text-slate-300 leading-relaxed border-t border-slate-700 pt-4">
                              {faq.answer}
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    );
                  })}
              </div>
            </div>
          ))}

          {/* Still Have Questions CTA */}
          <div className="text-center bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-12 mt-16">
            <h2 className="text-3xl font-bold text-white mb-4">
              Still Have Questions?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Schedule a free 30-minute consultation to get personalized answers and explore how Fractional AI Officer services can help your organization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950" asChild>
                <a href="https://calendly.com/rjgrimshaw/30-minute-call" target="_blank" rel="noopener noreferrer">
                  Book Free Consultation
                </a>
              </Button>
              <Link href="/#services">
                <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                  View Service Tiers
                </Button>
              </Link>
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
