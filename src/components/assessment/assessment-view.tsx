'use client';

import React from 'react';
import type { CQCData, FacilityInfo, AssessmentData, Rating } from '@/types';
import { FacilityInfoCard } from './facility-info-card';
import { DomainNavigation } from './domain-navigation';
import QuestionCard from './question-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AssessmentViewProps {
  facilityInfo: FacilityInfo;
  setFacilityInfo: React.Dispatch<React.SetStateAction<FacilityInfo>>;
  cqcDomains: CQCData;
  progress: { [key: string]: number };
  currentDomain: string;
  setCurrentDomain: (domain: string) => void;
  assessmentData: AssessmentData;
  handleAnswer: (questionId: string, answer: Rating, evidence: string, actionPlan: string) => void;
}

export default function AssessmentView({
  facilityInfo,
  setFacilityInfo,
  cqcDomains,
  progress,
  currentDomain,
  setCurrentDomain,
  assessmentData,
  handleAnswer,
}: AssessmentViewProps) {
  const activeDomain = cqcDomains[currentDomain];
  const ActiveIcon = activeDomain.icon;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-4 xl:col-span-3 space-y-8 lg:sticky lg:top-28">
        <FacilityInfoCard facilityInfo={facilityInfo} setFacilityInfo={setFacilityInfo} />
        <DomainNavigation
          cqcDomains={cqcDomains}
          progress={progress}
          currentDomain={currentDomain}
          setCurrentDomain={setCurrentDomain}
        />
      </div>

      <div className="lg:col-span-8 xl:col-span-9">
        <Card className="mb-8 shadow-lg">
          <CardHeader className="flex flex-row items-start gap-4 space-y-0 p-6">
            <div className="p-3 rounded-lg" style={{ backgroundColor: `${activeDomain.color}20` }}>
              <ActiveIcon className="w-8 h-8" style={{ color: activeDomain.color }} />
            </div>
            <div>
              <CardTitle className="text-3xl font-bold">{activeDomain.title}</CardTitle>
              <p className="text-muted-foreground mt-1">{activeDomain.subtitle}</p>
            </div>
          </CardHeader>
          <CardContent className="p-6 pt-0">
             <p className="text-foreground/80 bg-muted p-4 rounded-lg border">
              {activeDomain.description}
            </p>
          </CardContent>
        </Card>

        <div className="space-y-6">
          {activeDomain.questions.map(question => (
            <QuestionCard
              key={question.id}
              question={question}
              domain={activeDomain}
              answerData={assessmentData[question.id]}
              onAnswer={(answer, evidence, actionPlan) => handleAnswer(question.id, answer, evidence, actionPlan)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
