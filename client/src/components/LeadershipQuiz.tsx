import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, ArrowRight, ArrowLeft, RotateCcw } from "lucide-react";

interface Question {
  id: number;
  category: "ready" | "willing" | "able";
  question: string;
  options: { value: number; label: string }[];
}

const questions: Question[] = [
  // Ready - Leadership Capacity
  {
    id: 1,
    category: "ready",
    question: "I can effectively communicate a compelling vision that inspires my team.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  {
    id: 2,
    category: "ready",
    question: "I understand how to drive transformational change in my organization.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  {
    id: 3,
    category: "ready",
    question: "I have the skills to manage both strategic initiatives and day-to-day operations.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  {
    id: 4,
    category: "ready",
    question: "I can build shared understanding across diverse stakeholders.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  // Willing - Leadership Self-Efficacy
  {
    id: 5,
    category: "willing",
    question: "I feel confident in my ability to lead through uncertainty and change.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  {
    id: 6,
    category: "willing",
    question: "I believe I can successfully drive cultural adoption of new initiatives.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  {
    id: 7,
    category: "willing",
    question: "I trust my judgment when making critical leadership decisions.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  {
    id: 8,
    category: "willing",
    question: "I am confident in my ability to inspire and motivate others.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  // Able - Motivation to Lead
  {
    id: 9,
    category: "able",
    question: "Leading others is a core part of my personal identity and purpose.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  {
    id: 10,
    category: "able",
    question: "I lead because I genuinely want to make a positive impact, not for personal gain.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  {
    id: 11,
    category: "able",
    question: "I feel a responsibility to lead and contribute to my organization's success.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  },
  {
    id: 12,
    category: "able",
    question: "I am motivated to lead even when facing significant challenges.",
    options: [
      { value: 1, label: "Strongly Disagree" },
      { value: 2, label: "Disagree" },
      { value: 3, label: "Neutral" },
      { value: 4, label: "Agree" },
      { value: 5, label: "Strongly Agree" }
    ]
  }
];

interface Results {
  ready: number;
  willing: number;
  able: number;
  overall: number;
}

export default function LeadershipQuiz() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (questionId: number, value: number) => {
    setAnswers({ ...answers, [questionId]: value });
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResults(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleReset = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResults(false);
  };

  const calculateResults = (): Results => {
    const readyQuestions = questions.filter(q => q.category === "ready");
    const willingQuestions = questions.filter(q => q.category === "willing");
    const ableQuestions = questions.filter(q => q.category === "able");

    const readyScore = readyQuestions.reduce((sum, q) => sum + (answers[q.id] || 0), 0);
    const willingScore = willingQuestions.reduce((sum, q) => sum + (answers[q.id] || 0), 0);
    const ableScore = ableQuestions.reduce((sum, q) => sum + (answers[q.id] || 0), 0);

    const readyPercent = (readyScore / (readyQuestions.length * 5)) * 100;
    const willingPercent = (willingScore / (willingQuestions.length * 5)) * 100;
    const ablePercent = (ableScore / (ableQuestions.length * 5)) * 100;
    const overallPercent = (readyPercent + willingPercent + ablePercent) / 3;

    return {
      ready: readyPercent,
      willing: willingPercent,
      able: ablePercent,
      overall: overallPercent
    };
  };

  const getScoreLevel = (score: number): { label: string; color: string } => {
    if (score >= 80) return { label: "Excellent", color: "text-green-400" };
    if (score >= 60) return { label: "Good", color: "text-blue-400" };
    if (score >= 40) return { label: "Developing", color: "text-yellow-400" };
    return { label: "Needs Focus", color: "text-orange-400" };
  };

  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const currentQ = questions[currentQuestion];
  const isAnswered = answers[currentQ?.id] !== undefined;

  if (showResults) {
    const results = calculateResults();
    const overallLevel = getScoreLevel(results.overall);

    return (
      <div className="space-y-8">
        <div className="text-center">
          <Badge className="bg-green-500/10 text-green-400 border-green-500/20 mb-4">
            Assessment Complete
          </Badge>
          <h3 className="text-3xl font-bold text-white mb-4">Your Leadership Readiness Profile</h3>
          <p className="text-xl text-slate-300 mb-2">
            Overall Score: <span className={`font-bold ${overallLevel.color}`}>{Math.round(results.overall)}%</span>
          </p>
          <p className={`text-lg ${overallLevel.color} font-semibold`}>{overallLevel.label}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <Card className="bg-slate-800/50 border-orange-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <span className="text-2xl">🔧</span>
                Ready
              </CardTitle>
              <CardDescription className="text-slate-300">Leadership Capacity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Score</span>
                  <span className={`font-bold ${getScoreLevel(results.ready).color}`}>
                    {Math.round(results.ready)}%
                  </span>
                </div>
                <Progress value={results.ready} className="h-3" />
                <p className={`text-sm font-semibold ${getScoreLevel(results.ready).color}`}>
                  {getScoreLevel(results.ready).label}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-blue-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <span className="text-2xl">💪</span>
                Willing
              </CardTitle>
              <CardDescription className="text-slate-300">Leadership Self-Efficacy</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Score</span>
                  <span className={`font-bold ${getScoreLevel(results.willing).color}`}>
                    {Math.round(results.willing)}%
                  </span>
                </div>
                <Progress value={results.willing} className="h-3" />
                <p className={`text-sm font-semibold ${getScoreLevel(results.willing).color}`}>
                  {getScoreLevel(results.willing).label}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-slate-800/50 border-green-500/30">
            <CardHeader>
              <CardTitle className="text-white flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                Able
              </CardTitle>
              <CardDescription className="text-slate-300">Motivation to Lead</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Score</span>
                  <span className={`font-bold ${getScoreLevel(results.able).color}`}>
                    {Math.round(results.able)}%
                  </span>
                </div>
                <Progress value={results.able} className="h-3" />
                <p className={`text-sm font-semibold ${getScoreLevel(results.able).color}`}>
                  {getScoreLevel(results.able).label}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-cyan-500/20">
          <CardHeader>
            <CardTitle className="text-white">Recommendations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {results.ready < 60 && (
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold">Develop Leadership Capacity</p>
                  <p className="text-slate-300 text-sm">
                    Focus on building transformational leadership skills, strategic thinking, and cross-functional communication.
                  </p>
                </div>
              </div>
            )}
            {results.willing < 60 && (
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold">Build Self-Efficacy</p>
                  <p className="text-slate-300 text-sm">
                    Work on building confidence through small wins, mentorship, and continuous learning opportunities.
                  </p>
                </div>
              </div>
            )}
            {results.able < 60 && (
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold">Strengthen Motivation</p>
                  <p className="text-slate-300 text-sm">
                    Connect your leadership role to your personal values and the broader organizational mission.
                  </p>
                </div>
              </div>
            )}
            {results.overall >= 60 && (
              <div className="flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 text-cyan-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-white font-semibold">Continue Growing</p>
                  <p className="text-slate-300 text-sm">
                    You're on the right track! Focus on scaling your impact and mentoring others to develop their leadership potential.
                  </p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="text-center">
          <Button onClick={handleReset} variant="outline" className="border-slate-700 text-slate-300 hover:bg-slate-800">
            <RotateCcw className="mr-2 h-4 w-4" />
            Retake Assessment
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <div className="flex justify-between items-center text-sm text-slate-400">
          <span>Question {currentQuestion + 1} of {questions.length}</span>
          <span>{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      <Card className="bg-slate-800/50 border-slate-700">
        <CardHeader>
          <Badge className={`w-fit mb-2 ${
            currentQ.category === "ready" ? "bg-orange-500/10 text-orange-400 border-orange-500/20" :
            currentQ.category === "willing" ? "bg-blue-500/10 text-blue-400 border-blue-500/20" :
            "bg-green-500/10 text-green-400 border-green-500/20"
          }`}>
            {currentQ.category === "ready" ? "Ready - Leadership Capacity" :
             currentQ.category === "willing" ? "Willing - Leadership Self-Efficacy" :
             "Able - Motivation to Lead"}
          </Badge>
          <CardTitle className="text-white text-xl">{currentQ.question}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {currentQ.options.map((option) => (
            <button
              key={option.value}
              onClick={() => handleAnswer(currentQ.id, option.value)}
              className={`w-full p-4 rounded-lg border-2 transition-all text-left ${
                answers[currentQ.id] === option.value
                  ? "border-cyan-500 bg-cyan-500/10 text-white"
                  : "border-slate-700 bg-slate-900/50 text-slate-300 hover:border-slate-600 hover:bg-slate-800/50"
              }`}
            >
              <div className="flex items-center justify-between">
                <span>{option.label}</span>
                {answers[currentQ.id] === option.value && (
                  <CheckCircle2 className="h-5 w-5 text-cyan-400" />
                )}
              </div>
            </button>
          ))}
        </CardContent>
      </Card>

      <div className="flex justify-between">
        <Button
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
          variant="outline"
          className="border-slate-700 text-slate-300 hover:bg-slate-800"
        >
          <ArrowLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>
        <Button
          onClick={handleNext}
          disabled={!isAnswered}
          className="bg-cyan-500 hover:bg-cyan-600 text-slate-950"
        >
          {currentQuestion === questions.length - 1 ? "View Results" : "Next"}
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
