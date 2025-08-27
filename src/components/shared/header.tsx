'use client';

import { FileText, BarChart3 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface HeaderProps {
  showResults: boolean;
  onToggleView: () => void;
}

export function Header({ showResults, onToggleView }: HeaderProps) {
  return (
    <header className="bg-card shadow-sm border-b sticky top-0 z-40">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 md:p-3 bg-primary rounded-lg text-primary-foreground">
              <FileText className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold text-foreground">CareQuality Insights</h1>
              <p className="text-xs md:text-sm text-muted-foreground hidden sm:block">Comprehensive CQC Assessment Tool</p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            <Button
              onClick={onToggleView}
              variant={showResults ? "outline" : "default"}
              className="transition-all duration-300"
              size="sm"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              {showResults ? 'Assessment' : 'View Results'}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
