import { CheckCircle, AlertCircle, XCircle, Star } from 'lucide-react';
import type { CQCData, AssessmentData, FacilityInfo, ScoreData, RatingData, Rating } from '@/types';

export const calculateProgress = (cqcDomains: CQCData, assessmentData: AssessmentData) => {
  const newProgress: { [key: string]: number } = {};
  Object.keys(cqcDomains).forEach(domain => {
    const questions = cqcDomains[domain].questions;
    const answered = questions.filter(q => assessmentData[q.id]).length;
    newProgress[domain] = (answered / questions.length) * 100;
  });
  return newProgress;
};

export const calculateOverallScore = (cqcDomains: CQCData, assessmentData: AssessmentData): ScoreData | null => {
  const allQuestions = Object.values(cqcDomains).flatMap(d => d.questions);
  const totalQuestions = allQuestions.length;
  const answeredQuestions = Object.keys(assessmentData).length;

  // Return null if not all questions are answered
  if (answeredQuestions < totalQuestions) {
    return null;
  }
  
  let totalScore = 0;
  let totalWeight = 0;
  const domainScores: { [key: string]: number } = {};
  
  Object.entries(cqcDomains).forEach(([domainKey, domain]) => {
    let domainScore = 0;
    let domainWeight = 0;
    
    domain.questions.forEach(question => {
      const answer = assessmentData[question.id];
      // This check is now somewhat redundant due to the completion check above, but good for safety
      if (answer) {
        const weight = question.weight === 'critical' ? 4 : question.weight === 'high' ? 3 : 2;
        let score;
        
        switch(answer.answer) {
          case 'outstanding': score = 4; break;
          case 'good': score = 3; break;
          case 'requiresImprovement': score = 2; break;
          case 'inadequate': score = 1; break;
          default: score = 0;
        }
        
        domainScore += score * weight;
        domainWeight += weight;
      }
    });
    
    totalScore += domainScore;
    totalWeight += domainWeight;
    domainScores[domainKey] = domainWeight > 0 ? Math.round((domainScore / (domainWeight * 4)) * 100) : 0;
  });
  
  const overall = totalWeight > 0 ? Math.round((totalScore / (totalWeight * 4)) * 100) : 0;
  return { overall, domains: domainScores };
};

export const getRatingFromScore = (score: number): RatingData => {
  if (score >= 95) return { rating: 'Outstanding', color: '#059669', icon: Star, description: 'Exceptional, sector-leading performance' };
  if (score >= 80) return { rating: 'Good', color: '#2563eb', icon: CheckCircle, description: 'Consistent high-quality care, meets all standards' };
  if (score >= 65) return { rating: 'Requires Improvement', color: '#ea580c', icon: AlertCircle, description: 'Some areas need development to meet standards' };
  return { rating: 'Inadequate', color: '#dc2626', icon: XCircle, description: 'Significant improvements required, may be in breach of regulations' };
};

export const exportReport = (
  facilityInfo: FacilityInfo,
  scores: ScoreData | null,
  rating: RatingData | null,
  assessmentData: AssessmentData
) => {
  const report = {
    facilityInfo,
    assessmentDate: new Date().toISOString(),
    overallScore: scores?.overall,
    overallRating: rating?.rating,
    domainScores: scores?.domains,
    assessmentData
  };
  
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `CQC-Assessment-${facilityInfo.name.replace(/\s+/g, '_') || 'Facility'}-${new Date().toISOString().split('T')[0]}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};
