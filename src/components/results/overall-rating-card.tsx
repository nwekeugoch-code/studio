'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, CheckCircle, AlertTriangle, FileQuestion, BarChart3, TrendingUp, Hourglass } from 'lucide-react';
import type { RatingData, ScoreData, FacilityInfo, AssessmentData } from '@/types';
import { Progress } from '../ui/progress';

interface OverallRatingCardProps {
  rating: RatingData | null;
  scores: ScoreData;
  facilityInfo: FacilityInfo;
  assessmentData: AssessmentData;
  criticalIssuesCount: number;
  improvementsCount: number;
  progress: { [key: string]: number };
  exportReport: () => void;
}

export default function OverallRatingCard({
  rating,
  scores,
  facilityInfo,
  assessmentData,
  criticalIssuesCount,
  improvementsCount,
  progress,
  exportReport
}: OverallRatingCardProps) {
  const totalProgress = Math.round(Object.values(progress).reduce((a, b) => a + b, 0) / Object.keys(progress).length || 0);

  if (!rating || scores.overall === null) {
    return (
      <Card className="shadow-xl text-center">
        <CardHeader>
          <Hourglass className="w-16 h-16 mx-auto text-primary mb-4" />
          <CardTitle className="text-3xl font-bold">Assessment In Progress</CardTitle>
          <CardDescription className="text-muted-foreground text-lg">
            Complete all domains to receive your overall rating.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-8 pb-8">
           <div className="flex items-center gap-4 w-full max-w-md mx-auto">
              <Progress value={totalProgress} className="h-3 flex-1" />
              <div className="text-xl font-bold text-primary">
                {totalProgress}%
              </div>
            </div>
          <p className="text-sm font-semibold text-primary mt-2">Overall Progress</p>
        </CardContent>
      </Card>
    );
  }

  const { icon: RatingIcon } = rating;

  return (
    <Card className="shadow-xl overflow-hidden">
      <div className="p-8 text-center text-primary-foreground" style={{ backgroundColor: rating.color }}>
        <RatingIcon className="w-20 h-20 mx-auto mb-4 opacity-90 drop-shadow-lg" />
        <h2 className="text-4xl md:text-5xl font-bold mb-2 drop-shadow-md">{rating.rating}</h2>
        <p className="text-xl opacity-90">Overall Assessment Score: {scores.overall}%</p>
        <p className="text-sm opacity-75 mt-2">{rating.description}</p>
      </div>

      <CardContent className="p-6">
        <div className="flex flex-wrap items-center justify-between text-sm text-muted-foreground mb-6 gap-4">
          <span>Assessment Date: {new Date().toLocaleDateString()}</span>
          <span className="font-semibold">Facility: {facilityInfo.name || 'Not specified'}</span>
        </div>
        
        <div className="bg-muted rounded-lg p-4">
          <h4 className="font-semibold text-foreground mb-4 text-lg">Assessment Summary</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div className="p-2 rounded-lg bg-card">
              <FileQuestion className="mx-auto h-6 w-6 text-primary mb-1"/>
              <div className="text-2xl font-bold text-primary">{Object.keys(assessmentData).length}</div>
              <div className="text-xs text-muted-foreground">Answered</div>
            </div>
            <div className="p-2 rounded-lg bg-card">
              <AlertTriangle className="mx-auto h-6 w-6 text-destructive mb-1"/>
              <div className="text-2xl font-bold text-destructive">{criticalIssuesCount}</div>
              <div className="text-xs text-muted-foreground">Critical Issues</div>
            </div>
             <div className="p-2 rounded-lg bg-card">
              <CheckCircle className="mx-auto h-6 w-6 text-orange-500 mb-1"/>
              <div className="text-2xl font-bold text-orange-500">{improvementsCount}</div>
              <div className="text-xs text-muted-foreground">Improvements</div>
            </div>
            <div className="p-2 rounded-lg bg-card">
               <TrendingUp className="mx-auto h-6 w-6 text-green-600 mb-1"/>
               <div className="text-2xl font-bold text-green-600">{totalProgress}%</div>
               <div className="text-xs text-muted-foreground">Completed</div>
            </div>
          </div>
        </div>

        <div className="text-center mt-8">
          <Button
            onClick={exportReport}
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-shadow"
          >
            <Download className="w-5 h-5 mr-2" />
            Export Complete Assessment Report
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
