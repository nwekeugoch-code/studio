'use client';

import React, { useState, useMemo } from 'react';
import type { AssessmentData, FacilityInfo, Rating, RatingData, ScoreData } from '@/types';
import { cqcDomains } from '@/data/cqc-data';
import { calculateScores, getRatingFromScore, calculateProgress, exportReport } from '@/lib/helpers';
import { Header } from '@/components/shared/header';
import AssessmentView from '@/components/assessment/assessment-view';
import ResultsView from '@/components/results/results-view';
import { Sidebar, SidebarProvider, SidebarTrigger, SidebarInset, SidebarContent, SidebarHeader } from '@/components/ui/sidebar';
import { DomainNavigation } from '@/components/assessment/domain-navigation';
import { FacilityInfoCard } from '@/components/assessment/facility-info-card';
import { Button } from '@/components/ui/button';
import { BarChart3 } from 'lucide-react';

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
  const scores: ScoreData = useMemo(() => calculateScores(cqcDomains, assessmentData), [assessmentData]);
  const rating: RatingData | null = useMemo(() => getRatingFromScore(scores.overall), [scores]);
  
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
    exportReport(facilityInfo, scores, rating, assessmentData, cqcDomains);
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          <SidebarHeader>
             <FacilityInfoCard facilityInfo={facilityInfo} setFacilityInfo={setFacilityInfo} />
          </SidebarHeader>
          <DomainNavigation
            cqcDomains={cqcDomains}
            progress={progress}
            currentDomain={currentDomain}
            setCurrentDomain={setCurrentDomain}
            showResults={showResults}
            setShowResults={setShowResults}
          />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
         <Header>
            <div className="flex items-center gap-2">
              <SidebarTrigger className="md:hidden" />
              <Button
                onClick={() => setShowResults(!showResults)}
                variant={showResults ? "outline" : "default"}
                className="transition-all duration-300"
                size="sm"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                {showResults ? 'Assessment' : 'View Results'}
              </Button>
            </div>
          </Header>
        <main className="p-4 md:p-6 lg:p-8 flex-1">
          {!showResults ? (
            <AssessmentView
              cqcDomains={cqcDomains}
              currentDomain={currentDomain}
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
      </SidebarInset>
    </SidebarProvider>
  );
}
