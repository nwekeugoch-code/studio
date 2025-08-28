import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { cqcDomains } from '@/data/cqc-data';

const generatePdfScaffold = (title: string, subtitle: string) => {
    const doc = new jsPDF();
    const pageHeight = doc.internal.pageSize.height;
    let yPos = 20;

    doc.setFontSize(20);
    doc.setFont('helvetica', 'bold');
    doc.text('CQC Assessment Resource', doc.internal.pageSize.width / 2, yPos, { align: 'center' });
    yPos += 15;

    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text(title, 14, yPos);
    yPos += 7;
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(doc.splitTextToSize(subtitle, 180), 14, yPos);
    yPos += 10;
    
    return { doc, pageHeight, yPos };
};

export const generateKloeChecklist = () => {
    const { doc, pageHeight, yPos: initialYPos } = generatePdfScaffold(
        'Quality Statement Checklist',
        'Use this checklist to self-assess your service against the CQC\'s Quality Statements. For each statement, consider what evidence you have to demonstrate your performance.'
    );
    let yPos = initialYPos;

    Object.values(cqcDomains).forEach(domain => {
        if (yPos > pageHeight - 30) {
            doc.addPage();
            yPos = 20;
        }

        doc.setFontSize(14);
        doc.setFont('helvetica', 'bold');
        doc.text(domain.title, 14, yPos);
        yPos += 8;

        domain.qualityStatements.forEach(qs => {
             const evidenceContent = qs.evidenceCategories.map(ec => `☐ ${ec}`).join('\n');
             const questionText = `Quality Statement: ${qs.title}`;
             const statementText = `"${qs.statement}"`;
             const content = `Evidence Categories to Consider:\n${evidenceContent}`;
             
             const questionHeight = doc.getTextDimensions(doc.splitTextToSize(questionText, 180)).h;
             const statementHeight = doc.getTextDimensions(doc.splitTextToSize(statementText, 180)).h;
             const contentHeight = doc.getTextDimensions(doc.splitTextToSize(content, 180)).h;

             if (yPos + questionHeight + statementHeight + contentHeight > pageHeight - 20) {
                doc.addPage();
                yPos = 20;
             }

             doc.setFontSize(11);
             doc.setFont('helvetica', 'bold');
             doc.text(doc.splitTextToSize(questionText, 180), 14, yPos);
             yPos += questionHeight;

             doc.setFontSize(10);
             doc.setFont('helvetica', 'italic');
             doc.text(doc.splitTextToSize(statementText, 180), 14, yPos);
             yPos += statementHeight + 4;

             doc.setFont('helvetica', 'normal');
             doc.text(doc.splitTextToSize(content, 180), 16, yPos);
             yPos += contentHeight + 8;
             
             doc.setDrawColor(220);
             doc.line(14, yPos - 4, 196, yPos - 4);
        });
        yPos += 5;
    });

    doc.save('CQC_Quality_Statement_Checklist.pdf');
};


export const generateFullAssessmentTemplate = () => {
    const { doc, pageHeight, yPos: initialYPos } = generatePdfScaffold(
        'Full Assessment Template',
        'This blank template can be used to conduct a full internal CQC assessment based on the new Quality Statements framework. Fill in the details for each statement to build a comprehensive picture of your service\'s quality and compliance.'
    );
    let yPos = initialYPos;

    const addSection = (text: string) => {
        const height = doc.getTextDimensions(text).h + 25;
        if (yPos + height > pageHeight - 20) {
            doc.addPage();
            yPos = 20;
        }
        doc.setFontSize(10);
        doc.setFont('helvetica', 'normal');
        doc.text(text, 16, yPos);
        doc.setDrawColor(200);
        doc.rect(14, yPos - 5, 182, height - 15);
        yPos += height;
    };

    Object.values(cqcDomains).forEach(domain => {
        if (yPos > pageHeight - 30) {
            doc.addPage();
            yPos = 20;
        }

        doc.setFontSize(16);
        doc.setFont('helvetica', 'bold');
        doc.text(`Domain: ${domain.title}`, 14, yPos);
        yPos += 10;

        domain.qualityStatements.forEach(qs => {
            const questionText = `Quality Statement: ${qs.title}`;
            const statementText = `"${qs.statement}"`;
            const questionHeight = doc.getTextDimensions(doc.splitTextToSize(questionText, 180)).h;
            const statementHeight = doc.getTextDimensions(doc.splitTextToSize(statementText, 180)).h;

            if (yPos + questionHeight + statementHeight + 120 > pageHeight - 20) { // Approx height for fields
                doc.addPage();
                yPos = 20;
            }

            doc.setFontSize(11);
            doc.setFont('helvetica', 'bold');
            doc.text(doc.splitTextToSize(questionText, 180), 14, yPos);
            yPos += questionHeight;

            doc.setFontSize(10);
            doc.setFont('helvetica', 'italic');
            doc.text(doc.splitTextToSize(statementText, 180), 14, yPos);
            yPos += statementHeight + 4;
            
            doc.setFontSize(10);
            doc.setFont('helvetica', 'bold');
            doc.text('Rating (circle one):', 16, yPos);
            doc.setFont('helvetica', 'normal');
            doc.text('Outstanding  /  Good  /  Requires Improvement  /  Inadequate', 55, yPos);
            yPos += 10;

            addSection('Evidence and Notes:');
            addSection('Action Plan and Improvement Strategy:');

            doc.setLineDashPattern([1, 1], 0);
            doc.line(14, yPos, 196, yPos);
            doc.setLineDashPattern([], 0);
            yPos += 5;
        });
    });

    doc.save('CQC_Full_Assessment_Template.pdf');
};
