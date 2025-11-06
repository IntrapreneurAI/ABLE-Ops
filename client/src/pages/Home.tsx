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
  FileText
} from "lucide-react";
import { APP_TITLE } from "@/const";

export default function Home() {
  const phases = [
    {
      icon: Search,
      name: "Analyze",
      description: "Intake user problem and analyze it from business, technical, and market angles.",
      tools: ["web_scrape", "knowledge_retrieval"],
      outputs: ["market_summary.md", "risk_analysis.md"],
      color: "text-cyan-400"
    },
    {
      icon: Wrench,
      name: "Build",
      description: "Constructs a step-by-step implementation plan using the analysis results.",
      tools: ["code_generation", "prompt_design"],
      outputs: ["execution_plan.yaml", "architecture_diagram.png"],
      color: "text-blue-400"
    },
    {
      icon: Network,
      name: "Leverage",
      description: "Identifies internal & external tools, APIs, people, and agents to use.",
      tools: ["toolchain_lookup", "API_retrieval"],
      outputs: ["leverage_stack.md"],
      color: "text-purple-400"
    },
    {
      icon: Rocket,
      name: "Execute",
      description: "Runs the plan. Automates where possible, delegates when necessary.",
      tools: ["code_execution", "deploy_web"],
      outputs: ["progress_log.txt", "final_output_link.txt"],
      color: "text-green-400"
    }
  ];

  const features = [
    {
      icon: Brain,
      title: "AI-Powered Analysis",
      description: "Deep market and technical analysis using advanced AI capabilities to understand your operational challenges."
    },
    {
      icon: Zap,
      title: "Rapid Execution",
      description: "Automated workflows that transform strategy into action, reducing time from planning to deployment."
    },
    {
      icon: Target,
      title: "Strategic Planning",
      description: "Comprehensive implementation plans with clear architecture and step-by-step execution paths."
    },
    {
      icon: TrendingUp,
      title: "Scalable Solutions",
      description: "Enterprise-ready frameworks that grow with your business and adapt to changing requirements."
    },
    {
      icon: Users,
      title: "Leadership Alignment",
      description: "Bridge the gap between understanding AI capabilities and effectively using them to drive business success."
    },
    {
      icon: FileText,
      title: "Comprehensive Documentation",
      description: "Detailed outputs at every phase including analysis reports, plans, and execution logs."
    }
  ];

  const useCases = [
    "Business Strategy Optimization",
    "AI Implementation Planning",
    "Operational Process Automation",
    "Market Analysis & Risk Assessment",
    "Cross-functional Project Execution",
    "Technology Stack Evaluation"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      {/* Header */}
      <header className="border-b border-slate-800 bg-slate-950/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">A</span>
              </div>
              <span className="text-2xl font-bold text-white">{APP_TITLE}</span>
            </div>
            <nav className="hidden md:flex items-center gap-6">
              <a href="#framework" className="text-slate-300 hover:text-cyan-400 transition-colors">Framework</a>
              <a href="#features" className="text-slate-300 hover:text-cyan-400 transition-colors">Features</a>
              <a href="#use-cases" className="text-slate-300 hover:text-cyan-400 transition-colors">Use Cases</a>
              <Button variant="default" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
                Get Started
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
                Enterprise AI Agent
              </Badge>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                Transform Operations with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                  ABLE Leadership
                </span>
              </h1>
              <p className="text-xl text-slate-300 leading-relaxed">
                An enterprise-ready Manus 1.5 agent that applies the ABLE Leadership framework 
                to solve operational challenges across business strategy, AI planning, and execution.
              </p>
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
                        <div className="text-sm text-slate-400">Phase {index + 1}</div>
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
              Four Phases to Success
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              A structured approach to achieving AI mastery in your operational workflows
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {phases.map((phase, index) => (
              <Card key={phase.name} className="bg-slate-800/50 border-slate-700 hover:border-cyan-500/50 transition-all">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <div className={`w-16 h-16 rounded-xl bg-slate-900 flex items-center justify-center ${phase.color}`}>
                      <phase.icon className="h-8 w-8" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CardTitle className="text-2xl text-white">{phase.name}</CardTitle>
                        <Badge variant="outline" className="border-slate-600 text-slate-400">
                          Phase {index + 1}
                        </Badge>
                      </div>
                      <CardDescription className="text-slate-300 text-base">
                        {phase.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <div className="text-sm font-semibold text-slate-400 mb-2">Tools</div>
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

      {/* Features Section */}
      <section id="features" className="py-20">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              Key Features
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Enterprise-Ready Capabilities
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Powerful features designed to bridge the gap between AI understanding and business execution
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

      {/* Use Cases Section */}
      <section id="use-cases" className="py-20 bg-slate-900/50">
        <div className="container">
          <div className="text-center mb-16">
            <Badge className="bg-cyan-500/10 text-cyan-400 border-cyan-500/20 mb-4">
              Use Cases
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Solve Complex Challenges
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              From strategy to execution, AbleOps handles diverse operational scenarios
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
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container">
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 rounded-2xl p-12 text-center">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Ready to Transform Your Operations?
            </h2>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
              Experience the power of ABLE Leadership framework with Manus 1.5 AI agent technology
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-cyan-500 hover:bg-cyan-600 text-slate-950">
                Start Your Journey
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
                Contact Sales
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
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <span className="text-white font-bold">A</span>
                </div>
                <span className="text-xl font-bold text-white">AbleOps</span>
              </div>
              <p className="text-slate-400 text-sm">
                Enterprise-ready AI agent powered by ABLE Leadership framework
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Framework</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Analyze Phase</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Build Phase</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Leverage Phase</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Execute Phase</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-4">Resources</h3>
              <ul className="space-y-2 text-slate-400 text-sm">
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Documentation</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">API Reference</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Case Studies</a></li>
                <li><a href="#" className="hover:text-cyan-400 transition-colors">Best Practices</a></li>
              </ul>
            </div>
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
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400 text-sm">
            <p>© 2025 AbleOps. Powered by Manus 1.5 AI Agent Technology.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
