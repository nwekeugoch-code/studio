'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { CQCData, ScoreData } from '@/types';
import { cn } from '@/lib/utils';

interface DomainPerformanceProps {
  cqcDomains: CQCData;
  scores: ScoreData;
}

export default function DomainPerformance({ cqcDomains, scores }: DomainPerformanceProps) {
  const domainScores = Object.keys(cqcDomains).map(key => {
    const domain = cqcDomains[key];
    return {
      name: domain.title,
      score: scores.domains[key],
      color: domain.color,
      icon: domain.icon,
    };
  });

  const hasScores = domainScores.some(d => d.score !== undefined);

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-2xl">Domain Performance</CardTitle>
        {!hasScores && (
            <CardDescription>
                As you complete each domain, its performance score will appear here.
            </CardDescription>
        )}
      </CardHeader>
      <CardContent className="space-y-6">
        {domainScores.map(domain => {
          const IconComponent = domain.icon;
          return (
            <div key={domain.name}>
              <div className="flex items-center gap-3 mb-2">
                 <div className="p-2 rounded-lg" style={{ backgroundColor: `${domain.color}20` }}>
                    <IconComponent className="w-5 h-5" style={{ color: domain.color }} />
                  </div>
                  <div className="font-semibold text-foreground">{domain.name}</div>
              </div>
              {domain.score !== undefined ? (
                <div className="flex items-center gap-4">
                  <Progress value={domain.score} className="h-2 flex-1" indicatorClassName={cn(`bg-[${domain.color}]`)} />
                  <div className="text-lg font-bold" style={{ color: domain.color }}>
                    {domain.score}%
                  </div>
                </div>
              ) : (
                 <div className="text-sm text-muted-foreground italic">
                    Assessment for this domain is not yet complete.
                </div>
              )}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
