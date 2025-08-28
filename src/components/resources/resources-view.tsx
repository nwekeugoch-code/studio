'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileCheck2, ClipboardList } from "lucide-react";
import { generateKloeChecklist, generateFullAssessmentTemplate } from "@/lib/resources";

const resources = [
    {
        title: "Key Lines of Enquiry (KLOE) Checklist",
        description: "A comprehensive checklist covering all KLOEs to ensure you're prepared for inspection.",
        icon: FileCheck2,
        action: generateKloeChecklist,
        fileName: "CQC_KLOE_Checklist.pdf",
    },
    {
        title: "Full Assessment Template",
        description: "A blank template of the full CQC assessment to conduct internal audits and self-assessments.",
        icon: ClipboardList,
        action: generateFullAssessmentTemplate,
        fileName: "CQC_Full_Assessment_Template.pdf",
    },
];

export default function ResourcesView() {
    
    const handleDownload = (action: () => void, fileName: string) => {
        action();
    }

    return (
        <div className="w-full max-w-5xl mx-auto">
            <div className="mb-6 md:mb-8">
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight">Resources</h1>
                <p className="text-sm md:text-base text-muted-foreground mt-2">
                    Download helpful templates, checklists, and tools to prepare for your CQC assessment.
                </p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2">
                {resources.map((resource, index) => (
                    <Card key={index} className="flex flex-col">
                        <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-4">
                            <div className="p-3 bg-primary/10 rounded-lg text-primary">
                                <resource.icon className="w-6 h-6" />
                            </div>
                            <div className="flex-1">
                                <CardTitle>{resource.title}</CardTitle>
                                <CardDescription className="mt-1">{resource.description}</CardDescription>
                            </div>
                        </CardHeader>
                        <CardContent className="flex-1 flex items-end">
                            <Button className="w-full mt-4" onClick={() => handleDownload(resource.action, resource.fileName)}>
                                <Download className="mr-2 h-4 w-4" />
                                Download PDF
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
