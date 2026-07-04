import { useState } from "react";
import { CuretteInfo } from "../types";
import { Info, HelpCircle, CheckCircle2, RotateCcw, AlertTriangle } from "lucide-react";
import { motion } from "motion/react";

const CURETTES_DATA: CuretteInfo[] = [
  {
    id: "g12",
    number: "Gracey 1/2",
    name: "Anterior Curette",
    applicationZone: "Anteriors (All surfaces - Incisors & Canines)",
    color: "from-blue-500 to-cyan-500",
    details: "Designed with a straight, rigid shank for scaling anterior teeth. Ideal for subgingival scaling and root planing.",
    scalingAngle: "70° to 80° to the tooth surface (Lower edge of blade is cutting edge).",
    strokes: "Pull stroke, short, overlapping, vertical.",
  },
  {
    id: "g34",
    number: "Gracey 3/4",
    name: "Anterior Curette (Steeper Shank)",
    applicationZone: "Anteriors (All surfaces, specialized for tight access)",
    color: "from-cyan-500 to-teal-500",
    details: "Features a slightly more angled shank than Gracey 1/2 to facilitate adaptation in deep periodontal pockets of front teeth.",
    scalingAngle: "70° offset blade, perpendicular terminal shank.",
    strokes: "Vertical pull stroke.",
  },
  {
    id: "g56",
    number: "Gracey 5/6",
    name: "Anterior & Premolar Curette",
    applicationZone: "Anteriors and Premolars (All surfaces)",
    color: "from-teal-500 to-emerald-500",
    details: "A highly versatile instrument with a medium-length straight shank. Extends reach from anterior segments to bicuspids.",
    scalingAngle: "70° working angle, adapted with parallel terminal shank.",
    strokes: "Vertical and oblique pull strokes.",
  },
  {
    id: "g78",
    number: "Gracey 7/8",
    name: "Posterior Facial/Lingual Curette",
    applicationZone: "Posteriors (Facial/Buccal and Lingual surfaces)",
    color: "from-emerald-500 to-green-500",
    details: "Features a highly curved, flexible shank. Used to navigate buccal and palatal/lingual curvatures of molars and premolars.",
    scalingAngle: "70° working angle. Terminal shank must be parallel to the long axis of the tooth.",
    strokes: "Horizontal or oblique pull strokes.",
  },
  {
    id: "g910",
    number: "Gracey 9/10",
    name: "Posterior Facial/Lingual (Extended Angle)",
    applicationZone: "Posteriors (Facial/Buccal and Lingual, deep line angles)",
    color: "from-yellow-500 to-orange-500",
    details: "Features a more pronounced angle in the shank than the 7/8, making it ideal for deep buccal furcations and line angles of molars.",
    scalingAngle: "70° working angle.",
    strokes: "Pull strokes, short and controlled.",
  },
  {
    id: "g1112",
    number: "Gracey 11/12",
    name: "Posterior Mesial Curette",
    applicationZone: "Posteriors (Mesial surfaces only)",
    color: "from-orange-500 to-rose-500",
    details: "Designed with a multi-angled shank to reach mesial surfaces of posterior teeth (molars and premolars). One of the most frequently questioned curettes in NEET MDS.",
    scalingAngle: "70° working angle. Offset blade faces inward.",
    strokes: "Oblique and vertical pull strokes.",
  },
  {
    id: "g1314",
    number: "Gracey 13/14",
    name: "Posterior Distal Curette",
    applicationZone: "Posteriors (Distal surfaces only)",
    color: "from-rose-500 to-purple-500",
    details: "Features a highly curved double-bend shank. Specially engineered to reach around the distal surfaces of the farthest molars.",
    scalingAngle: "70° working angle. Offset blade faces outward.",
    strokes: "Vertical pull strokes.",
  },
  {
    id: "g1516",
    number: "Gracey 15/16",
    name: "Modified Mesial Curette",
    applicationZone: "Posteriors (Mesial surfaces, deep pockets/tight access)",
    color: "from-purple-500 to-indigo-500",
    details: "Combines a Gracey 13/14 shank design with a Gracey 11/12 blade configuration. Provides superior access to mesial surfaces of molars with difficult alignment.",
    scalingAngle: "70° working angle. More rigid shank.",
    strokes: "Short, rigid pull strokes.",
  },
  {
    id: "g1718",
    number: "Gracey 17/18",
    name: "Modified Distal Curette",
    applicationZone: "Posteriors (Distal surfaces, extremely deep pocket navigation)",
    color: "from-indigo-500 to-blue-500",
    details: "Features an exaggerated 13/14 shank angle with shorter blades. Improves molar distal clearance, avoiding contact with opposing arches.",
    scalingAngle: "70° working angle.",
    strokes: "Vertical pull strokes.",
  }
];

const QUICK_QUIZ = [
  {
    q: "Which Gracey curette is specifically indicated for scaling the mesial surfaces of molars?",
    options: ["Gracey 13/14", "Gracey 11/12", "Gracey 7/8", "Gracey 5/6"],
    correct: 1,
    explanation: "Gracey 11/12 (and its modification 15/16) is specifically designed for the mesial surfaces of posterior teeth."
  },
  {
    q: "What is the optimal angle between the face of a Gracey curette blade and the tooth surface during active scaling?",
    options: ["45 to 60 degrees", "60 to 70 degrees", "70 to 80 degrees", "90 degrees"],
    correct: 2,
    explanation: "The optimal working angle for scaling is 70-80 degrees. Inserting angle is 0 degrees (closed blade)."
  },
  {
    q: "Which surface of the Gracey curette blade is honed to create a cutting edge?",
    options: ["The upper edge only", "The lower edge only", "Both lateral edges", "The entire tip circumscription"],
    correct: 1,
    explanation: "Gracey curettes are site-specific and half-specific, meaning they have an offset blade of 70 degrees where only the lower edge is the active cutting edge."
  }
];

export default function CuretteGuide() {
  const [selectedCurette, setSelectedCurette] = useState<CuretteInfo>(CURETTES_DATA[0]);
  const [activeZone, setActiveZone] = useState<string>("anteriors");
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);

  const handleCuretteSelect = (curette: CuretteInfo) => {
    setSelectedCurette(curette);
    // Auto map zone based on curette
    if (curette.id === "g12" || curette.id === "g34" || curette.id === "g56") {
      setActiveZone("anteriors");
    } else if (curette.id === "g78" || curette.id === "g910") {
      setActiveZone("buccal");
    } else if (curette.id === "g1112" || curette.id === "g1516") {
      setActiveZone("mesial");
    } else if (curette.id === "g1314" || curette.id === "g1718") {
      setActiveZone("distal");
    }
  };

  const handleZoneClick = (zone: string) => {
    setActiveZone(zone);
    // Pick first matching curette
    let matched: CuretteInfo | undefined;
    if (zone === "anteriors") {
      matched = CURETTES_DATA.find(c => c.id === "g12");
    } else if (zone === "buccal") {
      matched = CURETTES_DATA.find(c => c.id === "g78");
    } else if (zone === "mesial") {
      matched = CURETTES_DATA.find(c => c.id === "g1112");
    } else if (zone === "distal") {
      matched = CURETTES_DATA.find(c => c.id === "g1314");
    }
    if (matched) setSelectedCurette(matched);
  };

  const handleAnswerSubmit = (index: number) => {
    if (isAnswered) return;
    setSelectedAnswer(index);
    setIsAnswered(true);
    if (index === QUICK_QUIZ[quizIndex].correct) {
      setScore(s => s + 1);
    }
  };

  const handleNextQuestion = () => {
    setSelectedAnswer(null);
    setIsAnswered(false);
    if (quizIndex < QUICK_QUIZ.length - 1) {
      setQuizIndex(q => q + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div id="curette_mastery_section" className="space-y-8">
      {/* Overview Card */}
      <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-slate-100">Gracey Curette Site-Specific Mastery</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-1">
              Interactive clinical reference covering angulations, blade offset, and periodontal zoning.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-sm font-medium">
            <Info size={16} />
            <span>NEET MDS High-Yield: ~2 MCQs annually</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Side: Selectors & Arch Map */}
        <div className="lg:col-span-7 space-y-6">
          <div className="bg-white dark:bg-slate-950 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">1. Dental Arch Zoning</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Click on a anatomical sector of the jaw below to see the specific Gracey curette choice.
            </p>

            {/* Interactive Jaw / Arch representation using elegant SVG */}
            <div className="flex justify-center py-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100/80 dark:border-slate-800">
              <div className="relative w-full max-w-[400px] aspect-square flex flex-col justify-between p-4">
                {/* Visual Dental Arch SVG */}
                <svg viewBox="0 0 200 200" className="w-full h-full select-none">
                  {/* Outer Arch Guide */}
                  <path
                    d="M 20,160 A 80,80 0 0,1 180,160"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="8"
                    strokeLinecap="round"
                    className="dark:stroke-slate-800"
                  />

                  {/* Anterior Zone Button Area */}
                  <path
                    d="M 60,40 A 40,40 0 0,1 140,40"
                    fill="none"
                    stroke={activeZone === "anteriors" ? "#06b6d4" : "transparent"}
                    strokeWidth="16"
                    className="cursor-pointer transition-colors duration-200"
                    onClick={() => handleZoneClick("anteriors")}
                  />
                  
                  {/* Left Posterior Buccal / Mesial / Distal Arc */}
                  <path
                    d="M 25,120 A 70,70 0 0,1 55,50"
                    fill="none"
                    stroke={activeZone === "mesial" ? "#f97316" : activeZone === "buccal" ? "#10b981" : "transparent"}
                    strokeWidth="16"
                    className="cursor-pointer transition-colors duration-200"
                    onClick={() => handleZoneClick("mesial")}
                  />

                  {/* Right Posterior Buccal / Distal Arc */}
                  <path
                    d="M 145,50 A 70,70 0 0,1 175,120"
                    fill="none"
                    stroke={activeZone === "distal" ? "#ec4899" : "transparent"}
                    strokeWidth="16"
                    className="cursor-pointer transition-colors duration-200"
                    onClick={() => handleZoneClick("distal")}
                  />

                  {/* Teeth dots representing anteriors */}
                  <g className="cursor-pointer" onClick={() => handleZoneClick("anteriors")}>
                    <circle cx="100" cy="20" r="7" fill={activeZone === "anteriors" ? "#06b6d4" : "#94a3b8"} />
                    <circle cx="82" cy="24" r="6" fill={activeZone === "anteriors" ? "#06b6d4" : "#cbd5e1"} />
                    <circle cx="118" cy="24" r="6" fill={activeZone === "anteriors" ? "#06b6d4" : "#cbd5e1"} />
                    <circle cx="66" cy="33" r="6.5" fill={activeZone === "anteriors" ? "#06b6d4" : "#cbd5e1"} />
                    <circle cx="134" cy="33" r="6.5" fill={activeZone === "anteriors" ? "#06b6d4" : "#cbd5e1"} />
                    <text x="100" y="45" textAnchor="middle" className="text-[10px] font-sans font-bold fill-slate-700 dark:fill-slate-300">Anteriors</text>
                  </g>

                  {/* Left Posterior Teeth (Molars/Premolars) */}
                  <g className="cursor-pointer" onClick={() => handleZoneClick("mesial")}>
                    <rect x="35" y="65" width="12" height="12" rx="3" fill={activeZone === "mesial" ? "#f97316" : "#94a3b8"} />
                    <rect x="25" y="85" width="14" height="14" rx="4" fill={activeZone === "mesial" ? "#f97316" : "#cbd5e1"} />
                    <rect x="18" y="110" width="15" height="15" rx="4" fill={activeZone === "mesial" ? "#f97316" : "#cbd5e1"} />
                    <text x="52" y="95" textAnchor="start" className="text-[10px] font-sans font-bold fill-slate-700 dark:fill-slate-300">Mesial / Premolars</text>
                  </g>

                  {/* Right Posterior Teeth */}
                  <g className="cursor-pointer" onClick={() => handleZoneClick("distal")}>
                    <rect x="153" y="65" width="12" height="12" rx="3" fill={activeZone === "distal" ? "#ec4899" : "#94a3b8"} />
                    <rect x="161" y="85" width="14" height="14" rx="4" fill={activeZone === "distal" ? "#ec4899" : "#cbd5e1"} />
                    <rect x="167" y="110" width="15" height="15" rx="4" fill={activeZone === "distal" ? "#ec4899" : "#cbd5e1"} />
                    <text x="148" y="95" textAnchor="end" className="text-[10px] font-sans font-bold fill-slate-700 dark:fill-slate-300">Distal Surfaces</text>
                  </g>

                  {/* Bottom Buccal label */}
                  <g className="cursor-pointer" onClick={() => handleZoneClick("buccal")}>
                    <path d="M 50,150 Q 100,180 150,150" fill="none" stroke={activeZone === "buccal" ? "#10b981" : "#cbd5e1"} strokeWidth="6" />
                    <text x="100" y="165" textAnchor="middle" className="text-[10px] font-sans font-bold fill-slate-700 dark:fill-slate-300">Buccal / Lingual Arc</text>
                  </g>
                </svg>

                {/* Legend floating labels */}
                <div className="absolute top-2 left-2 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 inline-block"></span>
                    <span>Anteriors</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
                    <span>Buccal / Lingual</span>
                  </div>
                </div>

                <div className="absolute top-2 right-2 flex flex-col gap-1">
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block"></span>
                    <span>Mesial Aspect</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span>
                    <span>Distal Aspect</span>
                  </div>
                </div>
              </div>
            </div>

            {/* List of site specific instruments */}
            <div>
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-300 mb-3">2. Select Gracey Model:</h4>
              <div className="grid grid-cols-3 gap-2.5">
                {CURETTES_DATA.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleCuretteSelect(c)}
                    className={`px-3 py-2.5 rounded-xl border text-xs font-semibold text-center transition-all cursor-pointer ${
                      selectedCurette.id === c.id
                        ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-500/20"
                        : "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80"
                    }`}
                  >
                    {c.number}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Selected Instrument Spec Sheet */}
        <div className="lg:col-span-5 space-y-6">
          <motion.div
            key={selectedCurette.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden"
          >
            {/* Header with color gradient matching the type */}
            <div className={`p-6 bg-gradient-to-r ${selectedCurette.color} text-white`}>
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs bg-white/20 px-2 py-0.5 rounded-full font-mono uppercase tracking-wider font-semibold">
                    {selectedCurette.name}
                  </span>
                  <h3 className="text-2xl font-bold mt-1.5">{selectedCurette.number}</h3>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-5">
              {/* Target Zone */}
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                  Recommended Site
                </span>
                <p className="text-slate-800 dark:text-slate-200 font-semibold text-sm mt-1">
                  {selectedCurette.applicationZone}
                </p>
              </div>

              <hr className="border-slate-100 dark:border-slate-800/60" />

              {/* Description */}
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500 block">
                  Design & Biomechanics
                </span>
                <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed mt-1">
                  {selectedCurette.details}
                </p>
              </div>

              <hr className="border-slate-100 dark:border-slate-800/60" />

              {/* Working angles */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-100/80 dark:border-slate-800">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-blue-500 dark:text-blue-400 block">
                    Adaptation Angle
                  </span>
                  <p className="text-slate-800 dark:text-slate-200 font-bold text-xs mt-1">
                    {selectedCurette.scalingAngle}
                  </p>
                </div>

                <div className="bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-100/80 dark:border-slate-800">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-500 dark:text-teal-400 block">
                    Stroke Direction
                  </span>
                  <p className="text-slate-800 dark:text-slate-200 font-bold text-xs mt-1">
                    {selectedCurette.strokes}
                  </p>
                </div>
              </div>

              {/* NEET High-yield checklist */}
              <div className="bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/40 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-blue-800 dark:text-blue-300 text-xs font-bold uppercase tracking-wider">
                  <AlertTriangle size={14} className="text-blue-600 dark:text-blue-400" />
                  <span>CuretteIQ Clinical Pro Tip</span>
                </div>
                <ul className="text-xs text-slate-600 dark:text-slate-300 list-disc pl-4 space-y-1">
                  <li>Blade is offset at 70° relative to the shank - this is a unique trait of area-specific curettes.</li>
                  <li>Only the <strong>larger outer curvature</strong> is sharpened (the working cutting edge).</li>
                  <li>The blade tilts at 70° when the terminal shank is held perfectly parallel to the tooth.</li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Micro Quiz Card */}
          <div className="bg-white dark:bg-slate-950 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="text-blue-600 dark:text-blue-400" size={20} />
              <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Instrumentation Practice</h3>
            </div>

            {!quizFinished ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-xs text-slate-500 dark:text-slate-400">
                  <span>Question {quizIndex + 1} of {QUICK_QUIZ.length}</span>
                  <span className="font-semibold text-blue-600 dark:text-blue-400">Score: {score}/{QUICK_QUIZ.length}</span>
                </div>

                <p className="text-sm font-semibold text-slate-800 dark:text-slate-100 leading-relaxed">
                  {QUICK_QUIZ[quizIndex].q}
                </p>

                <div className="space-y-2">
                  {QUICK_QUIZ[quizIndex].options.map((option, idx) => {
                    const isSelected = selectedAnswer === idx;
                    const isCorrect = QUICK_QUIZ[quizIndex].correct === idx;
                    let btnStyle = "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300";
                    
                    if (isAnswered) {
                      if (isCorrect) {
                        btnStyle = "bg-emerald-500 border-emerald-500 text-white";
                      } else if (isSelected) {
                        btnStyle = "bg-rose-500 border-rose-500 text-white";
                      } else {
                        btnStyle = "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-400 opacity-60";
                      }
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswered}
                        onClick={() => handleAnswerSubmit(idx)}
                        className={`w-full text-left p-3 rounded-xl border text-xs font-medium transition-all flex items-center justify-between cursor-pointer ${btnStyle}`}
                      >
                        <span>{option}</span>
                        {isAnswered && isCorrect && <CheckCircle2 size={14} className="text-white" />}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="space-y-3 bg-slate-50 dark:bg-slate-900/60 p-4.5 rounded-xl border border-slate-100/80 dark:border-slate-800 animate-fadeIn">
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      <strong>Rationale:</strong> {QUICK_QUIZ[quizIndex].explanation}
                    </p>
                    <button
                      onClick={handleNextQuestion}
                      className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs rounded-lg transition-colors cursor-pointer"
                    >
                      {quizIndex === QUICK_QUIZ.length - 1 ? "Finish Quiz" : "Next Question"}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-16 h-16 bg-blue-50 dark:bg-blue-950/40 rounded-full flex items-center justify-center mx-auto text-blue-600 dark:text-blue-400 font-bold text-xl">
                  {score}/{QUICK_QUIZ.length}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 dark:text-slate-100">Review Completed!</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {score === QUICK_QUIZ.length ? "Incredible work! You are a master of Periodontics." : "Review the parameters above and try again!"}
                  </p>
                </div>
                <button
                  onClick={resetQuiz}
                  className="inline-flex items-center gap-1.5 px-4 py-2 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-900 cursor-pointer"
                >
                  <RotateCcw size={14} />
                  <span>Retry Quiz</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
