import type { LucideIcon } from 'lucide-react';

export interface QualityStatement {
  id: string;
  title: string;
  statement: string;
  evidenceCategories: string[];
  vitalData: string[];
  outstandingReference: string;
}

export interface Domain {
  title: string;
  subtitle: string;
  color: string;
  icon: LucideIcon;
  description: string;
  qualityStatements: QualityStatement[];
}

export interface CQCData {
  [key: string]: Domain;
}

export interface FacilityInfo {
  name: string;
  type: string;
  bedCount: string;
  manager: string;
  registrationNumber: string;
  address: string;
  phone: string;
  email: string;
}

export type Rating = 'outstanding' | 'good' | 'requiresImprovement' | 'inadequate';

export interface AssessmentAnswer {
  answer: Rating;
  evidence: string;
  actionPlan: string;
  timestamp: string;
  reviewer: string;
}

export interface AssessmentData {
  [questionId: string]: AssessmentAnswer;
}

export interface ScoreData {
  overall: number | null;
  domains: { [key: string]: number };
}

export interface RatingData {
  rating: 'Outstanding' | 'Good' | 'Requires Improvement' | 'Inadequate';
  color: string;
  icon: LucideIcon;
  description: string;
}
