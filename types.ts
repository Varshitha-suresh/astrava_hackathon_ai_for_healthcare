
export enum UserRole {
  STUDENT = 'STUDENT',
  ADMIN = 'ADMIN'
}

export enum AssessmentType {
  PHQ9 = 'PHQ-9',
  GAD7 = 'GAD-7'
}

export enum RiskLevel {
  LOW = 'Low',
  MODERATE = 'Moderate',
  HIGH = 'High',
  SEVERE = 'Severe'
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface AssessmentResult {
  id: string;
  date: string;
  type: AssessmentType;
  score: number;
  riskLevel: RiskLevel;
  answers: number[];
}

export interface MoodLog {
  id: string;
  date: string;
  moodScore: number; // 1-10
  notes: string;
  tags: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Therapist {
  id: string;
  name: string;
  specialty: string;
  hospital: string;
  address: string;
  phone: string;
  imageUrl: string;
  mapUrl: string;
  coordinates: { lat: number; lng: number };
}

export interface MockStudentData {
  id: string;
  name: string;
  email?: string; // Added email
  lastAssessment: string;
  riskLevel: RiskLevel;
  status: 'Active' | 'Flagged';
}

// Add Web Speech API types
declare global {
  interface Window {
    webkitSpeechRecognition: any;
    SpeechRecognition: any;
  }
}
