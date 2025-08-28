'use client';

import React from 'react';
import type { CQCData, FacilityInfo, AssessmentData, ScoreData, RatingData } from '@/types';
import OverallRatingCard from './overall-rating-card';
import DomainPerformance from './domain-performance';
import CriticalIssuesCard from './critical-issues-card';
import ActionPlansCard from './action-plans-card';
import { Button } from '../ui/button';
import { Download } from 'lucide-react';

interface ResultsViewProps {
  facilityInfo: FacilityInfo;
  cqcDomains: CQCData;
  assessmentData: AssessmentData;
  scores: ScoreData;
  rating: RatingData | null;
  progress: { [key: string]: number };
  exportReport: () => void;
}

export default function ResultsView({
  facilityInfo,
  cqcDomains,
  assessmentData,
  scores,
  rating,
  progress,
  exportReport,
}: ResultsViewProps) {
  const criticalIssues = Object.values(cqcDomains)
    .flatMap(domain => domain.questions.map(q => ({...q, domainTitle: domain.title})))
    .filter(question => {
      const answer = assessmentData[question.id];
      return answer && answer.answer === 'inadequate' && question.weight === 'critical';
    });

  const improvements = Object.values(cqcDomains)
    .flatMap(domain => domain.questions.map(q => ({ ...q, domainTitle: domain.title })))
    .filter(question => {
      const answer = assessmentData[question.id];
      return answer && (answer.answer === 'inadequate' || answer.answer === 'requiresImprovement');
    })
    .map(question => ({
      question: question.question,
      domain: question.domainTitle,
      actionPlan: assessmentData[question.id]?.actionPlan || ''
    }));
    
  const answeredQuestionsCount = Object.keys(assessmentData).length;

  return (
    <div className="space-y-8">
      <OverallRatingCard
        rating={rating}
        scores={scores}
        facilityInfo={facilityInfo}
        assessmentData={assessmentData}
        criticalIssuesCount={criticalIssues.length}
        improvementsCount={improvements.length}
        progress={progress}
      />
      
      <div className="text-center">
          <Button
            onClick={exportReport}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-shadow"
            disabled={answeredQuestionsCount === 0}
          >
            <Download className="w-5 h-5 mr-2" />
            {scores.overall !== null ? 'Export Complete Report' : 'Export Progress Report'}
          </Button>
           {answeredQuestionsCount === 0 && (
              <p className="text-sm text-muted-foreground mt-2">
                Answer at least one question to export a report.
              </p>
            )}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
          <DomainPerformance
              cqcDomains={cqcDomains}
              scores={scores}
              progress={progress}
          />
          {criticalIssues.length > 0 && <CriticalIssuesCard issues={criticalIssues} />}
        </div>
        
        {improvements.length > 0 && (
          <ActionPlansCard improvements={improvements} />
        )}
      </div>
    </div>
  );
}
