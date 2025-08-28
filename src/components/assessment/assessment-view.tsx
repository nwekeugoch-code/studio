'use client';

import React from 'react';
import type { CQCData, AssessmentData, Rating } from '@/types';
import QuestionCard from './question-card';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface AssessmentViewProps {
  cqcDomains: CQCData;
  currentDomain: string;
  assessmentData: AssessmentData;
  handleAnswer: (questionId: string, answer: Rating, evidence: string, actionPlan: string) => void;
}

export default function AssessmentView({
  cqcDomains,
  currentDomain,
  assessmentData,
  handleAnswer,
}: AssessmentViewProps) {
  const activeDomain = cqcDomains[currentDomain];
  const ActiveIcon = activeDomain.icon;

  return (
    <div className="w-full max-w-5xl mx-auto">
      <div className="mb-6 md:mb-8">
        <div className="flex items-center gap-3 md:gap-4">
           <div className="p-3 rounded-lg flex-shrink-0" style={{ backgroundColor: `${activeDomain.color}20` }}>
              <ActiveIcon className="w-6 h-6 md:w-8 md:h-8" style={{ color: activeDomain.color }} />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold tracking-tight">{activeDomain.title}</h1>
              <p className="text-sm md:text-base text-muted-foreground">{activeDomain.subtitle}</p>
            </div>
        </div>
        <p className="text-foreground/80 mt-4 text-sm md:text-base">
          {activeDomain.description}
        </p>
      </div>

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
  );
}
