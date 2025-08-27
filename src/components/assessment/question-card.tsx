'use client';

import React, { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { BookOpen, Info, Award } from 'lucide-react';
import type { Question, Domain, AssessmentAnswer, Rating } from '@/types';
import { AiSuggestions } from './ai-suggestions';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
  question: Question;
  domain: Domain;
  answerData?: AssessmentAnswer;
  onAnswer: (answer: Rating, evidence: string, actionPlan: string) => void;
}

const ratingOptions: { value: Rating; label: string; color: string }[] = [
  { value: 'outstanding', label: 'Outstanding', color: 'border-green-500 hover:bg-green-50 text-green-700' },
  { value: 'good', label: 'Good', color: 'border-blue-500 hover:bg-blue-50 text-blue-700' },
  { value: 'requiresImprovement', label: 'Requires Improvement', color: 'border-orange-500 hover:bg-orange-50 text-orange-700' },
  { value: 'inadequate', label: 'Inadequate', color: 'border-red-500 hover:bg-red-50 text-red-700' }
];

export default function QuestionCard({ question, domain, answerData, onAnswer }: QuestionCardProps) {
  const [evidence, setEvidence] = useState(answerData?.evidence || '');
  const [actionPlan, setActionPlan] = useState(answerData?.actionPlan || '');

  const handleRatingSelect = (rating: Rating) => {
    onAnswer(rating, evidence, actionPlan);
  };

  const handleEvidenceChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setEvidence(e.target.value);
    if(answerData?.answer) {
      onAnswer(answerData.answer, e.target.value, actionPlan);
    }
  };

  const handleActionPlanChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setActionPlan(e.target.value);
     if(answerData?.answer) {
      onAnswer(answerData.answer, evidence, e.target.value);
    }
  };

  return (
    <Card className="shadow-lg overflow-hidden">
      <Accordion type="single" collapsible>
        <AccordionItem value={question.id} className="border-b-0">
          <AccordionTrigger className="p-6 text-left hover:no-underline hover:bg-muted/50">
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                 <Badge style={{ backgroundColor: `${domain.color}20`, color: domain.color }} className="border-none">
                    {question.category}
                </Badge>
                {question.weight === 'critical' && (
                   <Badge variant="destructive">CRITICAL</Badge>
                )}
              </div>
              <h3 className="text-lg font-semibold text-foreground leading-snug">
                {question.question}
              </h3>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-6 pb-6 bg-muted/30">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-card rounded-lg p-4 border">
                <h4 className="flex items-center gap-2 mb-2 font-semibold text-primary"><Info className="w-4 h-4" /> Assessment Guidance</h4>
                <p className="text-sm text-muted-foreground">{question.guidance}</p>
              </div>
               <div className="bg-card rounded-lg p-4 border">
                <h4 className="flex items-center gap-2 mb-2 font-semibold text-primary"><BookOpen className="w-4 h-4" /> Key Lines of Enquiry</h4>
                 <ul className="space-y-1">
                    {question.keyLines.map((line, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 w-1.5 h-1.5 bg-primary/50 rounded-full shrink-0"></span>
                        {line}
                      </li>
                    ))}
                 </ul>
              </div>
              <div className="bg-card rounded-lg p-4 border md:col-span-2">
                <h4 className="flex items-center gap-2 mb-2 font-semibold text-primary"><Award className="w-4 h-4" /> Rating Benchmarks</h4>
                <div className="space-y-1 text-sm text-muted-foreground">
                  {Object.entries(question.benchmarks).map(([level, description]) => (
                     <p key={level}>
                      <span className={cn('font-semibold', {
                        'text-green-600': level === 'outstanding',
                        'text-blue-600': level === 'good',
                        'text-orange-600': level === 'requiresImprovement',
                        'text-red-600': level === 'inadequate',
                      })}>
                        {level.charAt(0).toUpperCase() + level.slice(1).replace('I', ' I')}:
                      </span> {description}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      <CardContent className="p-6 bg-card">
        <div className="mb-6">
          <Label className="text-base font-semibold">Select Rating</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
            {ratingOptions.map(option => (
              <Button
                key={option.value}
                onClick={() => handleRatingSelect(option.value)}
                variant="outline"
                className={cn(`h-auto py-3 text-base transition-all border-2`, option.color, {
                  'bg-primary/10 border-primary shadow-md': answerData?.answer === option.value
                })}
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>

        {answerData && (
          <div className="space-y-6">
            <div>
              <Label htmlFor={`evidence-${question.id}`} className="text-base font-semibold">Evidence and Notes</Label>
              <Textarea
                id={`evidence-${question.id}`}
                value={evidence}
                onChange={handleEvidenceChange}
                placeholder="Document your evidence, observations, and supporting information..."
                className="mt-2 w-full p-3 border-2 rounded-lg resize-y min-h-[120px] focus-visible:ring-primary/50"
              />
            </div>
            
            <AiSuggestions assessmentNotes={evidence} />

            {(answerData.answer === 'inadequate' || answerData.answer === 'requiresImprovement') && (
              <div>
                <Label htmlFor={`action-${question.id}`} className="text-base font-semibold">Action Plan and Improvement Strategy</Label>
                <Textarea
                  id={`action-${question.id}`}
                  value={actionPlan}
                  onChange={handleActionPlanChange}
                  placeholder="Outline specific actions, timelines, and responsible parties for improvement..."
                  className="mt-2 w-full p-3 border-2 rounded-lg resize-y min-h-[120px] focus-visible:ring-orange-500/50 border-orange-500/50"
                />
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
