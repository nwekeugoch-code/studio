'use client';

import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import type { CQCData } from '@/types';

interface DomainNavigationProps {
  cqcDomains: CQCData;
  progress: { [key: string]: number };
  currentDomain: string;
  setCurrentDomain: (domain: string) => void;
}

export function DomainNavigation({ cqcDomains, progress, currentDomain, setCurrentDomain }: DomainNavigationProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="text-xl">CQC Domains</CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {Object.entries(cqcDomains).map(([key, domain]) => {
          const IconComponent = domain.icon;
          const domainProgress = progress[key] || 0;

          return (
            <button
              key={key}
              onClick={() => setCurrentDomain(key)}
              className={cn(
                'w-full text-left p-4 rounded-lg transition-all duration-300 border-2',
                currentDomain === key
                  ? 'bg-primary/10 border-primary/50 shadow-md'
                  : 'bg-card hover:bg-muted/50 border-transparent hover:border-border'
              )}
            >
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2 rounded-lg" style={{ backgroundColor: `${domain.color}20` }}>
                  <IconComponent className="w-5 h-5" style={{ color: domain.color }} />
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-foreground">{domain.title}</div>
                  <div className="text-xs text-muted-foreground">{domain.subtitle}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 mt-3">
                <Progress value={domainProgress} indicatorColor={`bg-[${domain.color}]`} className="h-1.5" />
                <span className="text-xs font-semibold" style={{ color: domain.color }}>
                  {Math.round(domainProgress)}%
                </span>
              </div>
            </button>
          );
        })}
      </CardContent>
    </Card>
  );
}
