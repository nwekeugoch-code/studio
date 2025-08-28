'use client';

import React from 'react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import type { CQCData } from '@/types';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';
import { Button } from '@/components/ui/button';
import { BarChart3, FileText } from 'lucide-react';

type View = 'assessment' | 'results' | 'resources';

interface DomainNavigationProps {
  cqcDomains: CQCData;
  progress: { [key: string]: number };
  currentDomain: string;
  setCurrentDomain: (domain: string) => void;
  activeView: View;
  setActiveView: (view: View) => void;
}

export function DomainNavigation({
  cqcDomains,
  progress,
  currentDomain,
  setCurrentDomain,
  activeView,
  setActiveView,
}: DomainNavigationProps) {
  const totalProgress = Math.round(Object.values(progress).reduce((a,b) => a + b, 0) / Object.keys(cqcDomains).length);

  return (
    <>
      <div className="p-2 pt-4">
        <div className="px-2 text-xs font-semibold text-sidebar-foreground/70 uppercase tracking-wider">Domains</div>
      </div>
      <SidebarMenu className="p-2">
        {Object.entries(cqcDomains).map(([key, domain]) => {
          const IconComponent = domain.icon;
          const domainProgress = progress[key] || 0;

          return (
            <SidebarMenuItem key={key}>
              <SidebarMenuButton
                onClick={() => {
                  setCurrentDomain(key)
                  setActiveView('assessment')
                }}
                isActive={currentDomain === key && activeView === 'assessment'}
                className="h-auto p-2.5"
              >
                <div className="flex items-center gap-3 w-full">
                   <div className="p-2 rounded-lg" style={{ backgroundColor: `${domain.color}20` }}>
                    <IconComponent className="w-5 h-5" style={{ color: domain.color }} />
                  </div>
                  <div className="flex-1 overflow-hidden">
                    <div className="font-semibold text-base truncate">{domain.title}</div>
                  </div>
                  <span className="text-xs font-mono w-12 text-right" style={{ color: domain.color }}>
                    {Math.round(domainProgress)}%
                  </span>
                </div>
                 <Progress value={domainProgress} indicatorClassName={cn(`bg-[${domain.color}]`)} className="h-1 w-full mt-2" />
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>

      <div className="p-2">
        <div className="px-2 text-xs font-semibold text-sidebar-foreground/70 uppercase tracking-wider">Tools</div>
      </div>
      <SidebarMenu className="p-2">
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={() => setActiveView('resources')}
              isActive={activeView === 'resources'}
            >
              <FileText />
              <span>Resources</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
      </SidebarMenu>
      
      <div className="p-4 mt-auto">
         <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <span>Overall Progress</span>
            <span className="font-semibold">{totalProgress}%</span>
        </div>
        <Progress value={totalProgress} className="h-2" />
        <Button 
          variant={activeView === 'results' ? 'default' : 'outline'} 
          className="w-full mt-4" 
          onClick={() => setActiveView('results')}
        >
          <BarChart3 className="mr-2 h-4 w-4" />
          View Results
        </Button>
      </div>
    </>
  );
}
