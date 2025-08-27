'use client';

import { useState } from 'react';
import { Wand2, Loader2, AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { generateImprovementSuggestions } from '@/ai/flows/generate-improvement-suggestions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

interface AiSuggestionsProps {
  assessmentNotes: string;
}

export function AiSuggestions({ assessmentNotes }: AiSuggestionsProps) {
  const [suggestions, setSuggestions] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetSuggestions = async () => {
    setIsLoading(true);
    setError('');
    setSuggestions('');
    try {
      const result = await generateImprovementSuggestions({ assessmentNotes });
      setSuggestions(result.suggestions);
    } catch (e) {
      setError('Failed to generate suggestions. Please try again.');
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-4">
      <Button
        onClick={handleGetSuggestions}
        disabled={isLoading || !assessmentNotes}
        variant="outline"
        className="border-primary/50 text-primary hover:bg-primary/10 hover:text-primary"
      >
        {isLoading ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Wand2 className="mr-2 h-4 w-4" />
        )}
        Get AI-Powered Suggestions
      </Button>

      {error && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {suggestions && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-primary">
              <Wand2 className="h-5 w-5" />
              Improvement Suggestions
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none text-foreground/90 whitespace-pre-wrap">
              {suggestions}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
