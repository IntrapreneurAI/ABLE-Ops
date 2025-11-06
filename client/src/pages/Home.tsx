import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Search, 
  Wrench, 
  Network, 
  Rocket,
  CheckCircle2,
  ArrowRight,
  Brain,
  Zap,
  Target,
  TrendingUp,
  Users,
  FileText,
  Lightbulb,
  RefreshCw,
  Shield,
  Database,
  GitBranch,
  BarChart3
} from "lucide-react";
import { APP_TITLE } from "@/const";
import LeadershipQuiz from "@/components/LeadershipQuiz";
import { Link } from "wouter";

export default function Home() {
  // The userAuth hooks provides authentication state
  // To implement login/logout functionality, simply call logout() or redirect to getLoginUrl()
  let { user, loading, error, isAuthenticated, logout } = useAuth();

  const phases = [
    {
      icon: Search,
      name: "Analyze",
      subtitle: "Anchor Phase",
      description: "Intake and analyze problems from business, technical, and market angles. Identify the transformation beachhead and define where strategy starts.",
      activities: [
        "Individual innovation & AI literacy assessment",
        "Opportunity mapping across departments",
        "Define KPIs and leadership accountabilities",
        "Surface systemic bottlenecks"
      ],
      tools: ["web_scrape", "knowledge_retrieval", "RAG systems"],
      outputs: ["market_summary.md", "risk_analysis.md", "opportunity_reports"],
      color: "text-cyan-400",
      bgColor: "from-cyan-500/20 to-cyan-600/10"
    },
    {
      icon: Wrench,
      name: "Build",
      subtitle: "Roll Phase",
      description: "Deploy core systems and construct step-by-step implementation plans. Create your AI foundation with team capabilities and infrastructure.",
      activities: [
        "AI foundation blueprint development",
        "Team capability assessment",
        "Infrastructure roadmap creation",
        "Establish workflows and governance"
      ],
      tools: ["code_generation", "prompt_design", "MVP frameworks"],
      outputs: ["execution_plan.yaml", "architecture_diagram.png", "implementation_roadmap"],
      color: "text-blue-400",
      bgColor: "from-blue-500/20 to-blue-600/10"
    },
    {
      icon: Network,
      name: "Leverage",
      subtitle: "Optimize Phase",
      description: "Extract performance insights and maximize resources. Identify internal & external tools, APIs, people, and agents to amplify impact.",
      activities: [
        "Investment optimization strategies",
        "Integration pathways identification",
        "Apply AI/telemetry insights",
        "Break silos with shared OKRs"
      ],
      tools: ["toolchain_lookup", "API_retrieval", "dependency_mapping"],
      outputs: ["leverage_stack.md", "integration_strategies", "performance_reports"],
      color: "text-purple-400",
      bgColor: "from-purple-500/20 to-purple-600/10"
    },
    {
      icon: Rocket,
      name: "Execute",
      subtitle: "Loop Phase",
      description: "Run the plan with real-time agility. Automate where possible, delegate when necessary, and scale learnings across the enterprise.",
      activities: [
        "Implementation execution",
        "Success metrics definition",
        "Scale learnings to new units",
        "Formalize PMO governance"
      ],
      tools: ["code_execution", "deploy_web", "AI_dashboards"],
      outputs: ["progress_log.txt", "final_output_link.txt", "scaled_playbooks"],
      color: "text-green-400",
      bgColor: "from-green-500/20 to-green-600/10"
    }
  ];

  const metaObjectives = [
    {
      icon: Database,
      title: "Contextual Intelligence",
      description: "Ground decisions in real-time data, industry benchmarks, and organizational history using RAG systems and cross-functional audits."
    },
    {
      icon: RefreshCw,
      title: "Systematized Problem-Solving",
      description: "Transform ad-hoc fixes into repeatable, scalable processes with modular workflows and phase-specific templates."
    },
    {
      icon: GitBranch,
      title: "Cross-Functional Synergy",
      description: "Break organizational silos with dependency mapping, shared OKRs, and aligned incentives across teams."
    },
    {
      icon: Zap,
      title: "Real-Time Agility",
      description: "Replace rigid planning with adaptive execution through AI-driven dashboards and continuous feedback loops."
    },
    {
      icon: TrendingUp,
      title: "Infinite Learning",
      description: "Turn lessons into permanent organizational knowledge with post-cycle updates and culture rituals like After-Action Reviews."
    }
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Augmented Intelligence",
      description: "Leverage RAG systems and AI-driven insights to pull from internal and external knowledge bases for informed decision-making."
    },
    {
      icon: Target,
      title: "Strategic Clarity",
      description: "Transform AI uncertainty into actionable strategy with clear linkage from vision to execution cycle in 30/90-day rhythms."
    },
    {
      icon: Shield,
      title: "Governance at Scale",
      description: "Embedded controls, performance KPIs, and PMO frameworks ensure safe, compliant scaling across business units."
    },
    {
      icon: Users,
      title: "Leadership Alignment",
      description: "Executive-focused framework designed to compress months of learning into immediately actionable intelligence."
    },
    {
      icon: BarChart3,
      title: "Performance Optimization",
      description: "Use pilot data and telemetry insights to continuously tune systems, policies, and team design for maximum efficiency."
    },
    {
      icon: Lightbulb,
      title: "Innovation Architecture",
      description: "Create systems where every challenge sparks innovation, every success compounds, and every team member becomes a growth architect."
    }
  ];

  const useCases = [
    "AI Leadership & Implementation Strategy",
    "Enterprise Transformation Initiatives",
    "Business Strategy Optimization",
    "Operational Process Automation",
    "Market Analysis & Risk Assessment",
    "Cross-Functional Project Execution",
    "Technology Stack Evaluation",
    "Change Management Programs",
    "Performance & Portfolio Management",
    "Credit Underwriting & Asset Management"
  ];

  const benefits = [
    { label: "Efficiency", value: "Compress months into days" },
    { label: "Execution Rhythm", value: "30/90-day operational pulse" },
    { label: "Modular Expansion", value: "Safe scaling across units" },
    { label: "Self-Optimizing", value: "Each cycle improves the next" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img src="/able-leadership-logo.png" alt="ABLE Leadership" className="h-12 w-auto" />
              <span className="text-2xl font-bold text-white">{APP_TITLE}</span>
            </div>
            <Badge className="hidden lg:flex bg-gradient-to-r from-cyan-500/10 to-blue-500/10 text-cyan-400 border-cyan-500/20">
              Powered by The AI CEO
            </Badge>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#framework" className="relative text-slate-300 hover:text-cyan-400 transition-all duration-300 group">
                <span>Framework</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#meta" className="relative text-slate-300 hover:text-cyan-400 transition-all duration-300 group">
                <span>META</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#features" className="relative text-slate-300 hover:text-cyan-400 transition-all duration-300 group">
                <span>Features</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#services" className="relative text-slate-300 hover:text-cyan-400 transition-all duration-300 group">
                <span>Services</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a href="#leadership" className="relative text-slate-300 hover:text-cyan-400 transition-all duration-300 group">
                <span>Leadership</span>
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
              <Button variant="default" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950 font-semibold shadow-lg shadow-cyan-500/20 hover:shadow-cyan-500/40 transition-all" asChild>
                <a href="https://calendly.com/rjgrimshaw/30-minute-call" target="_blank" rel="noopener noreferrer">
                  Book Free Consultation
                </a>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 md:py-32">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20">
                AI ABLE™ Leadership Framework
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Transform AI Uncertainty into{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  Strategic Advantage
                </span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                An enterprise-ready AI agent powered by the ABLE Leadership framework 
                (Analyze, Build, Leverage, Execute). ABLE is powered by <a href="https://www.theaiceo.ai" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 font-semibold">The AI CEO</a>, 
                bridging the gap between understanding AI and driving transformational business results with practical, actionable intelligence.
              </p>
              <div className="grid grid-cols-2 gap-4 py-4">
                {benefits.map((benefit) => (
                  <div key={benefit.label} className="space-y-1">
                    <div className="text-sm text-slate-400">{benefit.label}</div>
                    <div className="text-white font-semibold">{benefit.value}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
                  Explore Framework
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                  View Documentation
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-3xl rounded-full"></div>
              <div className="relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-8">
                <div className="space-y-4">
                  {phases.map((phase, index) => (
                    <div 
                      key={phase.name}
                      className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-cyan-500/50 transition-all"
                    >
                      <div className={`w-12 h-12 rounded-lg bg-slate-900 flex items-center justify-center ${phase.color}`}>
                        <phase.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-white">{phase.name}</div>
                        <div className="text-sm text-slate-400">{phase.subtitle}</div>
                      </div>
                      <CheckCircle2 className="h-5 w-5 text-cyan-400" />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Framework Section */}
      <section id="framework" className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              ABLE Framework
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Four Phases to Strategic Mastery
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              A structured approach integrated with A-Roll execution rhythm (Anchor, Roll, Optimize, Loop) 
              for scalable transformation across your enterprise
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {phases.map((phase, index) => (
              <Card key={phase.name} className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all overflow-hidden">
                <div className={`h-2 bg-gradient-to-r ${phase.bgColor}`}></div>
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 rounded-xl bg-slate-900 flex items-center justify-center ${phase.color}`}>
                      <phase.icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <CardTitle className="text-2xl text-white">{phase.name}</CardTitle>
                        <Badge variant="outline" className="border-slate-600 text-slate-400">
                          Phase {index + 1}
                        </Badge>
                      </div>
                      <div className="text-sm text-cyan-400 font-semibold mb-2">{phase.subtitle}</div>
                      <CardDescription className="text-slate-300 text-base">
                        {phase.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-400 mb-2">Key Activities</div>
                    <ul className="space-y-1">
                      {phase.activities.map((activity) => (
                        <li key={activity} className="text-sm text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="h-4 w-4 text-cyan-400 mt-0.5 flex-shrink-0" />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-400 mb-2">Tools & Methods</div>
                    <div className="flex flex-wrap gap-2">
                      {phase.tools.map((tool) => (
                        <Badge key={tool} variant="secondary" className="bg-slate-900 text-slate-300 border-slate-700">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-slate-400 mb-2">Outputs</div>
                    <div className="flex flex-wrap gap-2">
                      {phase.outputs.map((output) => (
                        <Badge key={output} variant="outline" className="border-cyan-500/30 text-cyan-400">
                          {output}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* META Framework Section */}
      <section id="meta" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 mb-4">
              META Framework
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Self-Reinforcing Adaptive System
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Transform incremental improvements into exponential growth by embedding cross-functional 
              alignment, AI-augmented intelligence, and infinite learning loops into every phase
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {metaObjectives.map((objective) => (
              <Card key={objective.title} className="bg-slate-800/30 border-slate-700 hover:bg-slate-800/50 transition-all">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-blue-500/20 flex items-center justify-center mb-4 text-purple-400`}>
                    <objective.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-white">{objective.title}</CardTitle>
                  <CardDescription className="text-slate-300">
                    {objective.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="mt-12 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Why META Framework Works</h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <div className="text-cyan-400 font-semibold mb-2">Holistic</div>
                <p className="text-slate-300 text-sm">Combines strategy (Blue Ocean), operations (Kaizen), and AI (RAG) in one unified approach.</p>
              </div>
              <div>
                <div className="text-cyan-400 font-semibold mb-2">Self-Optimizing</div>
                <p className="text-slate-300 text-sm">Each cycle improves the next as RAG systems grow smarter with continuous feedback.</p>
              </div>
              <div>
                <div className="text-cyan-400 font-semibold mb-2">Universal</div>
                <p className="text-slate-300 text-sm">Applies to startups, enterprises, nonprofits, and solopreneurs across all industries.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              Enterprise Capabilities
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Designed for Executive Impact
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Powerful features that transform how organizations understand, implement, and scale AI initiatives
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} className="bg-slate-800/30 border-slate-700 hover:bg-slate-800/50 transition-all">
                <CardHeader>
                  <div className={`w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-blue-500/20 flex items-center justify-center mb-4 text-cyan-400`}>
                    <feature.icon className="h-6 w-6" />
                  </div>
                  <CardTitle className="text-white">{feature.title}</CardTitle>
                  <CardDescription className="text-slate-300">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              Fractional AI Officer Services
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Executive AI Leadership Without the Full-Time Cost
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Get trusted AI leadership, strategy, and execution without the overhead. Choose the service level that fits your organization's AI adoption needs.
            </p>
          </div>

          {/* Pain Points */}
          <div className="grid md:grid-cols-3 gap-6 mb-16">
            <Card className="bg-slate-800/30 border-red-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <span className="text-2xl">⚠️</span>
                  Executive Overwhelm
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Most executives are overwhelmed by AI and don't know where to start.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-slate-800/30 border-orange-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <span className="text-2xl">🕳️</span>
                  Strategic Gaps
                </CardTitle>
                <CardDescription className="text-slate-300">
                  Companies invest in AI tools but lack a clear strategy and roadmap.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-slate-800/30 border-yellow-500/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2">
                  <span className="text-2xl">❌</span>
                  Failed Implementation
                </CardTitle>
                <CardDescription className="text-slate-300">
                  AI adoption fails without leadership alignment and execution.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>

          {/* Service Tiers */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            <Card className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all">
              <CardHeader>
                <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 w-fit mb-2">
                  Foundation
                </Badge>
                <CardTitle className="text-white text-2xl">AI Advisor</CardTitle>
                <div className="text-3xl font-bold text-cyan-400 mt-2">$2K<span className="text-lg text-slate-400">/month</span></div>
                <CardDescription className="text-slate-300 mt-2">
                  Perfect for any size company to get started with AI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span>Three monthly strategy sessions (60 mins each)</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span>Prompting Guide & Tool selection guidance</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span>Future Implementation roadmap</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                    <span>Email support</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-blue-500/50 hover:border-blue-400 transition-all relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <Badge className="bg-blue-500 text-white">Most Popular</Badge>
              </div>
              <CardHeader>
                <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 w-fit mb-2">
                  Growth
                </Badge>
                <CardTitle className="text-white text-2xl">AI Leadership Partner</CardTitle>
                <div className="text-3xl font-bold text-blue-400 mt-2">$3K<span className="text-lg text-slate-400">/month</span></div>
                <CardDescription className="text-slate-300 mt-2">
                  For companies actively integrating AI
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <span>Weekly strategy sessions</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <span>Staff training materials</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <span>Priority support</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                    <span>Quarterly reviews</span>
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 hover:border-purple-500/50 transition-all">
              <CardHeader>
                <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 w-fit mb-2">
                  Enterprise
                </Badge>
                <CardTitle className="text-white text-2xl">AI Fractional Officer</CardTitle>
                <div className="text-3xl font-bold text-purple-400 mt-2">$7K+<span className="text-lg text-slate-400">/month</span></div>
                <CardDescription className="text-slate-300 mt-2">
                  For larger companies scaling AI org-wide
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span>Weekly executive meetings</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span>Full AI strategy development</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span>Custom implementation plans</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span>Team training workshops</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span>ROI tracking & reporting</span>
                  </li>
                  <li className="flex items-start gap-2 text-slate-300">
                    <CheckCircle2 className="h-5 w-5 text-purple-400 mt-0.5 flex-shrink-0" />
                    <span>24/7 priority access</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mb-16">
            <p className="text-slate-300 text-lg">
              All tiers include access to <span className="text-cyan-400 font-semibold">The AI CEO Playbook</span> with implementation templates and best practices.
            </p>
          </div>

          {/* Core Deliverables */}
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-8 mb-16">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Core Deliverables</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📊</span>
                </div>
                <h4 className="text-white font-semibold mb-2">AI CEO Strategy Calls</h4>
                <p className="text-slate-300 text-sm">Executive-level AI coaching & strategy development</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-blue-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">✅</span>
                </div>
                <h4 className="text-white font-semibold mb-2">AI Decision Reviews</h4>
                <p className="text-slate-300 text-sm">Live feedback on AI projects & vendor decisions</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-purple-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🎯</span>
                </div>
                <h4 className="text-white font-semibold mb-2">Private AI Training</h4>
                <p className="text-slate-300 text-sm">Quarterly AI workshops to align leadership</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📈</span>
                </div>
                <h4 className="text-white font-semibold mb-2">AI Intelligence</h4>
                <p className="text-slate-300 text-sm">Exclusive AI trend reports customized for your industry</p>
              </div>
            </div>
          </div>

          {/* CTA */}
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Move Fast & Smart with AI Leadership?</h3>
            <p className="text-slate-300 mb-6">You don't need to build an AI team from scratch. Let us help you move fast & smart.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950" asChild>
                <a href="https://calendly.com/rjgrimshaw/30-minute-call" target="_blank" rel="noopener noreferrer">
                  Book a Call Today
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
              <Link href="/case-study">
                <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                  View Success Story
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section id="use-cases" className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              Applications
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Solve Complex Enterprise Challenges
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              From strategy to execution, AbleOps handles diverse operational scenarios across industries
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
            {useCases.map((useCase) => (
              <div 
                key={useCase}
                className="flex items-center gap-3 p-4 bg-slate-800/30 border border-slate-700 rounded-lg hover:border-cyan-500/50 transition-all"
              >
                <CheckCircle2 className="h-5 w-5 text-cyan-400 flex-shrink-0" />
                <span className="text-slate-200">{useCase}</span>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-slate-300 text-lg mb-4">
              Organizations evolve from reactively fixing problems to proactively designing systems where:
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 px-4 py-2">
                Every challenge sparks innovation
              </Badge>
              <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/20 px-4 py-2">
                Every success compounds
              </Badge>
              <Badge className="bg-purple-500/10 text-purple-400 border-purple-500/20 px-4 py-2">
                Every team member is a growth architect
              </Badge>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Development Section */}
      <section id="leadership" className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              Leadership Development
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              The Ready, Willing, and Able Leader
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Building transformational leadership capacity through integrated development across three critical dimensions
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img 
                src="/ready-willing-able-leader.png" 
                alt="The Ready, Willing, and Able Leader Framework" 
                className="w-full rounded-2xl border border-slate-700 bg-white/5 p-8"
              />
            </div>
            <div className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🔧</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Leadership Capacity</h3>
                    <p className="text-slate-300">Develop transformational, shared understanding, and transactional leadership skills to drive organizational change.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">💪</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Leadership Self-Efficacy</h3>
                    <p className="text-slate-300">Build cultural adoption, confidence, and self-efficacy to lead with conviction and inspire teams.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">🎯</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">Motivation to Lead</h3>
                    <p className="text-slate-300">Foster affective-identity, non-calculative, and social normative motivation for sustainable leadership impact.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-white mb-4">
              Organizational Transformation Journey
            </h3>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Progress through four integrated stages: Alignment, Buy-In, Lifecycle, and Empowerment
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <img 
              src="/alignment-framework.png" 
              alt="Alignment, Buy In, Lifecycle, Empowerment Framework" 
              className="w-full rounded-2xl border border-slate-700 bg-white/5 p-8"
            />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
            <Card className="bg-slate-800/30 border-orange-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg">Alignment</CardTitle>
                <CardDescription className="text-slate-300">
                  Vision & Purpose → Shared Understanding → Ideation & Discovery → Ownership Mindset
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-slate-800/30 border-green-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg">Buy In</CardTitle>
                <CardDescription className="text-slate-300">
                  Strategic Roadmap → Cultural Adoption → Experiment & Iterate → Learning & Growth
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-slate-800/30 border-blue-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg">Lifecycle</CardTitle>
                <CardDescription className="text-slate-300">
                  Innovation Architecture → Collaborative Teams → Impact & Scaling → Test & Measure to KPIs
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="bg-slate-800/30 border-purple-500/30">
              <CardHeader>
                <CardTitle className="text-white text-lg">Empowerment</CardTitle>
                <CardDescription className="text-slate-300">
                  Sustainable transformation through continuous learning, growth, and measurable impact
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Leadership Quiz Section */}
      <section className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              Self-Assessment
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Discover Your Leadership Readiness
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Take our interactive assessment to evaluate your leadership capacity, self-efficacy, and motivation based on the Ready, Willing, and Able model
            </p>
          </div>

          <div className="max-w-3xl mx-auto">
            <LeadershipQuiz />
          </div>
        </div>
      </section>

      {/* Ebook Lead Magnet Section */}
      <section id="ebook" className="py-20 bg-gradient-to-br from-purple-900/20 to-blue-900/20">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 text-purple-300 border-purple-500/30">
                Free Download
              </Badge>
              <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                Get The AI EDGE:{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">
                  Your Free E-book
                </span>
              </h2>
              <p className="text-xl text-slate-300 leading-relaxed">
                Unlock competitive advantage through AI. Learn how to think like an AI-first executive with real-world use cases and a 5-minute implementation playbook.
              </p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-purple-400 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300">How to think like an AI-first executive</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-purple-400 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300">Real-world business use cases for AI</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-purple-400 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300">5-minute AI playbook for immediate implementation</span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="h-6 w-6 text-purple-400 mt-0.5 flex-shrink-0" />
                  <span className="text-slate-300">Insights from work with Fortune 500 leaders</span>
                </div>
              </div>
              <div className="pt-4">
                <Button size="lg" className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all" asChild>
                  <Link href="/ebook">
                    Download Free E-book
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 blur-3xl rounded-full"></div>
              <Card className="relative bg-slate-900/50 backdrop-blur-sm border-slate-700">
                <CardHeader>
                  <div className="text-6xl mb-4 text-center">📖</div>
                  <CardTitle className="text-2xl text-white text-center">
                    The AI EDGE
                  </CardTitle>
                  <CardDescription className="text-slate-300 text-center">
                    By RJ Grimshaw, Founder of The AI CEO
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-slate-800/50 rounded-lg p-4">
                    <h4 className="text-white font-semibold mb-2">What's Inside:</h4>
                    <ul className="space-y-2 text-sm text-slate-300">
                      <li>• AI across business functions</li>
                      <li>• Tools used by top leaders</li>
                      <li>• Avoid the shiny-object trap</li>
                      <li>• Real use cases & bonus resources</li>
                    </ul>
                  </div>
                  <div className="text-center pt-4">
                    <p className="text-sm text-slate-400 italic">
                      "AI isn't coming. It's already here. The winners are those who lead with it."
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to Transform AI Uncertainty into Advantage?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Experience the power of AI ABLE™ Leadership framework with advanced AI agent technology. 
              Compress months of learning into actionable intelligence you can implement immediately.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
                Start Your Transformation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                Schedule Consultation
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-12 bg-slate-950/50">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <img src="/able-leadership-logo.png" alt="ABLE Leadership" className="h-10 w-auto" />
                <span className="text-xl font-bold text-white">AbleOps</span>
              </div>
              <p className="text-slate-400 text-sm">
                AI ABLE™ Leadership framework powered by advanced AI technology
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">ABLE Framework</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Analyze (Anchor)</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Build (Roll)</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Leverage (Optimize)</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Execute (Loop)</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Resources</h3>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#framework" className="hover:text-cyan-400 transition-colors">ABLE Framework</a></li>
                <li><a href="#features" className="hover:text-cyan-400 transition-colors">Features</a></li>
                <li><a href="#services" className="hover:text-cyan-400 transition-colors">Services</a></li>
                <li><a href="#use-cases" className="hover:text-cyan-400 transition-colors">Use Cases</a></li>
                <li><Link href="/faq" className="hover:text-cyan-400 transition-colors">FAQ</Link></li>
              </ul>            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Company</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Contact</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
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
            <div className="text-center text-slate-400 text-sm space-y-2 mt-6">
              <p>© 2025 AbleOps. AI ABLE™ Leadership Framework.</p>
              <p>ABLE is powered by <a href="https://www.theaiceo.ai" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 font-semibold">The AI CEO</a></p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
