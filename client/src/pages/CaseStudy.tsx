import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, TrendingUp, Users, DollarSign, Clock, CheckCircle2, Target } from "lucide-react";
import { Link } from "wouter";

export default function CaseStudy() {
  const metrics = [
    { label: "Revenue Growth", value: "+47%", icon: TrendingUp, color: "text-green-400" },
    { label: "Time Saved", value: "32 hrs/week", icon: Clock, color: "text-blue-400" },
    { label: "Cost Reduction", value: "$2.3M/year", icon: DollarSign, color: "text-cyan-400" },
    { label: "Team Productivity", value: "+68%", icon: Users, color: "text-purple-400" }
  ];

  const timeline = [
    {
      phase: "Month 1-2: Analyze",
      title: "Discovery & Assessment",
      activities: [
        "Conducted comprehensive AI readiness assessment",
        "Mapped current workflows and identified bottlenecks",
        "Analyzed competitive landscape and market opportunities",
        "Documented pain points across 12 departments"
      ]
    },
    {
      phase: "Month 3-4: Build",
      title: "Strategy Development",
      activities: [
        "Created AI transformation roadmap with 18-month timeline",
        "Designed custom AI architecture for supply chain optimization",
        "Built executive alignment through leadership workshops",
        "Developed ROI models and success metrics"
      ]
    },
    {
      phase: "Month 5-7: Leverage",
      title: "Tool Integration & Training",
      activities: [
        "Implemented AI-powered demand forecasting system",
        "Deployed intelligent customer service automation",
        "Trained 150+ employees across all departments",
        "Established AI governance framework and policies"
      ]
    },
    {
      phase: "Month 8-12: Execute",
      title: "Scale & Optimize",
      activities: [
        "Scaled AI solutions to 8 additional markets",
        "Launched predictive maintenance for manufacturing",
        "Achieved 94% AI adoption rate across organization",
        "Delivered $2.3M in annual cost savings"
      ]
    }
  ];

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
            <img src="/able-leadership-logo.png" alt="ABLE Leadership" className="h-8" />
          </div>
        </div>
      </header>

      <main className="py-20">
        <div className="container max-w-5xl">
          {/* Hero Section */}
          <div className="mb-16">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              Case Study
            </Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              How TechFlow Manufacturing Achieved 47% Revenue Growth with AI Leadership
            </h1>
            <p className="text-xl text-slate-300 mb-8">
              A mid-market manufacturing company transforms operations and scales profitably through strategic AI adoption guided by Fractional AI Officer services.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-slate-300">
                <Target className="h-5 w-5 text-cyan-400" />
                <span>Industry: Manufacturing & Distribution</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Users className="h-5 w-5 text-cyan-400" />
                <span>Company Size: 450 employees</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="h-5 w-5 text-cyan-400" />
                <span>Timeline: 12 months</span>
              </div>
            </div>
          </div>

          {/* Metrics Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {metrics.map((metric) => (
              <Card key={metric.label} className="bg-slate-800/50 border-slate-700">
                <CardContent className="pt-6">
                  <div className="flex items-center justify-between mb-2">
                    <metric.icon className={`h-8 w-8 ${metric.color}`} />
                  </div>
                  <div className={`text-3xl font-bold ${metric.color} mb-1`}>{metric.value}</div>
                  <div className="text-slate-400 text-sm">{metric.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Challenge Section */}
          <Card className="bg-slate-800/30 border-red-500/30 mb-16">
            <CardHeader>
              <CardTitle className="text-white text-2xl">The Challenge</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300">
              <p>
                TechFlow Manufacturing, a $85M mid-market manufacturer of industrial components, was facing mounting pressure from competitors who had successfully integrated AI into their operations. Despite investing over $500K in various AI tools and platforms, the company struggled with:
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span><strong className="text-white">Fragmented AI initiatives</strong> across departments with no cohesive strategy</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span><strong className="text-white">Low adoption rates</strong> (less than 15%) due to lack of training and leadership buy-in</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span><strong className="text-white">Supply chain inefficiencies</strong> resulting in 18% excess inventory costs</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span><strong className="text-white">Customer service bottlenecks</strong> with average response times of 48+ hours</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400 mt-1">•</span>
                  <span><strong className="text-white">Executive uncertainty</strong> about where to invest and how to measure AI ROI</span>
                </li>
              </ul>
              <p className="pt-4 border-t border-slate-700">
                The CEO recognized they needed experienced AI leadership but couldn't justify the $300K+ cost of hiring a full-time Chief AI Officer. They needed strategic guidance, hands-on implementation support, and measurable results—fast.
              </p>
            </CardContent>
          </Card>

          {/* Solution Section */}
          <Card className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/20 mb-16">
            <CardHeader>
              <CardTitle className="text-white text-2xl">The Solution: Fractional AI Officer Partnership</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 text-slate-300">
              <p>
                TechFlow engaged RJ Grimshaw as their Fractional AI Officer under the <strong className="text-cyan-400">AI Leadership Partner</strong> tier ($3K/month), which provided weekly strategy sessions, staff training materials, and priority support. The engagement followed the proven ABLE Leadership framework:
              </p>
              <div className="grid md:grid-cols-2 gap-6 mt-6">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-orange-400 font-semibold">
                    <span className="text-2xl">🔍</span>
                    <span>Analyze Phase</span>
                  </div>
                  <p className="text-sm">Comprehensive assessment of current state, market position, and AI readiness across all departments</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-green-400 font-semibold">
                    <span className="text-2xl">🏗️</span>
                    <span>Build Phase</span>
                  </div>
                  <p className="text-sm">Strategic roadmap development with clear milestones, ROI projections, and executive alignment</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-blue-400 font-semibold">
                    <span className="text-2xl">🤝</span>
                    <span>Leverage Phase</span>
                  </div>
                  <p className="text-sm">Tool selection, vendor negotiations, team training, and governance framework establishment</p>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-purple-400 font-semibold">
                    <span className="text-2xl">🚀</span>
                    <span>Execute Phase</span>
                  </div>
                  <p className="text-sm">Phased rollout, continuous optimization, scaling successful initiatives, and ROI tracking</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Timeline Section */}
          <div className="mb-16">
            <h2 className="text-3xl font-bold text-white mb-8 text-center">12-Month Transformation Journey</h2>
            <div className="space-y-8">
              {timeline.map((item, index) => (
                <Card key={index} className="bg-slate-800/50 border-slate-700">
                  <CardHeader>
                    <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 w-fit mb-2">
                      {item.phase}
                    </Badge>
                    <CardTitle className="text-white text-xl">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {item.activities.map((activity, actIndex) => (
                        <li key={actIndex} className="flex items-start gap-3 text-slate-300">
                          <CheckCircle2 className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Results Section */}
          <Card className="bg-gradient-to-r from-green-500/10 to-cyan-500/10 border-green-500/20 mb-16">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Measurable Results</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-400" />
                    Revenue & Growth
                  </h4>
                  <ul className="space-y-2 text-slate-300 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span>47% revenue growth ($85M to $125M) in 12 months</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span>Expanded to 8 new markets with AI-powered market analysis</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-400">✓</span>
                      <span>34% increase in customer lifetime value</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-cyan-400" />
                    Cost Optimization
                  </h4>
                  <ul className="space-y-2 text-slate-300 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">✓</span>
                      <span>$2.3M annual cost savings from AI automation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">✓</span>
                      <span>Reduced excess inventory by 62% ($1.1M savings)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-cyan-400">✓</span>
                      <span>Cut customer service costs by 41% while improving satisfaction</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <Users className="h-5 w-5 text-blue-400" />
                    Team & Culture
                  </h4>
                  <ul className="space-y-2 text-slate-300 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400">✓</span>
                      <span>94% AI adoption rate across all departments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400">✓</span>
                      <span>68% increase in team productivity metrics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-400">✓</span>
                      <span>Employee satisfaction scores improved by 28%</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <Clock className="h-5 w-5 text-purple-400" />
                    Operational Efficiency
                  </h4>
                  <ul className="space-y-2 text-slate-300 text-sm">
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">✓</span>
                      <span>32 hours per week saved per knowledge worker</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">✓</span>
                      <span>Customer response time reduced from 48hrs to 4hrs</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-purple-400">✓</span>
                      <span>Manufacturing defect rate decreased by 56%</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Testimonial */}
          <Card className="bg-slate-800/30 border-slate-700 mb-16">
            <CardContent className="pt-8">
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold">
                    SM
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-xl text-slate-200 italic mb-6">
                    "Working with RJ as our Fractional AI Officer was transformational. He didn't just give us a strategy document—he rolled up his sleeves and helped us execute. Within 6 months, we saw measurable ROI. Within 12 months, we had completely transformed how we operate. The best part? We got world-class AI leadership at a fraction of the cost of a full-time hire."
                  </p>
                  <div>
                    <div className="text-white font-semibold">Sarah Martinez</div>
                    <div className="text-slate-400">CEO, TechFlow Manufacturing</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Takeaways */}
          <Card className="bg-slate-800/50 border-slate-700 mb-16">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Key Takeaways</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h4 className="text-cyan-400 font-semibold">What Worked</h4>
                  <ul className="space-y-2 text-slate-300 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>Executive alignment from day one through weekly strategy sessions</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>Phased approach with quick wins to build momentum and trust</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>Comprehensive training ensuring organization-wide adoption</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-green-400 mt-0.5 flex-shrink-0" />
                      <span>Clear ROI tracking and transparent reporting to stakeholders</span>
                    </li>
                  </ul>
                </div>
                <div className="space-y-3">
                  <h4 className="text-orange-400 font-semibold">Critical Success Factors</h4>
                  <ul className="space-y-2 text-slate-300 text-sm">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>CEO commitment and visible leadership support</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>Focus on business outcomes, not just technology adoption</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>Investment in change management and cultural transformation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                      <span>Continuous optimization based on data and feedback</span>
                    </li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="text-center bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to Transform Your Organization with AI Leadership?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              See how Fractional AI Officer services can deliver similar results for your organization—without the full-time cost.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950" asChild>
                <a href="https://calendly.com/rjgrimshaw/30-minute-call" target="_blank" rel="noopener noreferrer">
                  Book Your Strategy Call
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
