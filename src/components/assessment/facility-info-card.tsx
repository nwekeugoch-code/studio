'use client';

import React from 'react';
import { Building } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { FacilityInfo } from '@/types';

interface FacilityInfoCardProps {
  facilityInfo: FacilityInfo;
  setFacilityInfo: React.Dispatch<React.SetStateAction<FacilityInfo>>;
}

export function FacilityInfoCard({ facilityInfo, setFacilityInfo }: FacilityInfoCardProps) {
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFacilityInfo(prev => ({ ...prev, [name]: value }));
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl">
          <Building className="w-5 h-5 text-primary" />
          Facility Information
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <Label htmlFor="name" className="text-sm font-semibold">Facility Name</Label>
          <Input
            id="name"
            name="name"
            type="text"
            value={facilityInfo.name}
            onChange={handleInputChange}
            placeholder="Enter facility name"
            className="mt-1"
          />
        </div>
        <div>
          <Label htmlFor="manager" className="text-sm font-semibold">Manager Name</Label>
          <Input
            id="manager"
            name="manager"
            type="text"
            value={facilityInfo.manager}
            onChange={handleInputChange}
            placeholder="Enter manager name"
            className="mt-1"
          />
        </div>
      </CardContent>
    </Card>
  );
}
