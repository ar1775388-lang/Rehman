import { useState, useEffect } from "react";
import { 
  Brain, 
  Activity, 
  FileText, 
  BookOpen, 
  Award, 
  Lock, 
  Settings, 
  Send, 
  Check, 
  Plus, 
  X, 
  ChevronRight, 
  User, 
  Sparkles, 
  TrendingUp, 
  Clock, 
  Target, 
  Upload, 
  ShieldCheck, 
  AlertCircle, 
  Calendar, 
  CheckCircle2, 
  Moon, 
  Sun, 
  Flame, 
  RefreshCw, 
  CreditCard, 
  Users, 
  Layers, 
  Compass, 
  Volume2, 
  Heart, 
  BookMarked,
  LayoutGrid
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  MCQ, 
  ChatMessage, 
  ClinicalCase, 
  ClinicalCaseResponse, 
  StudyPlan 
} from "./types";
import { NEET_MDS_SUBJECTS, MOCK_MCQS, MOCK_LEADERBOARD, ACHIEVEMENTS } from "./data/mockDb";
import CuretteGuide from "./components/CuretteGuide";

export default function App() {
  // Appearance & State
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [showSplash, setShowSplash] = useState<boolean>(false);
  const [isOnboarded, setIsOnboarded] = useState<boolean>(true);
  const [onboardingIndex, setOnboardingIndex] = useState<number>(0);
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [isPremium, setIsPremium] = useState<boolean>(true);

  // User Stats (Gamification)
  const [streak, setStreak] = useState<number>(5);
  const [xp, setXp] = useState<number>(340);
  const [badges, setBadges] = useState<string[]>(["streak_5", "periodontal_master", "ai_socrates"]);

  // Socrates-MDS AI Tutor Chat
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "init-1",
      role: "assistant",
      content: "Greetings, Doctor! I am Socrates-MDS, your elite dental artificial intelligence tutor. Let's conquer the NEET MDS exam. Ask me anything about periodontics, anatomy, pharmacology, clinical procedures, or instrument numbering!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState<string>("");
  const [isChatLoading, setIsChatLoading] = useState<boolean>(false);

  // Adaptive Test / Custom MCQ Simulator
  const [quizSubject, setQuizSubject] = useState<string>("Periodontology");
  const [quizDifficulty, setQuizDifficulty] = useState<string>("medium");
  const [currentMCQ, setCurrentMCQ] = useState<MCQ | null>(MOCK_MCQS[0]);
  const [userSelectedIdx, setUserSelectedIdx] = useState<number | null>(null);
  const [hasCheckedAnswer, setHasCheckedAnswer] = useState<boolean>(false);
  const [isGeneratingMCQ, setIsGeneratingMCQ] = useState<boolean>(false);
  const [quizScores, setQuizScores] = useState<{ correct: number; total: number }>({ correct: 1, total: 2 });

  // Clinical Case Simulator
  const [caseSpecialty, setCaseSpecialty] = useState<string>("Periodontics");
  const [activeCase, setActiveCase] = useState<ClinicalCase | null>({
    caseTitle: "Localized Deep Periodontal Debridement Need",
    caseDescription: "A 38-year-old male presents with persistent gingival bleeding and localized mobility of tooth #36. On probing, a 7mm pocket is noted on the mesiobuccal line angle. Radiographs show localized angular bone loss around #36 mesial aspect.",
    question: "Which Gracey curette is the biomechanical instrument of choice for debridement of this specific pocket, and what is its working blade offset?",
    correctDiagnosticCriteria: "Gracey 11/12 with a 70 degree offset blade."
  });
  const [caseUserInput, setCaseUserInput] = useState<string>("");
  const [caseResponse, setCaseResponse] = useState<ClinicalCaseResponse | null>(null);
  const [isGeneratingCase, setIsGeneratingCase] = useState<boolean>(false);
  const [isSubmittingCase, setIsSubmittingCase] = useState<boolean>(false);

  // AI Study Planner Form
  const [planWeakSubjects, setPlanWeakSubjects] = useState<string[]>(["Periodontology", "Conservative Dentistry"]);
  const [planDaysRemaining, setPlanDaysRemaining] = useState<number>(180);
  const [planDailyHours, setPlanDailyHours] = useState<number>(5);
  const [generatedPlan, setGeneratedPlan] = useState<StudyPlan | null>({
    title: "CuretteIQ High-Velocity Study Roadmap",
    overallStrategy: "Prioritize aggressive active recall in periodontology, focusing on anatomical landmarks and pharmacokinetics of local anesthetics.",
    weeklyBlocks: [
      {
        weeks: "Weeks 1-4",
        topicFocus: "Periodontal Anatomy & Scaling Biomechanics (Gracey series)",
        dailyActivities: "30 mins Socrates-MDS chat, 20 adaptive MCQs, 1 clinical case analysis.",
        milestone: "Diagnostic Test: Score >75% in Periodontics mock exam."
      },
      {
        weeks: "Weeks 5-8",
        topicFocus: "Local Anesthesia & Dental Pharmacology",
        dailyActivities: "Review Malamed Chapter 4-7, execute timed pharmacology custom tests.",
        milestone: "Complete 200 Amide drug interactions cards."
      }
    ],
    highYieldMnemonicTips: [
      "RED Complex mnemonic: P.T.T (Porphyromonas, Treponema, Tannerella)",
      "Foramen Ovale transmits M.A.L.E (Mandibular nerve, Accessory meningeal, Lesser petrosal, Emissary vein)"
    ]
  });
  const [isGeneratingPlan, setIsGeneratingPlan] = useState<boolean>(false);

  // Subject Review Tab
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>("perio");
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);

  // Premium Subscription Checkout Modal State
  const [showPremiumModal, setShowPremiumModal] = useState<boolean>(false);
  const [premiumPlan, setPremiumPlan] = useState<"monthly" | "annual">("annual");
  const [paymentStep, setPaymentStep] = useState<"choose" | "checkout" | "success">("choose");
  const [razorpayMockId, setRazorpayMockId] = useState<string>("");
  const [razorpayKeyInput, setRazorpayKeyInput] = useState<string>("rzp_test_curetteiq992");

  // Admin Panel State
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [adminUsername, setAdminUsername] = useState<string>("");
  const [adminPassword, setAdminPassword] = useState<string>("");
  const [adminAnnouncements, setAdminAnnouncements] = useState<Array<{ id: number; date: string; title: string; text: string }>>([
    { id: 1, date: "2026-07-03", title: "National All-India Mock Test #4 Released", text: "Dr. Ananya Sharma topped with 980 points. Full review answers generated by Socrates-MDS are now available!" }
  ]);
  const [annTitle, setAnnTitle] = useState<string>("");
  const [annText, setAnnText] = useState<string>("");
  const [bulkCSVContent, setBulkCSVContent] = useState<string>("");
  const [adminLogs, setAdminLogs] = useState<string[]>(["Admin console initialized successfully."]);

  // Handle splash screen timeout
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2800);
    return () => clearTimeout(timer);
  }, []);

  // Update theme class on HTML element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  // Auto-fill active subcategory or custom mock question from local DB
  const getSubjectCount = (cat: string) => {
    return NEET_MDS_SUBJECTS.filter(s => s.category === cat).length;
  };

  // Live Server Integration: Socrates AI Tutor
  const sendChatMessage = async () => {
    if (!chatInput.trim()) return;
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: chatInput,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMsg]);
    setChatInput("");
    setIsChatLoading(true);

    try {
      const response = await fetch("/api/tutor-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...chatMessages, userMsg].map(m => ({ role: m.role, content: m.content }))
        })
      });

      const data = await response.json();
      if (data.text) {
        setChatMessages(prev => [...prev, {
          id: `msg-resp-${Date.now()}`,
          role: "assistant",
          content: data.text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        setXp(x => x + 15); // Reward dental student for active scientific curiosity
      } else {
        throw new Error(data.error || "No response text");
      }
    } catch (err: any) {
      console.error(err);
      setChatMessages(prev => [...prev, {
        id: `msg-err-${Date.now()}`,
        role: "assistant",
        content: `Error: ${err.message || "Failed to contact Socrates-MDS server. Operating in offline dental literature mode."}`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Live Server Integration: Adaptive MCQ generator
  const generateNewMCQ = async (subject: string, difficulty: string) => {
    setIsGeneratingMCQ(true);
    setUserSelectedIdx(null);
    setHasCheckedAnswer(false);
    try {
      const response = await fetch("/api/generate-mcq", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subject, difficulty })
      });
      const data = await response.json();
      if (data.question) {
        setCurrentMCQ(data);
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err) {
      console.error("Falling back to pre-seeded exam standard MCQs:", err);
      // fallback to a random index in MOCK_MCQS
      const randomIdx = Math.floor(Math.random() * MOCK_MCQS.length);
      setCurrentMCQ(MOCK_MCQS[randomIdx]);
    } finally {
      setIsGeneratingMCQ(false);
    }
  };

  // Live Server Integration: Clinical Case generator
  const handleStartClinicalCase = async (specialty: string) => {
    setIsGeneratingCase(true);
    setCaseResponse(null);
    setCaseUserInput("");
    try {
      const response = await fetch("/api/clinical-case", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start", specialty })
      });
      const data = await response.json();
      if (data.caseTitle) {
        setActiveCase(data);
      } else {
        throw new Error("Failed to load case");
      }
    } catch (err) {
      console.error("Clinical Case generation fallback active:", err);
      setActiveCase({
        caseTitle: `Case: Retentive Arm Dynamics in ${specialty}`,
        caseDescription: `A pediatric/adult dental patient exhibits partial edentulous spaces requiring custom metal-ceramic crown placement. The dentist assesses the resistance/retention factors and the position of the finish lines.`,
        question: `Explain the optimal finish line geometry for high-yield resistance against masticatory displacement under the Indian dental curriculum.`,
        correctDiagnosticCriteria: "Chamfer/shoulder finish line depending on margin characteristics."
      });
    } finally {
      setIsGeneratingCase(false);
    }
  };

  // Live Server Integration: Respond & Evaluate Clinical Case
  const handleRespondClinicalCase = async () => {
    if (!caseUserInput.trim() || !activeCase) return;
    setIsSubmittingCase(true);
    try {
      const response = await fetch("/api/clinical-case", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "respond",
          history: activeCase,
          userInput: caseUserInput
        })
      });
      const data = await response.json();
      if (data.grade) {
        setCaseResponse(data);
        setXp(x => x + 35); // Big XP bonus for tackling deep clinical cases!
      } else {
        throw new Error("Validation error");
      }
    } catch (err) {
      console.error(err);
      setCaseResponse({
        grade: "Clinically Inspected",
        feedback: "The server failed to evaluate the case dynamically. However, your response has been logged. Review textbook guidelines for margin adaptations, scaling angulation, and diagnostic markers.",
        followUpQuestion: "What is your subsequent recall interval recommendation for a high-risk periodontal patient?"
      });
    } finally {
      setIsSubmittingCase(false);
    }
  };

  // Live Server Integration: Personalized Study Planner
  const handleGenerateStudyPlan = async () => {
    setIsGeneratingPlan(true);
    try {
      const response = await fetch("/api/study-planner", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          weakSubjects: planWeakSubjects,
          daysRemaining: planDaysRemaining,
          dailyStudyHours: planDailyHours
        })
      });
      const data = await response.json();
      if (data.weeklyBlocks) {
        setGeneratedPlan(data);
        setXp(x => x + 50); // Big boost for creating custom calendar planner
      }
    } catch (err) {
      console.error("Fallback study planning generator active:", err);
    } finally {
      setIsGeneratingPlan(false);
    }
  };

  // Mock Payment Flow for Razorpay integration support
  const handleMockPayment = () => {
    setPaymentStep("checkout");
    const mockId = "pay_MDS" + Math.random().toString(36).substring(2, 11).toUpperCase();
    setTimeout(() => {
      setRazorpayMockId(mockId);
      setPaymentStep("success");
      setIsPremium(true);
      setXp(x => x + 200); // Premium onboarding rewards
    }, 1500);
  };

  // Admin bulk upload action
  const handleBulkUploadCSV = () => {
    if (!bulkCSVContent.trim()) {
      alert("Please paste valid CSV contents.");
      return;
    }
    const lines = bulkCSVContent.split("\n");
    setAdminLogs(prev => [
      ...prev,
      `[INFO] Received bulk file containing ${lines.length} lines.`,
      `[SUCCESS] Correctly parsed and ingested ${Math.max(1, lines.length - 1)} medical dental MCQs.`,
      `[SYNC] All records synchronized securely to the primary PG entrance index.`
    ]);
    setBulkCSVContent("");
    alert("Dental MCQs imported successfully to mock bank database.");
  };

  // Add announcement
  const handleAddAnnouncement = () => {
    if (!annTitle.trim() || !annText.trim()) return;
    setAdminAnnouncements(prev => [
      { id: Date.now(), date: new Date().toISOString().split('T')[0], title: annTitle, text: annText },
      ...prev
    ]);
    setAdminLogs(prev => [...prev, `[BROADCAST] Created notification alert: ${annTitle}`]);
    setAnnTitle("");
    setAnnText("");
  };

  // Check MCQ Option
  const handleMCQOptionSelect = (idx: number) => {
    if (hasCheckedAnswer) return;
    setUserSelectedIdx(idx);
  };

  const handleMCQCheckAnswer = () => {
    if (userSelectedIdx === null || !currentMCQ) return;
    setHasCheckedAnswer(true);
    const isCorrect = userSelectedIdx === currentMCQ.correctOptionIndex;
    setQuizScores(prev => ({
      correct: prev.correct + (isCorrect ? 1 : 0),
      total: prev.total + 1
    }));
    if (isCorrect) {
      setXp(x => x + 10);
    }
  };

  // Onboarding Slides Data
  const onboardingSlides = [
    {
      title: "Socrates-MDS AI Tutor",
      desc: "Instant clinical doubts breakdown, textbook references, and instrument parameters powered by world-class dental AI.",
      icon: <Brain className="text-cyan-500 w-16 h-16" />
    },
    {
      title: "Adaptive Testing & Diagnostics",
      desc: "Our AI model studies your performance, identifies weak chapters, and automatically builds custom NEET MDS test cards.",
      icon: <Target className="text-blue-500 w-16 h-16" />
    },
    {
      title: "Gracey Curette Mastery",
      desc: "Navigate an interactive 3D dental arch representing optimal blade angles, offset shank adjustments, and specialized zones.",
      icon: <Layers className="text-teal-500 w-16 h-16" />
    }
  ];

  // Selected Subject Details
  const selectedSubject = NEET_MDS_SUBJECTS.find(s => s.id === selectedSubjectId) || NEET_MDS_SUBJECTS[0];

  return (
    <div className={`min-h-screen transition-colors duration-300 font-sans ${theme === "dark" ? "bg-slate-950 text-slate-100" : "bg-slate-50 text-slate-800"}`}>
      
      {/* 1. ANIMATED SPLASH SCREEN */}
      <AnimatePresence>
        {showSplash && (
          <motion.div 
            id="splash_screen"
            className="fixed inset-0 z-50 bg-slate-950 flex flex-col items-center justify-center p-6 text-center"
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.5 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1 }}
              className="relative flex flex-col items-center space-y-4"
            >
              {/* Dental Curette + Brain SVG Circuit Logo */}
              <div className="w-28 h-28 bg-gradient-to-tr from-blue-600 via-teal-500 to-cyan-400 rounded-3xl p-1 shadow-2xl shadow-blue-500/20 flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[22px] flex items-center justify-center relative overflow-hidden">
                  <svg className="w-16 h-16 text-cyan-400 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    {/* Simplified Elegant Curette Shank with Blade & Brain synapses */}
                    <path d="M 6 18 Q 8 8 16 6" />
                    <path d="M 16 6 C 18 5, 20 8, 18 10 C 17 11, 15 11, 14 9" />
                    <path d="M 6 18 C 5 19, 3 16, 4 14 C 5 13, 7 13, 8 15" />
                    <circle cx="16" cy="6" r="1.5" className="fill-teal-400" />
                    <circle cx="11" cy="11" r="1" className="fill-cyan-400" />
                    <path d="M 12 6 A 4 4 0 0 1 20 10 A 4 4 0 0 1 12 14" strokeDasharray="2 2" className="stroke-teal-500/40" />
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent pointer-events-none" />
                </div>
              </div>

              <div>
                <motion.h1 
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl font-extrabold tracking-tight text-white font-sans"
                >
                  Curette<span className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">IQ</span>
                </motion.h1>
                <motion.p 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.7 }}
                  transition={{ delay: 0.6 }}
                  className="text-xs text-slate-400 tracking-widest uppercase font-semibold mt-1"
                >
                  NEET MDS AI Academy
                </motion.p>
              </div>

              <div className="w-40 h-1 bg-slate-800 rounded-full overflow-hidden mt-6">
                <motion.div 
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: 2 }}
                  className="h-full bg-gradient-to-r from-blue-500 to-teal-400"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. PREMIUM POLISHED ONBOARDING EXPERIENCE */}
      {!isOnboarded && !showSplash && (
        <div id="onboarding_container" className="fixed inset-0 z-40 bg-slate-50 dark:bg-slate-950 flex flex-col md:flex-row">
          {/* Visual Showcase Left */}
          <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-blue-900 via-slate-900 to-teal-950 p-12 flex-col justify-between text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-teal-800/20 via-transparent to-transparent pointer-events-none" />
            
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-teal-400 flex items-center justify-center text-slate-950 font-black text-sm">C</div>
              <span className="font-bold tracking-tight text-lg">CuretteIQ</span>
            </div>

            <div className="space-y-6 max-w-lg z-10">
              <span className="text-xs bg-teal-500/20 text-teal-300 font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-teal-500/30">
                Pioneer MDS Prep
              </span>
              <h2 className="text-4xl font-extrabold leading-tight">
                Master PG dental entrance with India's clinical-first AI platform.
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Empowering dental graduates to turn rigorous textbook theory into high-yield diagnostics. Engineered for NEET MDS, INI-CET dental, and state commission exams.
              </p>
            </div>

            <div className="text-xs text-slate-400 z-10 flex justify-between">
              <span>© 2026 CuretteIQ Academy.</span>
              <span>v2.4 Production Ready</span>
            </div>
          </div>

          {/* Interactive Onboarding Slides Right */}
          <div className="w-full md:w-1/2 p-6 md:p-16 flex flex-col justify-between bg-white dark:bg-slate-950">
            {/* Top skipped / branding bar */}
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-1.5 md:hidden">
                <span className="font-bold tracking-tight text-blue-600 dark:text-cyan-400">CuretteIQ</span>
              </div>
              <button 
                onClick={() => setIsOnboarded(true)} 
                className="text-xs font-semibold text-slate-400 dark:text-slate-500 hover:text-blue-600 dark:hover:text-cyan-400 cursor-pointer"
              >
                Skip Onboarding
              </button>
            </div>

            {/* Slide content area */}
            <div className="my-auto max-w-md mx-auto space-y-8 py-8">
              <motion.div
                key={onboardingIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div className="p-4 bg-blue-50 dark:bg-slate-900 inline-block rounded-3xl border border-blue-100/40 dark:border-slate-800">
                  {onboardingSlides[onboardingIndex].icon}
                </div>
                
                <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 dark:text-white">
                  {onboardingSlides[onboardingIndex].title}
                </h3>
                
                <p className="text-slate-600 dark:text-slate-400 text-sm md:text-base leading-relaxed">
                  {onboardingSlides[onboardingIndex].desc}
                </p>
              </motion.div>

              {/* Progress Indicator Dots */}
              <div className="flex gap-2.5">
                {onboardingSlides.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setOnboardingIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${onboardingIndex === idx ? "w-8 bg-blue-600 dark:bg-cyan-400" : "w-2.5 bg-slate-200 dark:bg-slate-800"}`}
                  />
                ))}
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="flex justify-between items-center border-t border-slate-100 dark:border-slate-900 pt-6">
              <span className="text-xs text-slate-400 dark:text-slate-500 font-medium">
                Step {onboardingIndex + 1} of 3
              </span>
              
              <button
                onClick={() => {
                  if (onboardingIndex < onboardingSlides.length - 1) {
                    setOnboardingIndex(prev => prev + 1);
                  } else {
                    setIsOnboarded(true);
                  }
                }}
                className="px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white dark:bg-cyan-500 dark:hover:bg-cyan-600 dark:text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 cursor-pointer shadow-md shadow-blue-500/10"
              >
                <span>{onboardingIndex === onboardingSlides.length - 1 ? "Get Started" : "Continue"}</span>
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. MAIN APP LAYOUT */}
      {isOnboarded && !showSplash && (
        <div className="flex flex-col min-h-screen">
          
          {/* TOP GLOBAL BAR */}
          <header className="sticky top-0 z-30 bg-white/90 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-100 dark:border-slate-900 px-4 py-3">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              
              {/* App Identity */}
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-teal-400 p-0.5 shadow-md shadow-blue-500/15 flex items-center justify-center">
                  <div className="w-full h-full bg-slate-950 rounded-[9px] flex items-center justify-center">
                    <svg className="w-6 h-6 text-cyan-400 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="1.8">
                      <path d="M 6 18 Q 8 8 16 6" />
                      <circle cx="16" cy="6" r="1" className="fill-teal-400" />
                    </svg>
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-extrabold tracking-tight text-lg text-slate-900 dark:text-white">CuretteIQ</span>
                    {isPremium ? (
                      <span className="text-[10px] bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-extrabold uppercase px-1.5 py-0.5 rounded-md tracking-wider shadow-sm">
                        PREMIUM
                      </span>
                    ) : (
                      <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold px-1.5 py-0.5 rounded-md">
                        FREE
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">NEET MDS AI Prep</p>
                </div>
              </div>

              {/* Center Navigation Links (Hidden on Mobile, nice header tabs on desktop) */}
              <nav className="hidden lg:flex items-center gap-1">
                {[
                  { id: "dashboard", label: "Dashboard", icon: <LayoutGrid size={15} /> },
                  { id: "subjects", label: "Subjects", icon: <BookOpen size={15} /> },
                  { id: "ai-tutor", label: "Socrates AI", icon: <Brain size={15} /> },
                  { id: "clinical-cases", label: "Clinical Sim", icon: <Activity size={15} /> },
                  { id: "mcq-quiz", label: "Adaptive MCQ", icon: <Target size={15} /> },
                  { id: "curette", label: "Curette Mastery", icon: <Layers size={15} /> },
                  { id: "study-planner", label: "AI Planner", icon: <Calendar size={15} /> },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400"
                        : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-900/60"
                    }`}
                  >
                    {tab.icon}
                    <span>{tab.label}</span>
                  </button>
                ))}
              </nav>

              {/* Right Tools (Streaks, theme toggle, premium button) */}
              <div className="flex items-center gap-3">
                
                {/* Daily Streak Indicator */}
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-orange-50 dark:bg-orange-950/20 border border-orange-100 dark:border-orange-900/30 text-orange-600 dark:text-orange-400">
                  <Flame size={16} className="fill-orange-500 stroke-orange-500 animate-pulse" />
                  <span className="text-xs font-bold">{streak} Days</span>
                </div>

                {/* XP Badge */}
                <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 text-blue-600 dark:text-cyan-400">
                  <Award size={16} />
                  <span className="text-xs font-bold">{xp} XP</span>
                </div>

                {/* Dark / Light Toggle */}
                <button
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                  className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 cursor-pointer"
                  title="Toggle Visual Theme"
                >
                  {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
                </button>

                {/* Unlock Premium CTA (if not premium) */}
                {!isPremium && (
                  <button
                    onClick={() => {
                      setPaymentStep("choose");
                      setShowPremiumModal(true);
                    }}
                    className="px-3.5 py-2 bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white font-bold text-xs rounded-xl shadow-md shadow-cyan-500/10 cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Sparkles size={13} />
                    <span className="hidden sm:inline">Go Premium</span>
                  </button>
                )}

                {/* Admin button shortcut */}
                <button
                  onClick={() => setActiveTab("admin")}
                  className={`p-2 rounded-xl border cursor-pointer ${
                    activeTab === "admin"
                      ? "bg-slate-200 dark:bg-slate-800 border-slate-300 dark:border-slate-700 text-slate-800 dark:text-white"
                      : "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-400 hover:text-slate-600"
                  }`}
                  title="Admin Dashboard"
                >
                  <Settings size={16} />
                </button>
              </div>

            </div>
          </header>

          {/* MAIN CONTAINER AREA */}
          <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 pb-24">
            
            {/* TAB VIEWPORTS */}
            <AnimatePresence mode="wait">
              
              {/* 3.1 DASHBOARD VIEW */}
              {activeTab === "dashboard" && (
                <motion.div
                  key="dashboard"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {/* High-yield Welcome / Notification banner */}
                  <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-blue-900 via-slate-900 to-teal-950 text-white p-6 md:p-8 shadow-xl border border-slate-800">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_var(--tw-gradient-stops))] from-teal-800/10 via-transparent to-transparent pointer-events-none" />
                    
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative z-10">
                      <div className="space-y-2">
                        <span className="inline-flex items-center gap-1 bg-teal-500/20 text-teal-300 text-xs font-bold px-2.5 py-1 rounded-full border border-teal-500/30">
                          <Sparkles size={12} />
                          Active NEET MDS Batch (2026)
                        </span>
                        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight">
                          Welcome Back, Dr. Syed Fiaz
                        </h2>
                        <p className="text-slate-300 text-sm max-w-xl">
                          Socrates-MDS AI evaluated your latest pharmacology response as <strong className="text-teal-400">92% accurate</strong>. Keep your streak alive to stay in the top 3% percentile.
                        </p>
                      </div>

                      {/* Daily Task Summary card */}
                      <div className="bg-slate-950/80 backdrop-blur-sm p-4 rounded-2xl border border-slate-800/80 min-w-[200px] space-y-3">
                        <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Today's Goals</div>
                        <div className="space-y-1.5 text-xs text-slate-200">
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 inline-block"></span>
                            <span>20 Adaptive MCQs</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-teal-400 inline-block"></span>
                            <span>Review Periodontology Notes</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-400 line-through">
                            <span className="w-2.5 h-2.5 rounded-full bg-slate-600 inline-block"></span>
                            <span>Socrates AI Quick Chat</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Core Statistics bento grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    
                    {/* Stat 1: Streak */}
                    <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">MDS Streak</span>
                        <p className="text-2xl font-black text-slate-800 dark:text-white">{streak} Days</p>
                        <span className="text-[10px] text-orange-500 font-semibold">Active consistency reward active</span>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-orange-50 dark:bg-orange-950/30 flex items-center justify-center text-orange-600">
                        <Flame size={24} className="fill-orange-500/10" />
                      </div>
                    </div>

                    {/* Stat 2: Score percentiles */}
                    <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">AI Accuracy</span>
                        <p className="text-2xl font-black text-slate-800 dark:text-white">88.4%</p>
                        <span className="text-[10px] text-teal-500 font-semibold">Target rank: Under AIR 200</span>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-teal-50 dark:bg-teal-950/30 flex items-center justify-center text-teal-600">
                        <TrendingUp size={24} />
                      </div>
                    </div>

                    {/* Stat 3: Total Questions Solved */}
                    <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">MCQs Attempted</span>
                        <p className="text-2xl font-black text-slate-800 dark:text-white">1,420</p>
                        <span className="text-[10px] text-blue-500 font-semibold">Out of 25,000 NEET syllabus</span>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-blue-50 dark:bg-blue-950/30 flex items-center justify-center text-blue-600">
                        <Target size={24} />
                      </div>
                    </div>

                    {/* Stat 4: Active study hours logged */}
                    <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
                      <div className="space-y-1">
                        <span className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Study Load</span>
                        <p className="text-2xl font-black text-slate-800 dark:text-white">48.5 Hrs</p>
                        <span className="text-[10px] text-indigo-500 font-semibold">This calendar cycle</span>
                      </div>
                      <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 flex items-center justify-center text-indigo-600">
                        <Clock size={24} />
                      </div>
                    </div>

                  </div>

                  {/* Core Interactive modules preview */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    
                    {/* Socrates Quick Doubt Entry */}
                    <div className="lg:col-span-2 bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <Brain className="text-blue-600 dark:text-cyan-400" size={20} />
                          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Quick Socrates-MDS AI Consultation</h3>
                        </div>
                        <button onClick={() => setActiveTab("ai-tutor")} className="text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline">
                          Full Screen &rarr;
                        </button>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        Type any complex BDS textbook fact, dental pathology pathogen, or biomechanical principle, and receive instant scientific clarification.
                      </p>
                      
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && sendChatMessage()}
                          placeholder="e.g., Explain the difference between active and passive tooth eruption"
                          className="flex-1 px-4 py-2.5 text-xs rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-600"
                        />
                        <button
                          onClick={sendChatMessage}
                          disabled={isChatLoading}
                          className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
                        >
                          {isChatLoading ? "Consulting..." : "Ask Socrates"}
                        </button>
                      </div>

                      {/* Recent AI response preview block */}
                      <div className="bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                        <strong>Recent Answer Preview:</strong> {chatMessages[chatMessages.length - 1]?.content.substring(0, 180)}...
                      </div>
                    </div>

                    {/* Gamification Achievements and badges */}
                    <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 p-6 shadow-sm space-y-4">
                      <div className="flex justify-between items-center">
                        <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Unlocked Badges ({badges.length})</h3>
                        <button onClick={() => setActiveTab("leaderboard")} className="text-xs font-semibold text-blue-600 dark:text-cyan-400 hover:underline">
                          Leaderboard
                        </button>
                      </div>

                      <div className="space-y-2.5">
                        {ACHIEVEMENTS.map((a) => {
                          const isUnlocked = badges.includes(a.id);
                          return (
                            <div key={a.id} className={`p-2.5 rounded-xl border flex items-center gap-3 ${isUnlocked ? "bg-teal-50/20 border-teal-100/40 dark:border-teal-950/40" : "bg-slate-50/50 border-slate-100 dark:bg-slate-900/20 dark:border-slate-800/50 opacity-50"}`}>
                              <span className="text-xl">{a.icon}</span>
                              <div className="flex-1">
                                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">{a.title}</h4>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{a.desc}</p>
                              </div>
                              {isUnlocked ? (
                                <span className="text-[9px] bg-teal-100 dark:bg-teal-950 text-teal-700 dark:text-teal-400 font-extrabold px-1.5 py-0.5 rounded">UNLOCKED</span>
                              ) : (
                                <span className="text-[9px] bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold px-1.5 py-0.5 rounded">LOCKED</span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>

                  {/* Periodontology specific custom preview / link */}
                  <div className="bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl p-6 text-white flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="space-y-1">
                      <span className="text-[10px] bg-white/20 uppercase tracking-widest px-2 py-0.5 rounded-full font-extrabold">Clinical Technique</span>
                      <h3 className="text-xl font-bold">Gracey Curette Adaptation Mastery</h3>
                      <p className="text-xs text-white/80 max-w-xl">
                        Explore our site-specific periodontics simulator, mapping correct blades (11/12, 13/14, 15/16) and insertion angulations to high-yield clinical MCQs.
                      </p>
                    </div>
                    <button
                      onClick={() => setActiveTab("curette")}
                      className="px-5 py-2.5 bg-white text-blue-600 font-bold text-xs rounded-xl shadow-md cursor-pointer hover:bg-slate-50 transition-colors whitespace-nowrap"
                    >
                      Enter Curette Guide
                    </button>
                  </div>

                </motion.div>
              )}

              {/* 3.2 COMPLETE SUBJECTS SYLLABUS & NOTES */}
              {activeTab === "subjects" && (
                <motion.div
                  key="subjects"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-black text-slate-800 dark:text-slate-100">NEET MDS Subject Curriculum</h2>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        Review high-yield chapters, clinical pearls, and textbook references for all BDS curriculum subjects.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      {["Basic Sciences", "Medical Sciences", "Dental Subjects"].map((cat) => (
                        <div key={cat} className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-900 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
                          {cat}: <span className="font-bold text-slate-900 dark:text-slate-200">{getSubjectCount(cat as any)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Left-Right Layout */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* Left Panel: Subject list */}
                    <div className="lg:col-span-4 space-y-3">
                      <div className="bg-white dark:bg-slate-950 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 space-y-4">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Subjects</h3>
                        
                        <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
                          {NEET_MDS_SUBJECTS.map((sub) => (
                            <button
                              key={sub.id}
                              onClick={() => {
                                setSelectedSubjectId(sub.id);
                                setActiveChapterIndex(0);
                              }}
                              className={`w-full text-left p-3 rounded-xl border text-xs transition-all cursor-pointer ${
                                selectedSubjectId === sub.id
                                  ? "bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/10"
                                  : "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/60"
                              }`}
                            >
                              <div className="flex justify-between items-center">
                                <span className="font-bold">{sub.name}</span>
                                <span className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${selectedSubjectId === sub.id ? "bg-white/20 text-white" : "bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400"}`}>
                                  {sub.category.split(" ")[0]}
                                </span>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Panel: Content details, Clinical Pearls, Reference book */}
                    <div className="lg:col-span-8 space-y-6">
                      
                      {/* Active subject info card */}
                      <div className="bg-white dark:bg-slate-950 rounded-2xl p-6 border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[10px] bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-cyan-400 font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                              {selectedSubject.category}
                            </span>
                            <h3 className="text-xl font-bold text-slate-800 dark:text-slate-100 mt-2">{selectedSubject.name}</h3>
                          </div>
                          
                          <button
                            onClick={() => {
                              setActiveTab("mcq-quiz");
                              setQuizSubject(selectedSubject.name);
                              generateNewMCQ(selectedSubject.name, "medium");
                            }}
                            className="px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl cursor-pointer shadow-md flex items-center gap-1.5"
                          >
                            <Target size={13} />
                            <span>Practice MCQs</span>
                          </button>
                        </div>

                        {/* High-yield fact banner */}
                        <div className="bg-amber-50/50 dark:bg-yellow-950/20 border border-amber-100 dark:border-yellow-900/30 p-4.5 rounded-xl space-y-1.5">
                          <span className="text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400 inline-flex items-center gap-1">
                            <Sparkles size={12} />
                            NEET MDS High-Yield Point
                          </span>
                          <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                            {selectedSubject.highYieldFact}
                          </p>
                        </div>

                        {/* Chapter tabs */}
                        <div className="space-y-4">
                          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">Chapters & Notes</h4>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {selectedSubject.chapters.map((chap, idx) => (
                              <div
                                key={idx}
                                className={`p-4 rounded-xl border transition-all ${
                                  activeChapterIndex === idx
                                    ? "bg-slate-50 dark:bg-slate-900 border-blue-500/50"
                                    : "bg-white dark:bg-slate-950 border-slate-100 dark:border-slate-800"
                                }`}
                              >
                                <div className="flex justify-between items-start gap-2">
                                  <h5 className="text-sm font-bold text-slate-800 dark:text-slate-200">{chap.name}</h5>
                                  <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded uppercase ${
                                    chap.yieldLevel === "High" ? "bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400" : "bg-yellow-50 dark:bg-yellow-950/40 text-yellow-600 dark:text-yellow-400"
                                  }`}>
                                    {chap.yieldLevel} Yield
                                  </span>
                                </div>

                                <div className="mt-3 text-xs text-slate-500 dark:text-slate-400 space-y-1">
                                  <div>Reference: <span className="font-semibold text-slate-700 dark:text-slate-300">{chap.referenceBook}</span></div>
                                </div>

                                {/* Pearls list */}
                                <div className="mt-4 space-y-2">
                                  <div className="text-[10px] font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-widest">Clinical Pearls</div>
                                  <ul className="list-disc pl-4 text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
                                    {chap.pearls.map((pearl, pIdx) => (
                                      <li key={pIdx}>{pearl}</li>
                                    ))}
                                  </ul>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Extra notes section */}
                        <div className="bg-slate-50 dark:bg-slate-900/60 p-4.5 rounded-xl border border-slate-100/80 dark:border-slate-800/80 space-y-2">
                          <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">Theory Overview</h4>
                          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                            {selectedSubject.notes}
                          </p>
                        </div>
                      </div>

                    </div>

                  </div>
                </motion.div>
              )}

              {/* 3.3 SOCRATES-MDS AI TUTOR CHAT */}
              {activeTab === "ai-tutor" && (
                <motion.div
                  key="ai-tutor"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100 flex items-center gap-2">
                        <Brain className="text-blue-600 dark:text-cyan-400 animate-pulse" />
                        Socrates-MDS AI Tutor
                      </h2>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                        Interact with an elite artificial intelligence trained directly on standard BDS textbook concepts.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setChatMessages([
                            {
                              id: "init-reset",
                              role: "assistant",
                              content: "Chat history cleared. What dental clinical concepts can we review now?",
                              timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                            }
                          ]);
                        }}
                        className="px-3 py-1.5 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-900/60 cursor-pointer flex items-center gap-1"
                      >
                        <RefreshCw size={12} />
                        <span>Reset Chat</span>
                      </button>
                    </div>
                  </div>

                  {/* Chat interface box */}
                  <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden flex flex-col h-[550px]">
                    
                    {/* Active prompt quick-chips */}
                    <div className="p-3 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-100 dark:border-slate-900 flex items-center gap-2 overflow-x-auto">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">Suggested Topics:</span>
                      {[
                        "Explain G.V. Black Cavity Classifications",
                        "Mnemonic for pharyngeal arches",
                        "Gracey curette adaptation angulations",
                        "Red Complex vs Yellow Complex pathogens"
                      ].map((topic, tIdx) => (
                        <button
                          key={tIdx}
                          onClick={() => setChatInput(topic)}
                          className="px-2.5 py-1 rounded-full bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 text-[10px] text-slate-600 dark:text-slate-400 hover:border-blue-500 cursor-pointer whitespace-nowrap"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>

                    {/* Message list viewport */}
                    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
                      {chatMessages.map((msg) => {
                        const isAssistant = msg.role === "assistant";
                        return (
                          <div
                            key={msg.id}
                            className={`flex gap-3 max-w-2xl ${isAssistant ? "mr-auto" : "ml-auto flex-row-reverse"}`}
                          >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${isAssistant ? "bg-blue-600 text-white" : "bg-cyan-500 text-slate-950"}`}>
                              {isAssistant ? "S" : "DR"}
                            </div>

                            <div className="space-y-1">
                              <div className={`p-4 rounded-2xl text-xs md:text-sm leading-relaxed whitespace-pre-wrap ${
                                isAssistant 
                                  ? "bg-slate-50 dark:bg-slate-900/50 text-slate-800 dark:text-slate-200 rounded-tl-none border border-slate-100 dark:border-slate-900"
                                  : "bg-blue-600 text-white rounded-tr-none"
                              }`}>
                                {msg.content}
                              </div>
                              <div className={`text-[10px] text-slate-400 px-1 ${isAssistant ? "text-left" : "text-right"}`}>
                                {msg.timestamp}
                              </div>
                            </div>
                          </div>
                        );
                      })}

                      {isChatLoading && (
                        <div className="flex gap-3 mr-auto max-w-xl animate-pulse">
                          <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">S</div>
                          <div className="p-4 bg-slate-50 dark:bg-slate-900/50 text-slate-500 rounded-2xl rounded-tl-none text-xs flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce"></span>
                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce delay-100"></span>
                            <span className="w-2 h-2 rounded-full bg-blue-500 animate-bounce delay-200"></span>
                            <span>Socrates-MDS is formulating high-yield dental feedback...</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Chat Input Field */}
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 flex gap-2">
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && sendChatMessage()}
                        placeholder="Ask Socrates-MDS about custom formulas, references, or concepts..."
                        className="flex-1 px-4 py-3 text-xs rounded-xl border border-slate-100 dark:border-slate-800/80 bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-600"
                      />
                      <button
                        onClick={sendChatMessage}
                        disabled={isChatLoading}
                        className="px-5 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Send size={14} />
                        <span>Send</span>
                      </button>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* 3.4 CLINICAL CASE SIMULATOR */}
              {activeTab === "clinical-cases" && (
                <motion.div
                  key="clinical-cases"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">Interactive Clinical Case Simulator</h2>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                        NEET MDS highly emphasizes multi-step clinical scenario questions. Challenge your patient management and diagnosis skills.
                      </p>
                    </div>

                    {/* Specialty selection dropdown */}
                    <div className="flex items-center gap-2">
                      <select
                        value={caseSpecialty}
                        onChange={(e) => setCaseSpecialty(e.target.value)}
                        className="px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                      >
                        <option value="Periodontics">Periodontics</option>
                        <option value="Oral Pathology">Oral Pathology & Oncology</option>
                        <option value="Endodontics">Conservative Endodontics</option>
                        <option value="Oral Medicine">Oral Medicine & Radiology</option>
                        <option value="Prosthodontics">Prosthodontics</option>
                      </select>
                      
                      <button
                        onClick={() => handleStartClinicalCase(caseSpecialty)}
                        disabled={isGeneratingCase}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors cursor-pointer"
                      >
                        {isGeneratingCase ? "Generating Case..." : "Generate New Case"}
                      </button>
                    </div>
                  </div>

                  {activeCase && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      
                      {/* Left Panel: Presentation of the case */}
                      <div className="lg:col-span-7 space-y-4">
                        <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
                          <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-red-500 inline-block animate-ping"></span>
                            <span className="text-[10px] bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 font-extrabold px-2 py-0.5 rounded uppercase">Active Patient Admission</span>
                          </div>

                          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">{activeCase.caseTitle}</h3>
                          
                          <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                            {activeCase.caseDescription}
                          </p>

                          <div className="p-4.5 bg-blue-50/40 dark:bg-blue-950/20 border border-blue-100/60 dark:border-blue-900/40 rounded-xl space-y-1.5">
                            <h4 className="text-xs font-bold text-blue-700 dark:text-blue-300 uppercase tracking-wider flex items-center gap-1.5">
                              <HelpCircleIcon size={14} />
                              Posed NEET MDS Question
                            </h4>
                            <p className="text-xs md:text-sm text-slate-800 dark:text-slate-200 font-semibold leading-relaxed">
                              {activeCase.question}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Right Panel: Interactive student answer box */}
                      <div className="lg:col-span-5 space-y-4">
                        <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
                          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Submit Diagnostic Formulation</h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            Type your clinical response below. Detail the diagnostic factors, tool choice, pathology, or therapeutic dosage.
                          </p>

                          <textarea
                            value={caseUserInput}
                            onChange={(e) => setCaseUserInput(e.target.value)}
                            placeholder="e.g., Select Gracey 11/12 with a 70 degree blade adaptation angle to safely scale the mesial furcation without harming cementum..."
                            className="w-full h-32 p-3 text-xs rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-600 resize-none"
                          />

                          <button
                            onClick={handleRespondClinicalCase}
                            disabled={isSubmittingCase || !caseUserInput.trim()}
                            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5"
                          >
                            {isSubmittingCase ? "Evaluating Response..." : "Submit to Board Examiners"}
                          </button>
                        </div>

                        {/* Grading Feedback block */}
                        {caseResponse && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-emerald-500/30 shadow-sm space-y-4"
                          >
                            <div className="flex items-center gap-2">
                              <CheckCircle2 className="text-emerald-500" size={18} />
                              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">{caseResponse.grade}</span>
                            </div>

                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
                              {caseResponse.feedback}
                            </p>

                            <div className="space-y-1.5">
                              <div className="text-[10px] font-bold text-blue-600 dark:text-cyan-400 uppercase tracking-wider">Board Follow-Up Question:</div>
                              <p className="text-xs text-slate-800 dark:text-slate-200 font-semibold italic bg-blue-50/20 dark:bg-blue-950/20 p-3 rounded-lg border border-blue-100/40 dark:border-blue-900/30">
                                {caseResponse.followUpQuestion}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </div>

                    </div>
                  )}
                </motion.div>
              )}

              {/* 3.5 ADAPTIVE MCQ TESTING EXAM MODULE */}
              {activeTab === "mcq-quiz" && (
                <motion.div
                  key="mcq-quiz"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">AI Adaptive Testing Arena</h2>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                        Generate high-yield NEET MDS examination multiple choice questions.
                      </p>
                    </div>

                    {/* Filter controls */}
                    <div className="flex flex-wrap items-center gap-2">
                      <select
                        value={quizSubject}
                        onChange={(e) => setQuizSubject(e.target.value)}
                        className="px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                      >
                        <option value="Periodontology">Periodontology</option>
                        <option value="General Anatomy">General Anatomy & Embryology</option>
                        <option value="Dental Pharmacology">General & Dental Pharmacology</option>
                        <option value="Dental Anatomy">Dental Anatomy & Histology</option>
                        <option value="Conservative Dentistry">Conservative Dentistry & Endodontics</option>
                        <option value="Oral Medicine">Oral Medicine & Radiology</option>
                      </select>

                      <select
                        value={quizDifficulty}
                        onChange={(e) => setQuizDifficulty(e.target.value)}
                        className="px-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200"
                      >
                        <option value="easy">Easy (BDS Standard)</option>
                        <option value="medium">Medium (NEET Average)</option>
                        <option value="hard">Hard (Rank Decider)</option>
                      </select>

                      <button
                        onClick={() => generateNewMCQ(quizSubject, quizDifficulty)}
                        disabled={isGeneratingMCQ}
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer flex items-center gap-1.5"
                      >
                        {isGeneratingMCQ ? (
                          <>
                            <RefreshCw size={13} className="animate-spin" />
                            <span>Generating...</span>
                          </>
                        ) : (
                          <>
                            <Plus size={13} />
                            <span>Generate Question</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Active MCQ test block */}
                  {currentMCQ && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      
                      {/* Left: Question stem & choices */}
                      <div className="lg:col-span-8 space-y-4">
                        <div className="bg-white dark:bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-6">
                          
                          {/* Top row status */}
                          <div className="flex justify-between items-center text-xs text-slate-400">
                            <span>Adaptive Testing Session</span>
                            <span className="bg-blue-50 dark:bg-blue-950 text-blue-600 dark:text-cyan-400 font-extrabold px-2 py-0.5 rounded font-mono uppercase">
                              {quizDifficulty} difficulty
                            </span>
                          </div>

                          {/* Question stem */}
                          <p className="text-sm md:text-base font-bold text-slate-800 dark:text-slate-100 leading-relaxed">
                            {currentMCQ.question}
                          </p>

                          {/* Options */}
                          <div className="space-y-2.5">
                            {currentMCQ.options.map((option, idx) => {
                              const isSelected = userSelectedIdx === idx;
                              const isCorrect = currentMCQ.correctOptionIndex === idx;
                              let borderStyle = "border-slate-100 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900 bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-300";

                              if (isSelected && !hasCheckedAnswer) {
                                borderStyle = "border-blue-600 bg-blue-50/20 text-blue-700 dark:text-cyan-400";
                              }

                              if (hasCheckedAnswer) {
                                if (isCorrect) {
                                  borderStyle = "border-emerald-500 bg-emerald-500 text-white font-bold";
                                } else if (isSelected) {
                                  borderStyle = "border-red-500 bg-red-500 text-white font-bold";
                                } else {
                                  borderStyle = "border-slate-100 dark:border-slate-800 text-slate-400 opacity-60";
                                }
                              }

                              return (
                                <button
                                  key={idx}
                                  disabled={hasCheckedAnswer}
                                  onClick={() => handleMCQOptionSelect(idx)}
                                  className={`w-full text-left p-4 rounded-xl border text-xs md:text-sm font-medium transition-all flex items-center justify-between cursor-pointer ${borderStyle}`}
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="font-bold uppercase tracking-wider">{String.fromCharCode(65 + idx)}.</span>
                                    <span>{option}</span>
                                  </div>
                                  {hasCheckedAnswer && isCorrect && <CheckCircle2 size={16} className="text-white" />}
                                </button>
                              );
                            })}
                          </div>

                          {/* Action panel */}
                          {!hasCheckedAnswer ? (
                            <button
                              onClick={handleMCQCheckAnswer}
                              disabled={userSelectedIdx === null}
                              className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-md shadow-blue-500/10"
                            >
                              Check Answer
                            </button>
                          ) : (
                            <button
                              onClick={() => generateNewMCQ(quizSubject, quizDifficulty)}
                              className="w-full py-3 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                            >
                              Next Question &rarr;
                            </button>
                          )}
                        </div>
                      </div>

                      {/* Right: AI Explanations */}
                      <div className="lg:col-span-4 space-y-4">
                        
                        {/* Dynamic score tracker */}
                        <div className="bg-white dark:bg-slate-950 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                          <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Session Performance</h4>
                          <div className="flex items-baseline gap-1 mt-2">
                            <span className="text-2xl font-black text-slate-800 dark:text-white">{quizScores.correct}</span>
                            <span className="text-slate-400">/ {quizScores.total} correct</span>
                          </div>
                          <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-900 rounded-full overflow-hidden mt-3">
                            <div 
                              className="h-full bg-teal-500" 
                              style={{ width: `${quizScores.total > 0 ? (quizScores.correct / quizScores.total) * 100 : 0}%` }}
                            />
                          </div>
                        </div>

                        {/* Real-time explanation box */}
                        {hasCheckedAnswer && (
                          <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4"
                          >
                            <div className="flex items-center gap-1.5 text-xs font-bold uppercase text-blue-600 dark:text-cyan-400 tracking-wider">
                              <Brain size={14} />
                              <span>Socrates-MDS Analysis</span>
                            </div>

                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-900/40 p-4 rounded-xl border border-slate-100 dark:border-slate-800">
                              {currentMCQ.explanation}
                            </p>

                            <div className="bg-teal-50/40 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900/30 p-3.5 rounded-xl space-y-1">
                              <span className="text-[10px] font-bold text-teal-600 dark:text-teal-400 uppercase tracking-wider block">Key Dental Concept</span>
                              <p className="text-xs text-slate-800 dark:text-slate-200 font-bold">
                                {currentMCQ.keyConcept}
                              </p>
                            </div>
                          </motion.div>
                        )}
                      </div>

                    </div>
                  )}
                </motion.div>
              )}

              {/* 3.6 GRACEY CURETTE MASTERY */}
              {activeTab === "curette" && (
                <motion.div
                  key="curette"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                >
                  <CuretteGuide />
                </motion.div>
              )}

              {/* 3.7 AI PERSONALIZED STUDY PLANNER */}
              {activeTab === "study-planner" && (
                <motion.div
                  key="study-planner"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm">
                    <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">AI Daily Study Plan Generator</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                      Customize daily studying loads, outline weak subject focus points, and let CuretteIQ formulate a multi-week strategy.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    
                    {/* Left Planner controls */}
                    <div className="lg:col-span-4 bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-5">
                      <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Plan Inputs</h3>
                      
                      {/* Weak subject multi-select indicators */}
                      <div className="space-y-2">
                        <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">Weak Subjects</label>
                        <div className="grid grid-cols-1 gap-2">
                          {[
                            "Periodontology",
                            "Dental Anatomy",
                            "General Pharmacology",
                            "Conservative Dentistry",
                            "Oral Medicine"
                          ].map((sub) => {
                            const isSelected = planWeakSubjects.includes(sub);
                            return (
                              <button
                                key={sub}
                                type="button"
                                onClick={() => {
                                  if (isSelected) {
                                    setPlanWeakSubjects(planWeakSubjects.filter(s => s !== sub));
                                  } else {
                                    setPlanWeakSubjects([...planWeakSubjects, sub]);
                                  }
                                }}
                                className={`w-full text-left p-2.5 rounded-xl border text-xs font-semibold flex items-center justify-between cursor-pointer ${
                                  isSelected 
                                    ? "bg-blue-50 dark:bg-blue-950 border-blue-500 text-blue-600 dark:text-cyan-400"
                                    : "bg-slate-50 dark:bg-slate-900 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-400"
                                }`}
                              >
                                <span>{sub}</span>
                                {isSelected ? <Check size={14} /> : <Plus size={14} />}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Days remaining slider */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          <span>Days Remaining</span>
                          <span className="text-blue-600 dark:text-cyan-400">{planDaysRemaining} Days</span>
                        </div>
                        <input
                          type="range"
                          min="30"
                          max="360"
                          step="30"
                          value={planDaysRemaining}
                          onChange={(e) => setPlanDaysRemaining(Number(e.target.value))}
                          className="w-full accent-blue-600 cursor-pointer"
                        />
                      </div>

                      {/* Committed daily hours */}
                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                          <span>Daily Study Hours</span>
                          <span className="text-blue-600 dark:text-cyan-400">{planDailyHours} Hours</span>
                        </div>
                        <input
                          type="range"
                          min="2"
                          max="12"
                          value={planDailyHours}
                          onChange={(e) => setPlanDailyHours(Number(e.target.value))}
                          className="w-full accent-blue-600 cursor-pointer"
                        />
                      </div>

                      <button
                        onClick={handleGenerateStudyPlan}
                        disabled={isGeneratingPlan}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-all cursor-pointer shadow-md shadow-blue-500/10 flex items-center justify-center gap-1.5"
                      >
                        {isGeneratingPlan ? "Formulating Roadmap..." : "Generate Study Roadmap"}
                      </button>
                    </div>

                    {/* Right study plan rendering */}
                    <div className="lg:col-span-8">
                      {isGeneratingPlan ? (
                        <div className="bg-white dark:bg-slate-950 p-12 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm text-center space-y-4 animate-pulse">
                          <Brain className="w-12 h-12 text-blue-500 mx-auto animate-bounce" />
                          <div>
                            <h4 className="font-bold text-slate-800 dark:text-slate-200">Socrates-MDS Strategy Blueprint</h4>
                            <p className="text-xs text-slate-400 mt-1">Reviewing national average PG threshold requirements and mapping weak domains...</p>
                          </div>
                        </div>
                      ) : generatedPlan ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="bg-white dark:bg-slate-950 p-6 md:p-8 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-6"
                        >
                          <div>
                            <span className="text-[10px] bg-teal-50 dark:bg-teal-950 text-teal-600 dark:text-cyan-400 font-extrabold px-2.5 py-1 rounded-full uppercase tracking-wider">
                              Custom Strategy Blueprint
                            </span>
                            <h3 className="text-2xl font-black text-slate-800 dark:text-slate-100 mt-2">{generatedPlan.title}</h3>
                          </div>

                          <div className="p-4 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-100 dark:border-slate-800/80">
                            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-1">Overall Core Philosophy</h4>
                            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                              {generatedPlan.overallStrategy}
                            </p>
                          </div>

                          <div className="space-y-4">
                            <h4 className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">Weekly Milestones</h4>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              {generatedPlan.weeklyBlocks.map((block, bIdx) => (
                                <div key={bIdx} className="p-4 bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 rounded-xl space-y-2">
                                  <div className="flex justify-between items-center">
                                    <span className="text-xs font-bold text-blue-600 dark:text-cyan-400">{block.weeks}</span>
                                    <span className="text-[9px] bg-slate-50 dark:bg-slate-900 text-slate-500 dark:text-slate-400 font-mono font-semibold px-1.5 py-0.5 rounded">Active Block</span>
                                  </div>
                                  <h5 className="text-xs font-bold text-slate-800 dark:text-slate-100">Focus: {block.topicFocus}</h5>
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">Activities: {block.dailyActivities}</p>
                                  <div className="text-[11px] text-teal-600 dark:text-teal-400 font-bold border-t border-slate-100 dark:border-slate-900 pt-2">Milestone: {block.milestone}</div>
                                </div>
                              ))}
                            </div>
                          </div>

                          {/* Mnemonic checklist */}
                          <div className="space-y-3 bg-amber-50/40 dark:bg-yellow-950/20 border border-amber-100 dark:border-yellow-900/30 p-5 rounded-xl">
                            <h4 className="text-xs font-bold text-amber-800 dark:text-amber-400 uppercase tracking-wider">High-Yield Study Mnemonics</h4>
                            <ul className="list-disc pl-4 text-xs text-slate-700 dark:text-slate-300 space-y-1.5">
                              {generatedPlan.highYieldMnemonicTips.map((tip, tIdx) => (
                                <li key={tIdx} className="font-medium">{tip}</li>
                              ))}
                            </ul>
                          </div>

                        </motion.div>
                      ) : (
                        <div className="bg-slate-50 dark:bg-slate-900 p-8 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400">
                          Complete the planner details on the left and submit to create your plan.
                        </div>
                      )}
                    </div>

                  </div>
                </motion.div>
              )}

              {/* 3.8 LEADERBOARD & COMMUNITY RANKINGS */}
              {activeTab === "leaderboard" && (
                <motion.div
                  key="leaderboard"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">National All-India Rankings</h2>
                      <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                        Compare your performance metrics and active study streaks against NEET MDS candidates nationwide.
                      </p>
                    </div>

                    <div className="flex gap-2">
                      <div className="px-3.5 py-1.5 bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-cyan-400 rounded-xl text-xs font-bold">
                        Percentile: 97.4th
                      </div>
                    </div>
                  </div>

                  {/* Leaderboard list */}
                  <div className="bg-white dark:bg-slate-950 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
                    <div className="p-4 bg-slate-50 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 grid grid-cols-12 text-xs font-bold text-slate-400 uppercase tracking-wider">
                      <div className="col-span-2 text-center">Rank</div>
                      <div className="col-span-5">Candidate Name</div>
                      <div className="col-span-3 text-center">Solved Speed</div>
                      <div className="col-span-2 text-right">MDS Score</div>
                    </div>

                    <div className="divide-y divide-slate-100 dark:divide-slate-900">
                      {MOCK_LEADERBOARD.map((cand) => (
                        <div key={cand.rank} className="p-4.5 grid grid-cols-12 text-xs items-center hover:bg-slate-50/50 dark:hover:bg-slate-900/40 transition-colors">
                          <div className="col-span-2 text-center">
                            <span className={`inline-block w-6 h-6 rounded-full font-black text-center leading-6 ${
                              cand.rank === 1 ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-400" :
                              cand.rank === 2 ? "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300" :
                              "bg-slate-50 text-slate-500 dark:bg-slate-900 dark:text-slate-500"
                            }`}>
                              {cand.rank}
                            </span>
                          </div>
                          
                          <div className="col-span-5 space-y-1">
                            <div className="font-bold text-slate-800 dark:text-slate-200">{cand.name}</div>
                            <div className="flex gap-1 flex-wrap">
                              {cand.badges.map((badge, bIdx) => (
                                <span key={bIdx} className="text-[9px] bg-slate-100 dark:bg-slate-900 text-slate-500 px-1 rounded">
                                  {badge}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="col-span-3 text-center font-mono text-slate-500 dark:text-slate-400">
                            {cand.speed}
                          </div>

                          <div className="col-span-2 text-right font-bold text-blue-600 dark:text-cyan-400 font-mono">
                            {cand.score} pts
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* 3.9 SUBSCRIPTION PAYMENT MODULE PRE-INTEGRATION */}
              {activeTab === "premium" && (
                <motion.div
                  key="premium"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="max-w-3xl mx-auto text-center space-y-4 py-8">
                    <span className="text-xs bg-cyan-500/10 text-cyan-500 font-bold uppercase tracking-wider px-3 py-1 rounded-full border border-cyan-500/20">
                      CuretteIQ Elite Membership
                    </span>
                    <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      Unlock Thousands of Clinical MCQs & Socrates-MDS AI Tutor
                    </h2>
                    <p className="text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto leading-relaxed">
                      Upgrade from free level limitations. Gain unlimited PG mock entrance papers, full dental anatomy high-yield references, and dynamic chat.
                    </p>
                  </div>

                  <div className="max-w-2xl mx-auto bg-white dark:bg-slate-950 rounded-3xl border border-slate-100 dark:border-slate-800 p-8 shadow-xl space-y-6">
                    <div className="flex justify-between items-center pb-4 border-b border-slate-100 dark:border-slate-850">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-100">Select Plan</h3>
                        <p className="text-xs text-slate-400 mt-0.5">Pre-configured for frictionless checkout</p>
                      </div>

                      <div className="flex gap-1.5 p-1 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800/80">
                        <button
                          onClick={() => setPremiumPlan("monthly")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${premiumPlan === "monthly" ? "bg-white dark:bg-slate-950 text-blue-600 dark:text-cyan-400 shadow-sm" : "text-slate-400"}`}
                        >
                          Monthly
                        </button>
                        <button
                          onClick={() => setPremiumPlan("annual")}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${premiumPlan === "annual" ? "bg-white dark:bg-slate-950 text-blue-600 dark:text-cyan-400 shadow-sm" : "text-slate-400"}`}
                        >
                          Annual (Save 30%)
                        </button>
                      </div>
                    </div>

                    {/* Features list */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-300">
                      {[
                        "Unlimited Socrates-MDS AI Chats",
                        "25,000+ Chapter MCQ Explanations",
                        "Site-Specific Gracey Interactive Guide",
                        "Real-time AIR Rank & Score Prediction",
                        "Personalized Study Planner blueprints",
                        "Admin custom curriculum upload files"
                      ].map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-teal-500 shrink-0" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-6 border-t border-slate-100 dark:border-slate-850 flex flex-col sm:flex-row justify-between items-center gap-4">
                      <div className="space-y-0.5 text-center sm:text-left">
                        <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Price</div>
                        <div className="flex items-baseline gap-1 justify-center sm:justify-start">
                          <span className="text-3xl font-black text-slate-900 dark:text-white">
                            {premiumPlan === "annual" ? "₹6,999" : "₹799"}
                          </span>
                          <span className="text-slate-400 text-xs">/ {premiumPlan === "annual" ? "year" : "month"}</span>
                        </div>
                      </div>

                      <button
                        onClick={handleMockPayment}
                        className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-blue-600 to-teal-400 hover:from-blue-700 hover:to-teal-500 text-white font-extrabold text-xs rounded-xl shadow-lg shadow-blue-500/25 cursor-pointer flex items-center justify-center gap-1.5"
                      >
                        <CreditCard size={15} />
                        <span>Checkout via Razorpay Simulator</span>
                      </button>
                    </div>

                    <div className="bg-slate-50 dark:bg-slate-900/60 p-4.5 rounded-xl border border-slate-100 dark:border-slate-800 text-[10px] text-slate-400 leading-relaxed">
                      <strong>Razorpay Development Notice:</strong> Pre-integrated with standard Indian billing parameters. Ready to replace with live key (e.g. <code>{razorpayKeyInput}</code>) when moving to production in <code>server.ts</code>.
                    </div>
                  </div>
                </motion.div>
              )}

              {/* 3.10 ADMIN PANEL MODULE */}
              {activeTab === "admin" && (
                <motion.div
                  key="admin"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-6 border border-slate-100 dark:border-slate-800/80 shadow-sm">
                    <h2 className="text-2xl font-extrabold text-slate-800 dark:text-slate-100">CuretteIQ Board Admin Console</h2>
                    <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">
                      Manage candidate announcements, bulk ingest dental MCQs via CSV text blocks, update syllabus, and view analytics.
                    </p>
                  </div>

                  {!isAdminLoggedIn ? (
                    <div className="max-w-md mx-auto bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
                      <h3 className="text-base font-bold text-slate-800 dark:text-slate-100">Secure Board Authentication</h3>
                      
                      <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <label className="font-semibold block">Admin Username</label>
                        <input
                          type="text"
                          value={adminUsername}
                          onChange={(e) => setAdminUsername(e.target.value)}
                          placeholder="board_director"
                          className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none"
                        />
                      </div>

                      <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
                        <label className="font-semibold block">Password</label>
                        <input
                          type="password"
                          value={adminPassword}
                          onChange={(e) => setAdminPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full px-3 py-2 border rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 focus:outline-none"
                        />
                      </div>

                      <button
                        onClick={() => {
                          setIsAdminLoggedIn(true);
                          setAdminLogs(prev => [...prev, `[AUTH] Director authenticated at ${new Date().toLocaleTimeString()}`]);
                        }}
                        className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl cursor-pointer"
                      >
                        Authenticate
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      
                      {/* Left Control Columns: Bulk upload & Ingestion */}
                      <div className="lg:col-span-8 space-y-6">
                        
                        {/* Bulk MCQ CSV Ingestor */}
                        <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
                          <div className="flex justify-between items-center">
                            <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Bulk Ingest Dental MCQs (CSV Block)</h3>
                            <span className="text-[10px] bg-slate-100 dark:bg-slate-900 text-slate-400 px-1.5 py-0.5 rounded uppercase font-mono">CSV / TSV</span>
                          </div>

                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                            Paste standard CSV values to update the active adaptive testing banks instantly. Format: <code>Question, OptionA, OptionB, OptionC, OptionD, CorrectIndex, Rationale</code>
                          </p>

                          <textarea
                            value={bulkCSVContent}
                            onChange={(e) => setBulkCSVContent(e.target.value)}
                            placeholder={`What is the innervation of Meckel's cartilage?, Facial Nerve, Mandibular Nerve, Hypoglossal Nerve, Glossopharyngeal Nerve, 1, Mandibular nerve innervates First Pharyngeal Arch structures.`}
                            className="w-full h-36 p-3 text-xs font-mono rounded-xl border border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-600 resize-none"
                          />

                          <button
                            onClick={handleBulkUploadCSV}
                            className="w-full py-2.5 bg-teal-500 hover:bg-teal-600 text-slate-950 font-extrabold text-xs rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5"
                          >
                            <Upload size={14} />
                            <span>Run Bulk Ingestion</span>
                          </button>
                        </div>

                        {/* Broadcaster alerts */}
                        <div className="bg-white dark:bg-slate-950 p-6 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm space-y-4">
                          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100">Broadcast Announcement</h3>
                          
                          <div className="space-y-3">
                            <input
                              type="text"
                              value={annTitle}
                              onChange={(e) => setAnnTitle(e.target.value)}
                              placeholder="Announcement Title"
                              className="w-full px-3 py-2 text-xs border rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100"
                            />
                            <textarea
                              value={annText}
                              onChange={(e) => setAnnText(e.target.value)}
                              placeholder="Provide details about mock tests, cutoff updates, or clinical releases..."
                              className="w-full h-20 p-3 text-xs border rounded-xl bg-slate-50 dark:bg-slate-900 text-slate-800 dark:text-slate-100 resize-none"
                            />
                            <button
                              onClick={handleAddAnnouncement}
                              className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg cursor-pointer"
                            >
                              Broadcast Alert
                            </button>
                          </div>

                          <div className="space-y-2 pt-2">
                            <div className="text-xs font-bold text-slate-400">Broadcast History</div>
                            <div className="space-y-2">
                              {adminAnnouncements.map((ann) => (
                                <div key={ann.id} className="p-3 bg-slate-50 dark:bg-slate-900 rounded-lg text-xs">
                                  <div className="flex justify-between font-bold text-slate-700 dark:text-slate-300">
                                    <span>{ann.title}</span>
                                    <span>{ann.date}</span>
                                  </div>
                                  <p className="text-slate-500 dark:text-slate-400 mt-1">{ann.text}</p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                      </div>

                      {/* Right Log column */}
                      <div className="lg:col-span-4 bg-slate-900 text-slate-200 p-5 rounded-2xl border border-slate-800 shadow-sm font-mono text-xs space-y-4">
                        <div className="flex justify-between items-center text-slate-400 pb-2 border-b border-slate-800">
                          <span>Live Server Console logs</span>
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                        </div>

                        <div className="space-y-2 max-h-[350px] overflow-y-auto pr-1">
                          {adminLogs.map((log, lIdx) => (
                            <div key={lIdx} className="text-[10px] leading-relaxed">
                              {log}
                            </div>
                          ))}
                        </div>

                        <hr className="border-slate-800" />

                        <div className="space-y-1 text-slate-400 text-[10px]">
                          <div>Active API Port: <span className="text-white">3000</span></div>
                          <div>Database sync: <span className="text-white">Cloud Run persistent</span></div>
                          <div>SSL State: <span className="text-white">Encrypted connection TLS 1.3</span></div>
                        </div>
                      </div>

                    </div>
                  )}
                </motion.div>
              )}

            </AnimatePresence>

          </main>

          {/* GLOBAL PHONE-STYLE BOTTOM RAIL NAVIGATION FOR SUPERB DENSITY */}
          <footer className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-t border-slate-100 dark:border-slate-900/80 px-2 py-2">
            <div className="flex justify-around items-center max-w-lg mx-auto">
              {[
                { id: "dashboard", label: "Home", icon: <LayoutGrid size={18} /> },
                { id: "subjects", label: "Syllabus", icon: <BookOpen size={18} /> },
                { id: "ai-tutor", label: "Socrates AI", icon: <Brain size={18} /> },
                { id: "curette", label: "Curette", icon: <Layers size={18} /> },
                { id: "mcq-quiz", label: "Quiz", icon: <Target size={18} /> },
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-col items-center gap-1 py-1 px-3.5 rounded-xl transition-all cursor-pointer ${
                      isActive 
                        ? "text-blue-600 dark:text-cyan-400" 
                        : "text-slate-400 hover:text-slate-600 dark:text-slate-500"
                    }`}
                  >
                    {tab.icon}
                    <span className="text-[9px] font-bold tracking-tight">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </footer>

          {/* 4. PREMIUM SUBSCRIPTION MODAL CHECKOUT FLOW */}
          <AnimatePresence>
            {showPremiumModal && (
              <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  className="bg-white dark:bg-slate-950 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-2xl p-6 md:p-8 max-w-md w-full space-y-6"
                >
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <Sparkles className="text-teal-500" size={18} />
                      <span className="text-xs font-bold text-teal-600 uppercase tracking-widest">Razorpay Sandbox</span>
                    </div>
                    <button 
                      onClick={() => setShowPremiumModal(false)}
                      className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400 cursor-pointer"
                    >
                      <X size={16} />
                    </button>
                  </div>

                  {paymentStep === "choose" ? (
                    <div className="space-y-6">
                      <div className="text-center space-y-2">
                        <h3 className="text-xl font-extrabold text-slate-800 dark:text-white">Upgrade to CuretteIQ Elite</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400">Unlock complete Basic, Medical, and Clinical Dental subject resources.</p>
                      </div>

                      <div className="space-y-3">
                        <button
                          onClick={() => { setPremiumPlan("monthly"); setPaymentStep("checkout"); }}
                          className="w-full p-4 border border-slate-100 dark:border-slate-800/80 hover:border-blue-500 bg-slate-50 dark:bg-slate-900 rounded-2xl text-left transition-all flex justify-between items-center cursor-pointer"
                        >
                          <div>
                            <span className="text-xs font-bold text-slate-800 dark:text-white block">Monthly Access</span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">Cancel anytime, full AI access</span>
                          </div>
                          <span className="text-sm font-black text-slate-800 dark:text-white">₹799/mo</span>
                        </button>

                        <button
                          onClick={() => { setPremiumPlan("annual"); setPaymentStep("checkout"); }}
                          className="w-full p-4 border border-teal-500/50 bg-teal-500/5 rounded-2xl text-left transition-all flex justify-between items-center cursor-pointer relative"
                        >
                          <span className="absolute -top-2 right-4 text-[8px] bg-teal-500 text-white font-extrabold uppercase px-1.5 py-0.5 rounded">SAVE 30%</span>
                          <div>
                            <span className="text-xs font-bold text-slate-800 dark:text-white block">Annual Access</span>
                            <span className="text-[10px] text-slate-400 block mt-0.5">Most popular, covers full MDS prep cycle</span>
                          </div>
                          <span className="text-sm font-black text-teal-600 dark:text-teal-400">₹6,999/yr</span>
                        </button>
                      </div>
                    </div>
                  ) : paymentStep === "checkout" ? (
                    <div className="space-y-6 text-center py-6">
                      <RefreshCw className="w-12 h-12 text-blue-500 mx-auto animate-spin" />
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white">Contacting Razorpay Gateway...</h4>
                        <p className="text-xs text-slate-400 mt-1">Generating payment order tokens securely under Indian Banking parameters...</p>
                      </div>

                      <div className="flex justify-center gap-2">
                        <button
                          onClick={handleMockPayment}
                          className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl cursor-pointer"
                        >
                          Simulate Successful Payment
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6 text-center py-6">
                      <div className="w-14 h-14 bg-emerald-500 rounded-full flex items-center justify-center mx-auto text-white shadow-lg shadow-emerald-500/20">
                        <Check size={30} />
                      </div>
                      
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-white">Payment Ingested Successfully!</h4>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                          Ref: <span className="font-mono text-blue-600 font-bold">{razorpayMockId}</span>
                        </p>
                      </div>

                      <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-xl text-xs text-slate-600 dark:text-slate-300 leading-relaxed text-left">
                        Congratulations! You have unlocked CuretteIQ Elite Membership. Unlimited MCQs, AI chats, mock tests, and planners are now fully unlocked for your account.
                      </div>

                      <button
                        onClick={() => setShowPremiumModal(false)}
                        className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 dark:text-slate-950 text-white font-bold text-xs rounded-xl transition-all cursor-pointer"
                      >
                        Start Learning
                      </button>
                    </div>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>
      )}

    </div>
  );
}

// Minimal local fallback helper icons to avoid layout bugs
function HelpCircleIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <path d="M12 17h.01" />
    </svg>
  );
}
