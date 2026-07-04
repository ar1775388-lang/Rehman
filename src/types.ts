export interface MCQ {
  question: string;
  options: string[];
  correctOptionIndex: number;
  explanation: string;
  keyConcept: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface ClinicalCase {
  caseTitle: string;
  caseDescription: string;
  question: string;
  correctDiagnosticCriteria: string;
}

export interface ClinicalCaseResponse {
  grade: string;
  feedback: string;
  followUpQuestion: string;
}

export interface WeeklyBlock {
  weeks: string;
  topicFocus: string;
  dailyActivities: string;
  milestone: string;
}

export interface StudyPlan {
  title: string;
  overallStrategy: string;
  weeklyBlocks: WeeklyBlock[];
  highYieldMnemonicTips: string[];
}

export interface CuretteInfo {
  id: string;
  number: string;
  name: string;
  applicationZone: string;
  color: string;
  details: string;
  scalingAngle: string;
  strokes: string;
}
