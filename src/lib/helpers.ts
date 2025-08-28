import jsPDF from 'jspdf';
import 'jspdf-autotable';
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

export const calculateScores = (cqcDomains: CQCData, assessmentData: AssessmentData): ScoreData => {
  const allQuestions = Object.values(cqcDomains).flatMap(d => d.questions);
  const totalQuestions = allQuestions.length;
  const answeredQuestions = Object.keys(assessmentData).length;

  let totalScore = 0;
  let totalWeight = 0;
  const domainScores: { [key: string]: number } = {};
  
  Object.entries(cqcDomains).forEach(([domainKey, domain]) => {
    let domainScore = 0;
    let domainWeight = 0;
    
    domain.questions.forEach(question => {
      const answer = assessmentData[question.id];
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
    if (domain.questions.every(q => assessmentData[q.id])) {
      domainScores[domainKey] = domainWeight > 0 ? Math.round((domainScore / (domainWeight * 4)) * 100) : 0;
    }
  });
  
  const overall = answeredQuestions === totalQuestions && totalWeight > 0 
    ? Math.round((totalScore / (totalWeight * 4)) * 100) 
    : null;

  return { overall, domains: domainScores };
};

export const getRatingFromScore = (score: number | null): RatingData | null => {
  if (score === null) return null;
  if (score >= 95) return { rating: 'Outstanding', color: '#059669', icon: Star, description: 'Exceptional, sector-leading performance' };
  if (score >= 80) return { rating: 'Good', color: '#2563eb', icon: CheckCircle, description: 'Consistent high-quality care, meets all standards' };
  if (score >= 65) return { rating: 'Requires Improvement', color: '#ea580c', icon: AlertCircle, description: 'Some areas need development to meet standards' };
  return { rating: 'Inadequate', color: '#dc2626', icon: XCircle, description: 'Significant improvements required, may be in breach of regulations' };
};

export const exportReport = (
  facilityInfo: FacilityInfo,
  scores: ScoreData,
  rating: RatingData | null,
  assessmentData: AssessmentData,
  cqcDomains: CQCData
) => {
  const doc = new jsPDF();

  // Header
  doc.setFontSize(22);
  doc.setFont('helvetica', 'bold');
  doc.text('CQC Assessment Report', 105, 20, { align: 'center' });
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text(facilityInfo.name, 105, 30, { align: 'center' });
  doc.text(`Report Date: ${new Date().toLocaleDateString()}`, 105, 36, { align: 'center' });

  // Overall Rating
  if (rating && scores.overall !== null) {
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Overall Rating', 14, 50);
    doc.setFontSize(12);
    doc.setFont('helvetica', 'bold');
    doc.text(rating.rating, 16, 58);
    doc.setFont('helvetica', 'normal');
    doc.text(`Score: ${scores.overall}%`, 16, 64);
    doc.text(rating.description, 16, 70);
  } else {
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('Overall Rating: Incomplete Assessment', 14, 50);
  }

  // Domain Performance
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Domain Performance', 14, 85);
  (doc as any).autoTable({
    startY: 90,
    head: [['Domain', 'Score']],
    body: Object.entries(scores.domains).map(([domainKey, score]) => [
      cqcDomains[domainKey].title,
      `${score}%`,
    ]),
  });

  // Detailed Answers
  let finalY = (doc as any).lastAutoTable.finalY || 120;
  doc.addPage();
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Detailed Assessment Responses', 14, 20);

  let questionY = 30;
  Object.values(cqcDomains).forEach(domain => {
    if (domain.questions.some(q => assessmentData[q.id])) {
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text(domain.title, 14, questionY);
      questionY += 8;

      domain.questions.forEach(q => {
        const answer = assessmentData[q.id];
        if (answer) {
           const textLines = doc.splitTextToSize(
            `Q: ${q.question}\nRating: ${answer.answer}\nEvidence: ${answer.evidence || 'N/A'}\nAction Plan: ${answer.actionPlan || 'N/A'}`,
            180
          );
          if (questionY + textLines.length * 5 > 280) {
            doc.addPage();
            questionY = 20;
          }
          doc.setFontSize(10);
          doc.setFont('helvetica', 'normal');
          doc.text(textLines, 16, questionY);
          questionY += textLines.length * 5 + 5;
        }
      });
    }
  });
  
  doc.save(`CQC-Report-${facilityInfo.name.replace(/\s+/g, '_') || 'Facility'}-${new Date().toISOString().split('T')[0]}.pdf`);
};
