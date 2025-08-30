import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { CheckCircle, AlertCircle, XCircle, Star } from 'lucide-react';
import type { CQCData, AssessmentData, FacilityInfo, ScoreData, RatingData, Rating } from '@/types';

export const calculateProgress = (cqcDomains: CQCData, assessmentData: AssessmentData) => {
  const newProgress: { [key: string]: number } = {};
  Object.keys(cqcDomains).forEach(domain => {
    const questions = cqcDomains[domain].qualityStatements;
    const answered = questions.filter(q => assessmentData[q.id]).length;
    newProgress[domain] = (answered / questions.length) * 100;
  });
  return newProgress;
};

export const calculateScores = (cqcDomains: CQCData, assessmentData: AssessmentData): ScoreData => {
  const allQuestions = Object.values(cqcDomains).flatMap(d => d.qualityStatements);
  const totalQuestions = allQuestions.length;
  const answeredQuestions = Object.keys(assessmentData).length;

  let totalScore = 0;
  const totalWeight = totalQuestions * 4; // Each question is equally weighted now
  const domainScores: { [key: string]: number } = {};
  
  Object.entries(cqcDomains).forEach(([domainKey, domain]) => {
    let domainScore = 0;
    
    const domainQuestions = domain.qualityStatements;
    const answeredDomainQuestions = domainQuestions.filter(q => assessmentData[q.id]).length;

    domainQuestions.forEach(question => {
      const answer = assessmentData[question.id];
      if (answer) {
        let score;
        
        switch(answer.answer) {
          case 'outstanding': score = 4; break;
          case 'good': score = 3; break;
          case 'requiresImprovement': score = 2; break;
          case 'inadequate': score = 1; break;
          default: score = 0;
        }
        
        domainScore += score;
        totalScore += score;
      }
    });
    
    // Calculate domain score only if all questions in that domain are answered
    if (answeredDomainQuestions === domainQuestions.length) {
      domainScores[domainKey] = domainQuestions.length > 0 ? Math.round((domainScore / (domainQuestions.length * 4)) * 100) : 0;
    }
  });
  
  const overall = answeredQuestions === totalQuestions && totalWeight > 0 
    ? Math.round((totalScore / totalWeight) * 100) 
    : null;

  return { overall, domains: domainScores };
};

export const getRatingFromScore = (score: number | null): RatingData | null => {
  if (score === null) return null;
  if (score >= 88) return { rating: 'Outstanding', color: '#059669', icon: Star, description: 'Exceptional standard of care' };
  if (score >= 63) return { rating: 'Good', color: '#2563eb', icon: CheckCircle, description: 'Good standard of care' };
  if (score >= 39) return { rating: 'Requires Improvement', color: '#ea580c', icon: AlertCircle, description: 'Some shortfalls in care quality' };
  return { rating: 'Inadequate', color: '#dc2626', icon: XCircle, description: 'Significant shortfalls in care quality' };
};

const getRatingFromDomainScore = (score: number | undefined) => {
    if(score === undefined) return 'Incomplete';
    if (score >= 88) return 'Outstanding';
    if (score >= 63) return 'Good';
    if (score >= 39) return 'Requires Improvement';
    return 'Inadequate';
}


export const exportReport = (
  facilityInfo: FacilityInfo,
  scores: ScoreData,
  rating: RatingData | null,
  assessmentData: AssessmentData,
  cqcDomains: CQCData
) => {
  const doc = new jsPDF();
  const pageHeight = doc.internal.pageSize.height;
  let yPos = 20;

  // ==== HEADER ====
  doc.setFontSize(20);
  doc.setFont('helvetica', 'bold');
  doc.text('CQC Compliance Report', doc.internal.pageSize.width / 2, yPos, { align: 'center' });
  yPos += 15;
  
  // Placeholder for logo
  doc.setDrawColor(200);
  doc.rect(14, yPos - 10, 30, 20);
  doc.setFontSize(8)
  doc.setTextColor(150);
  doc.text('Your Logo', 29, yPos, { align: 'center' });
  doc.setTextColor(0);


  // ==== FACILITY DETAILS ====
  doc.setFontSize(12);
  doc.setFont('helvetica', 'bold');
  doc.text('Provider Details', 14, yPos + 15);
  yPos += 22;
  doc.setFont('helvetica', 'normal');
  const facilityDetails = [
      ['Facility Name:', facilityInfo.name || 'Not provided'],
      ['Facility Type:', facilityInfo.type || 'Not provided'],
      ['Manager:', facilityInfo.manager || 'Not provided'],
      ['Address:', facilityInfo.address || 'Not provided'],
      ['Email:', facilityInfo.email || 'Not provided'],
      ['Phone:', facilityInfo.phone || 'Not provided'],
      ['Report Date:', new Date().toLocaleDateString()],
  ];
  autoTable(doc, {
      body: facilityDetails,
      startY: yPos,
      theme: 'grid',
      styles: { cellPadding: 2 },
      columnStyles: { 0: { fontStyle: 'bold' } }
  });
  yPos = (doc as any).lastAutoTable.finalY + 15;

  // ==== OVERALL SUMMARY ====
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.text('Overall Summary', 14, yPos);
  yPos += 10;
  
  if (rating && scores.overall !== null) {
    doc.setFontSize(12);
    doc.text(`Overall Rating:`, 14, yPos);
    doc.setFont('helvetica', 'bold');
    doc.text(rating.rating, 50, yPos);
    yPos += 7;
    doc.setFont('helvetica', 'normal');
    doc.text(`Overall Score: ${scores.overall}%`, 14, yPos);
    yPos += 10;
  } else {
    doc.setFontSize(12);
    doc.setFont('helvetica', 'italic');
    doc.text("Overall rating is not yet available. Complete all domain assessments to see the final rating.", 14, yPos);
    yPos += 10;
  }

  // ==== DOMAIN PERFORMANCE TABLE ====
  const domainData = Object.entries(cqcDomains).map(([key, domain]) => {
    const domainScore = scores.domains[key];
    const rating = getRatingFromDomainScore(domainScore);
    const scoreText = domainScore !== undefined ? `${domainScore}%` : 'Incomplete';
    return [domain.title, rating, scoreText];
  });

  autoTable(doc, {
      head: [['Key Question', 'Rating', 'Score']],
      body: domainData,
      startY: yPos,
      theme: 'striped',
      headStyles: { fillColor: [41, 128, 186], textColor: 255 },
  });
  yPos = (doc as any).lastAutoTable.finalY;


  // ==== DETAILED FINDINGS ====
  Object.values(cqcDomains).forEach(domain => {
      const domainAnswers = domain.qualityStatements.filter(q => assessmentData[q.id]);
      if (domainAnswers.length === 0) return; // Skip domains with no answers

      yPos = (doc as any).lastAutoTable.finalY;
      if (yPos > pageHeight - 40) {
        doc.addPage();
        yPos = 20;
      } else {
        yPos += 20;
      }
      
      doc.setFontSize(16);
      doc.setFont('helvetica', 'bold');
      doc.text(`Domain: ${domain.title}`, 14, yPos);
      yPos += 10;

      domainAnswers.forEach(question => {
          const answer = assessmentData[question.id];
          if (answer) {
              const questionContent = `Quality Statement: ${question.title}\n"${question.statement}"`;
              const answerContent = `Rating: ${answer.answer}\n\nEvidence: ${answer.evidence || 'Not provided.'}\n\nAction Plan: ${answer.actionPlan || 'Not required or provided.'}`;

              if (yPos > pageHeight - 60) {
                doc.addPage();
                yPos = 20;
              }

              doc.setFontSize(11);
              doc.setFont('helvetica', 'bold');
              doc.text(doc.splitTextToSize(questionContent, 180), 14, yPos);
              yPos += doc.getTextDimensions(doc.splitTextToSize(questionContent, 180)).h + 4;

              doc.setFontSize(10);
              doc.setFont('helvetica', 'normal');
              doc.text(doc.splitTextToSize(answerContent, 180), 16, yPos);
              yPos += doc.getTextDimensions(doc.splitTextToSize(answerContent, 180)).h + 10;

              // Draw a separator line
              doc.setDrawColor(200);
              doc.line(14, yPos - 5, 196, yPos - 5);
          }
      });
  });

  doc.save(`CQC-Report-${facilityInfo.name.replace(/\s+/g, '_') || 'Facility'}-${new Date().toISOString().split('T')[0]}.pdf`);
};
