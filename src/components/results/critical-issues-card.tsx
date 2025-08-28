'use client';

import React from 'react';
import { XCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Question } from '@/types';

interface CriticalIssuesCardProps {
  issues: (Question & {domainTitle: string})[];
}

export default function CriticalIssuesCard({ issues }: CriticalIssuesCardProps) {
  if (issues.length === 0) return null;

  return (
    <Card className="border-destructive">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-destructive text-2xl">
          <XCircle className="w-7 h-7" />
          Critical Issues
        </CardTitle>
        <p className="text-destructive/90">These items require immediate action to ensure resident safety and regulatory compliance.</p>
      </CardHeader>
      <CardContent className="space-y-4">
        {issues.map((issue, idx) => (
          <div key={idx} className="bg-card border border-destructive/20 rounded-lg p-4">
            <p className="font-bold text-destructive text-sm mb-1">{issue.domainTitle}</p>
            <p className="text-foreground font-medium">{issue.question}</p>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
