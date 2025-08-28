'use client';

import React, { useState, useEffect } from 'react';
import { Building, Pencil } from 'lucide-react';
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
  SheetClose,
} from "@/components/ui/sheet"
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';


interface FacilityInfoCardProps {
  facilityInfo: FacilityInfo;
  setFacilityInfo: React.Dispatch<React.SetStateAction<FacilityInfo>>;
}

export function FacilityInfoCard({ facilityInfo, setFacilityInfo }: FacilityInfoCardProps) {
  const [localFacilityInfo, setLocalFacilityInfo] = useState<FacilityInfo>(facilityInfo);

  useEffect(() => {
    setLocalFacilityInfo(facilityInfo);
  }, [facilityInfo]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalFacilityInfo(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSave = () => {
    setFacilityInfo(localFacilityInfo);
  }

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-primary/10 rounded-lg text-primary">
            <Building className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-foreground truncate">{facilityInfo.name || 'Facility Name'}</h2>
            <p className="text-sm text-muted-foreground">{facilityInfo.manager || 'Manager Name'}</p>
          </div>
        </div>
        <Sheet onOpenChange={(open) => { if (!open) handleSave() } }>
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
                Update the details for the facility being assessed. Click close to save changes.
              </SheetDescription>
            </SheetHeader>
            <ScrollArea className="h-[calc(100vh-12rem)]">
              <div className="space-y-4 py-4 pr-6">
                <div>
                  <Label htmlFor="name" className="text-sm font-medium">Facility Name</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={localFacilityInfo.name}
                    onChange={handleInputChange}
                    placeholder="Enter facility name"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="manager" className="text-sm font-medium">Manager Name</Label>
                  <Input
                    id="manager"
                    name="manager"
                    type="text"
                    value={localFacilityInfo.manager}
                    onChange={handleInputChange}
                    placeholder="Enter manager name"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="type" className="text-sm font-medium">Facility Type</Label>
                  <Input
                    id="type"
                    name="type"
                    type="text"
                    value={localFacilityInfo.type}
                    onChange={handleInputChange}
                    placeholder="e.g., Residential Care"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="bedCount" className="text-sm font-medium">Bed Count</Label>
                  <Input
                    id="bedCount"
                    name="bedCount"
                    type="text"
                    value={localFacilityInfo.bedCount}
                    onChange={handleInputChange}
                    placeholder="e.g., 50"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="registrationNumber" className="text-sm font-medium">Registration No.</Label>
                  <Input
                    id="registrationNumber"
                    name="registrationNumber"
                    type="text"
                    value={localFacilityInfo.registrationNumber}
                    onChange={handleInputChange}
                    placeholder="e.g., CQC123456"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="address" className="text-sm font-medium">Address</Label>
                  <Input
                    id="address"
                    name="address"
                    type="text"
                    value={localFacilityInfo.address}
                    onChange={handleInputChange}
                    placeholder="Enter full address"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone" className="text-sm font-medium">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="text"
                    value={localFacilityInfo.phone}
                    onChange={handleInputChange}
                    placeholder="e.g., 01234 567890"
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-sm font-medium">Email Address</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={localFacilityInfo.email}
                    onChange={handleInputChange}
                    placeholder="e.g., manager@facility.com"
                    className="mt-1"
                  />
                </div>
              </div>
            </ScrollArea>
             <SheetClose asChild>
                <Button onClick={handleSave} className="w-full mt-4">Save Changes</Button>
            </SheetClose>
          </SheetContent>
        </Sheet>
      </div>
    </>
  );
}
