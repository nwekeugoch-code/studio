'use client';

import { FileText } from 'lucide-react';

interface HeaderProps {
  children: React.ReactNode;
}

export function Header({ children }: HeaderProps) {
  return (
    <header className="bg-card/95 backdrop-blur-sm border-b sticky top-0 z-40">
      <div className="w-full mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3 md:gap-4">
            <div className="p-2 bg-primary rounded-lg text-primary-foreground">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-bold text-foreground">CareQuality Insights</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Comprehensive CQC Assessment Tool</p>
            </div>
          </div>
          <div className="flex items-center gap-2 md:gap-4">
            {children}
          </div>
        </div>
      </div>
    </header>
  );
}
