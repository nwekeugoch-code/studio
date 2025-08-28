'use client';

import React from 'react';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import type { CQCData } from '@/types';
import { cn } from '@/lib/utils';
import { Progress } from '@/components/ui/progress';

interface DomainNavigationProps {
  cqcDomains: CQCData;
  progress: { [key: string]: number };
  currentDomain: string;
  setCurrentDomain: (domain: string) => void;
  showResults: boolean;
  setShowResults: (show: boolean) => void;
}

export function DomainNavigation({
  cqcDomains,
  progress,
  currentDomain,
  setCurrentDomain,
  showResults,
  setShowResults,
}: DomainNavigationProps) {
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
                  setShowResults(false)
                }}
                isActive={currentDomain === key && !showResults}
                className="h-auto p-3 flex-col items-start"
              >
                <div className="flex items-center gap-3 w-full">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: `${domain.color}20` }}>
                    <IconComponent className="w-5 h-5" style={{ color: domain.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold text-base">{domain.title}</div>
                    <div className="text-xs text-muted-foreground">{domain.subtitle}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 w-full">
                  <Progress value={domainProgress} indicatorClassName={cn(`bg-[${domain.color}]`)} className="h-1.5" />
                  <span className="text-xs font-semibold w-10 text-right" style={{ color: domain.color }}>
                    {Math.round(domainProgress)}%
                  </span>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          );
        })}
      </SidebarMenu>
    </>
  );
}
