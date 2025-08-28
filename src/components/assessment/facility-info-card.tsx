'use client';

import React from 'react';
import { Building, Pencil } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import type { FacilityInfo } from '@/types';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Button } from '@/components/ui/button';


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
    <>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-lg text-primary">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground truncate">{facilityInfo.name}</h2>
            <p className="text-sm text-muted-foreground">{facilityInfo.manager}</p>
          </div>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-muted-foreground flex-shrink-0">
                <Pencil className="w-4 h-4"/>
                <span className="sr-only">Edit Facility Information</span>
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>Facility Information</SheetTitle>
              <SheetDescription>
                Update the details for the facility being assessed.
              </SheetDescription>
            </SheetHeader>
            <div className="space-y-4 py-4">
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
               <div>
                <Label htmlFor="type" className="text-sm font-semibold">Facility Type</Label>
                <Input
                  id="type"
                  name="type"
                  type="text"
                  value={facilityInfo.type}
                  onChange={handleInputChange}
                  placeholder="e.g., Residential Care"
                  className="mt-1"
                />
              </div>
               <div>
                <Label htmlFor="registrationNumber" className="text-sm font-semibold">Registration No.</Label>
                <Input
                  id="registrationNumber"
                  name="registrationNumber"
                  type="text"
                  value={facilityInfo.registrationNumber}
                  onChange={handleInputChange}
                  placeholder="e.g., CQC123456"
                  className="mt-1"
                />
              </div>
               <div>
                <Label htmlFor="address" className="text-sm font-semibold">Address</Label>
                <Input
                  id="address"
                  name="address"
                  type="text"
                  value={facilityInfo.address}
                  onChange={handleInputChange}
                  placeholder="Enter full address"
                  className="mt-1"
                />
              </div>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
