'use client';

import React, { useState, useMemo } from 'react';
import type { AssessmentData, FacilityInfo, Rating, RatingData, ScoreData } from '@/types';
import { cqcDomains } from '@/data/cqc-data';
import { calculateOverallScore, getRatingFromScore, calculateProgress, exportReport } from '@/lib/helpers';
import { Header } from '@/components/shared/header';
import AssessmentView from '@/components/assessment/assessment-view';
import ResultsView from '@/components/results/results-view';

export default function CQCAssessmentPro() {
  const [currentDomain, setCurrentDomain] = useState<string>('safe');
  const [assessmentData, setAssessmentData] = useState<AssessmentData>({});
  const [facilityInfo, setFacilityInfo] = useState<FacilityInfo>({
    name: 'Sunshine Care Home',
    type: 'Residential Care',
    bedCount: '50',
    manager: 'Jane Doe',
    registrationNumber: 'CQC123456789',
    address: '123 Health St, Wellness Town, UK',
    phone: '01234 567890',
    email: 'manager@sunshinecare.com'
  });
  const [showResults, setShowResults] = useState(false);

  const progress = useMemo(() => calculateProgress(cqcDomains, assessmentData), [assessmentData]);
  const scores: ScoreData | null = useMemo(() => calculateOverallScore(cqcDomains, assessmentData), [assessmentData]);
  const rating: RatingData | null = useMemo(() => scores ? getRatingFromScore(scores.overall) : null, [scores]);
  
  const handleAnswer = (questionId: string, answer: Rating, evidence: string, actionPlan: string) => {
    setAssessmentData(prev => ({
      ...prev,
      [questionId]: {
        answer,
        evidence,
        actionPlan,
        timestamp: new Date().toISOString(),
        reviewer: facilityInfo.manager || 'Unknown'
      }
    }));
  };

  const handleExport = () => {
    exportReport(facilityInfo, scores, rating, assessmentData);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header 
        showResults={showResults} 
        onToggleView={() => setShowResults(!showResults)} 
      />

      <main className="max-w-screen-2xl mx-auto px-4 md:px-6 lg:px-8 py-6 md:py-8">
        {!showResults ? (
          <AssessmentView
            facilityInfo={facilityInfo}
            setFacilityInfo={setFacilityInfo}
            cqcDomains={cqcDomains}
            progress={progress}
            currentDomain={currentDomain}
            setCurrentDomain={setCurrentDomain}
            assessmentData={assessmentData}
            handleAnswer={handleAnswer}
          />
        ) : (
          <ResultsView
            facilityInfo={facilityInfo}
            cqcDomains={cqcDomains}
            assessmentData={assessmentData}
            scores={scores}
            rating={rating}
            progress={progress}
            exportReport={handleExport}
          />
        )}
      </main>
    </div>
  );
}
