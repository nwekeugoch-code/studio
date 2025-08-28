'use client';

import React from 'react';
import { XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { QualityStatement } from '@/types';

interface CriticalIssuesCardProps {
  issues: (QualityStatement & {domainTitle: string})[];
}

export default function CriticalIssuesCard({ issues }: CriticalIssuesCardProps) {
  if (issues.length === 0) return null;

  return (
    <Card className="border-destructive">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-destructive text-2xl">
          <XCircle className="w-7 h-7" />
          Inadequate Ratings
        </CardTitle>
        <p className="text-destructive/90">These items have been rated as 'Inadequate' and may require immediate action to ensure resident safety and regulatory compliance.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {issues.map((issue, idx) => (
          <div key={idx} className="bg-card border border-destructive/20 rounded-lg p-4">
            <p className="font-bold text-destructive text-sm mb-1">{issue.domainTitle}</p>
            <p className="text-foreground font-medium">{issue.title}</p>
             <p className="text-sm text-muted-foreground mt-1">{issue.statement}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
