'use client';

import React from 'react';
import type { CQCData, FacilityInfo, AssessmentData, ScoreData, RatingData } from '@/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { BarChart3 } from 'lucide-react';
import OverallRatingCard from './overall-rating-card';
import DomainPerformance from './domain-performance';
import CriticalIssuesCard from './critical-issues-card';
import ActionPlansCard from './action-plans-card';

interface ResultsViewProps {
  facilityInfo: FacilityInfo;
  cqcDomains: CQCData;
  assessmentData: AssessmentData;
  scores: ScoreData | null;
  rating: RatingData | null;
  progress: { [key: string]: number };
  exportReport: () => void;
}

const IncompleteAssessment = ({ progress }: { progress: { [key: string]: number } }) => {
  const totalProgress = Math.round(Object.values(progress).reduce((a, b) => a + b, 0) / Object.keys(progress).length || 0);

  return (
    <Card className="shadow-lg text-center">
      <CardHeader>
        <CardTitle className="text-2xl">Assessment Incomplete</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-muted-foreground">
          Please answer all questions in every domain to view the final results and overall rating.
        </p>
        <div className="w-full max-w-sm mx-auto">
           <div className="flex items-center gap-4">
              <Progress value={totalProgress} className="h-2 flex-1" />
              <div className="text-lg font-bold text-primary">
                {totalProgress}%
              </div>
            </div>
          <p className="text-sm font-semibold text-primary mt-2">Overall Progress</p>
        </div>
      </CardContent>
    </Card>
  );
};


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
  
  if (!scores || !rating) {
    return <IncompleteAssessment progress={progress} />;
  }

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
        exportReport={exportReport}
      />
      
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
            <DomainPerformance
                cqcDomains={cqcDomains}
                scores={scores}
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
