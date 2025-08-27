'use client';

import { FileText, BarChart3, PanelLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  showResults: boolean;
  onToggleView: () => void;
}

export function Header({ showResults, onToggleView }: HeaderProps) {
  return (
    <header className="bg-card shadow-sm border-b sticky top-0 z-40">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-primary rounded-lg text-primary-foreground">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-foreground">CareQuality Insights</h1>
              <p className="text-sm text-muted-foreground hidden sm:block">Comprehensive Care Quality Commission Assessment Tool</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <Button
              onClick={onToggleView}
              variant={showResults ? "outline" : "default"}
              className="transition-all duration-300"
            >
              <BarChart3 className="w-4 h-4 mr-2" />
              {showResults ? 'Assessment Mode' : 'View Results'}
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
