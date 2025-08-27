'use client';

import React from 'react';
import { AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface ActionPlansCardProps {
  improvements: {
    question: string;
    domain: string;
    actionPlan: string;
  }[];
}

export default function ActionPlansCard({ improvements }: ActionPlansCardProps) {
  if (improvements.length === 0) return null;
  
  return (
    <Card className="shadow-lg border-orange-500/50 bg-orange-500/5">
      <CardHeader>
        <CardTitle className="flex items-center gap-3 text-orange-600 text-2xl">
          <AlertCircle className="w-8 h-8" />
          Improvement Action Plans
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {improvements.map((item, idx) => (
          <div key={idx} className="bg-card border border-orange-500/20 rounded-lg p-4">
            <Badge variant="outline" className="mb-2 border-orange-500/50 text-orange-600">{item.domain}</Badge>
            <p className="text-foreground mb-2">{item.question}</p>
            {item.actionPlan && (
              <div className="bg-orange-500/10 border border-orange-500/20 rounded p-3">
                <p className="text-sm font-semibold text-orange-700 mb-1">Action Plan:</p>
                <p className="text-sm text-orange-700/90 whitespace-pre-wrap">{item.actionPlan}</p>
              </div>
            )}
             {!item.actionPlan && (
                <div className="bg-orange-500/10 border border-orange-500/20 rounded p-3">
                    <p className="text-sm text-orange-700/90">No action plan has been created for this issue.</p>
                </div>
            )}
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
