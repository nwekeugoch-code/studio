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
import { BarChart3, FileText } from 'lucide-react';
import ResourcesView from '@/components/resources/resources-view';

type View = 'assessment' | 'results' | 'resources';

export default function CQCAssessmentPro() {
  const [currentDomain, setCurrentDomain] = useState<string>('safe');
  const [assessmentData, setAssessmentData] = useState<AssessmentData>({});
  const [facilityInfo, setFacilityInfo] = useState<FacilityInfo>({
    name: '',
    type: '',
    bedCount: '',
    manager: '',
    registrationNumber: '',
    address: '',
    phone: '',
    email: ''
  });
  const [activeView, setActiveView] = useState<View>('assessment');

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

  const renderContent = () => {
    switch(activeView) {
      case 'assessment':
        return (
          <AssessmentView
            cqcDomains={cqcDomains}
            currentDomain={currentDomain}
            assessmentData={assessmentData}
            handleAnswer={handleAnswer}
          />
        );
      case 'results':
        return (
          <ResultsView
            facilityInfo={facilityInfo}
            cqcDomains={cqcDomains}
            assessmentData={assessmentData}
            scores={scores}
            rating={rating}
            progress={progress}
            exportReport={handleExport}
          />
        );
      case 'resources':
        return <ResourcesView />;
      default:
        return null;
    }
  }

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
            activeView={activeView}
            setActiveView={setActiveView}
          />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
         <Header>
            <div className="flex items-center gap-2">
              <SidebarTrigger className="md:hidden" />
              <Button
                onClick={() => setActiveView(activeView === 'results' ? 'assessment' : 'results')}
                variant="outline"
                className="transition-all duration-300 whitespace-nowrap"
                size="sm"
              >
                <BarChart3 className="w-4 h-4 mr-2" />
                {activeView === 'results' ? 'Go to Assessment' : 'View Results'}
              </Button>
            </div>
          </Header>
        <main className="p-4 md:p-6 flex-1">
          {renderContent()}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
