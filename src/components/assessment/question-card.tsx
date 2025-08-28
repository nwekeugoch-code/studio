'use client';

import React, { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { BookOpen, Info, Award, ShieldQuestion } from 'lucide-react';
import type { QualityStatement, Domain, AssessmentAnswer, Rating } from '@/types';
import { AiSuggestions } from './ai-suggestions';
import { cn } from '@/lib/utils';

interface QuestionCardProps {
  question: QualityStatement;
  domain: Domain;
  answerData?: AssessmentAnswer;
  onAnswer: (answer: Rating, evidence: string, actionPlan: string) => void;
}

const ratingOptions: { value: Rating; label: string; color: string, bgColor: string }[] = [
  { value: 'outstanding', label: 'Outstanding', color: 'text-green-700', bgColor: 'bg-green-50 border-green-500' },
  { value: 'good', label: 'Good', color: 'text-blue-700', bgColor: 'bg-blue-50 border-blue-500' },
  { value: 'requiresImprovement', label: 'Requires Improvement', color: 'text-orange-700', bgColor: 'bg-orange-50 border-orange-500' },
  { value: 'inadequate', label: 'Inadequate', color: 'text-red-700', bgColor: 'bg-red-50 border-red-500' }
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
    <Card className="shadow-md overflow-hidden border">
       <div className="p-4 md:p-6">
          <div className="flex items-center gap-3 mb-2">
              <Badge style={{ backgroundColor: `${domain.color}20`, color: domain.color }} className="border-none font-semibold">
                {question.title}
            </Badge>
          </div>
          <h3 className="text-base md:text-lg font-semibold text-foreground leading-snug">
            "{question.statement}"
          </h3>
        </div>
      
      <CardContent className="p-4 md:p-6 pt-0">
        <Accordion type="single" collapsible className="mb-6 -mx-4 md:-mx-6 px-4 md:px-6">
            <AccordionItem value="guidance" className="border-0">
                 <AccordionTrigger className="text-sm md:text-base py-3 hover:no-underline">
                    View Guidance
                </AccordionTrigger>
                <AccordionContent className="pt-2">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-muted rounded-lg p-4 border">
                      <h4 className="flex items-center gap-2 mb-2 font-semibold text-primary"><ShieldQuestion className="w-4 h-4" /> Evidence Categories</h4>
                      <ul className="space-y-1">
                          {question.evidenceCategories.map((line, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="mt-1.5 w-1.5 h-1.5 bg-primary/50 rounded-full shrink-0"></span>
                              {line}
                            </li>
                          ))}
                      </ul>
                    </div>
                     <div className="bg-muted rounded-lg p-4 border">
                      <h4 className="flex items-center gap-2 mb-2 font-semibold text-primary"><BookOpen className="w-4 h-4" /> Vital Data & Documents</h4>
                      <ul className="space-y-1">
                          {question.vitalData.map((line, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="mt-1.5 w-1.5 h-1.5 bg-primary/50 rounded-full shrink-0"></span>
                              {line}
                            </li>
                          ))}
                      </ul>
                    </div>
                    <div className="bg-muted rounded-lg p-4 border md:col-span-2">
                      <h4 className="flex items-center gap-2 mb-2 font-semibold text-primary"><Award className="w-4 h-4" /> 'Outstanding' Reference</h4>
                      <p className="text-sm text-muted-foreground">{question.outstandingReference}</p>
                    </div>
                  </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>


        <div className="mb-6">
          <Label className="text-base font-semibold text-foreground">Select Rating</Label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-2">
            {ratingOptions.map(option => (
              <Button
                key={option.value}
                onClick={() => handleRatingSelect(option.value)}
                variant="outline"
                className={cn(`h-auto py-3 text-sm md:text-base transition-all border-2`, 
                answerData?.answer === option.value 
                  ? `${option.bgColor} ${option.color} border-primary shadow-md`
                  : `border-border hover:${option.bgColor}`
                )}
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
                className="mt-2 w-full p-3 border rounded-lg resize-y min-h-[120px] focus-visible:ring-primary/50"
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
                  className="mt-2 w-full p-3 border rounded-lg resize-y min-h-[120px] focus-visible:ring-orange-500/50"
                />
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
