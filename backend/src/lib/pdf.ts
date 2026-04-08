import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

export interface CertificateData {
  studentName: string;
  courseName: string;
  completionDate: string;
  certId: string;
}

export async function generateCertificatePDF(data: CertificateData): Promise<string> {
  const pdfDoc = await PDFDocument.create();
  const page = pdfDoc.addPage([842, 595]); // A4 Landscape
  const { width, height } = page.getSize();

  const boldFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const regularFont = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const italicFont = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // Background gradient effect (solid + border)
  page.drawRectangle({ x: 0, y: 0, width, height, color: rgb(0.05, 0.02, 0.15) });
  page.drawRectangle({ x: 20, y: 20, width: width - 40, height: height - 40, borderColor: rgb(0.49, 0.39, 0.98), borderWidth: 3 });
  page.drawRectangle({ x: 28, y: 28, width: width - 56, height: height - 56, borderColor: rgb(0.67, 0.57, 0.99), borderWidth: 1 });

  // Corner decorations
  const cornerSize = 40;
  for (const [cx, cy] of [[40, height - 40], [width - 40, height - 40], [40, 40], [width - 40, 40]] as [number, number][]) {
    page.drawCircle({ x: cx, y: cy, size: 8, color: rgb(0.49, 0.39, 0.98) });
  }

  // Header
  page.drawText('✦  SKILLUP  ✦', {
    x: 0, y: height - 90,
    size: 14, font: boldFont,
    color: rgb(0.67, 0.57, 0.99),
    maxWidth: width, lineHeight: 20,
  });

  // Center "SKILLUP" brand
  const brandText = 'SkillUp';
  const brandSize = 28;
  const brandW = boldFont.widthOfTextAtSize(brandText, brandSize);
  page.drawText(brandText, { x: (width - brandW) / 2, y: height - 95, size: brandSize, font: boldFont, color: rgb(0.49, 0.39, 0.98) });

  // Title
  const title = 'CERTIFICATE OF COMPLETION';
  const titleSize = 22;
  const titleW = boldFont.widthOfTextAtSize(title, titleSize);
  page.drawText(title, { x: (width - titleW) / 2, y: height - 145, size: titleSize, font: boldFont, color: rgb(1, 1, 1) });

  // Divider line
  page.drawLine({ start: { x: 120, y: height - 165 }, end: { x: width - 120, y: height - 165 }, thickness: 1, color: rgb(0.49, 0.39, 0.98) });

  // "This is awarded to"
  const subText = 'This is proudly awarded to';
  const subW = italicFont.widthOfTextAtSize(subText, 14);
  page.drawText(subText, { x: (width - subW) / 2, y: height - 205, size: 14, font: italicFont, color: rgb(0.7, 0.7, 0.85) });

  // Student Name
  const nameSize = 40;
  const nameW = boldFont.widthOfTextAtSize(data.studentName, nameSize);
  page.drawText(data.studentName, { x: (width - nameW) / 2, y: height - 265, size: nameSize, font: boldFont, color: rgb(1, 1, 1) });

  // Name underline
  page.drawLine({ start: { x: (width - nameW) / 2 - 20, y: height - 275 }, end: { x: (width + nameW) / 2 + 20, y: height - 275 }, thickness: 1, color: rgb(0.49, 0.39, 0.98) });

  // For completing
  const compText = 'for successfully completing';
  const compW = regularFont.widthOfTextAtSize(compText, 13);
  page.drawText(compText, { x: (width - compW) / 2, y: height - 310, size: 13, font: regularFont, color: rgb(0.7, 0.7, 0.85) });

  // Course name
  const courseSize = 22;
  const courseW = boldFont.widthOfTextAtSize(data.courseName, courseSize);
  page.drawText(data.courseName, { x: (width - courseW) / 2, y: height - 350, size: courseSize, font: boldFont, color: rgb(0.83, 0.76, 1) });

  // Bottom section
  page.drawLine({ start: { x: 120, y: 140 }, end: { x: width - 120, y: 140 }, thickness: 1, color: rgb(0.49, 0.39, 0.98) });

  page.drawText(`Issued: ${data.completionDate}`, { x: 80, y: 110, size: 11, font: regularFont, color: rgb(0.6, 0.6, 0.8) });
  page.drawText(`Certificate ID: ${data.certId}`, { x: 80, y: 90, size: 10, font: regularFont, color: rgb(0.5, 0.5, 0.7) });
  page.drawText(`Verify at: skillup.com/verify/${data.certId}`, { x: 80, y: 70, size: 10, font: italicFont, color: rgb(0.49, 0.39, 0.98) });

  const signText = 'SkillUp Academy';
  const signW = boldFont.widthOfTextAtSize(signText, 13);
  page.drawText(signText, { x: width - signW - 80, y: 110, size: 13, font: boldFont, color: rgb(0.83, 0.76, 1) });
  page.drawText('Director of Education', { x: width - boldFont.widthOfTextAtSize('Director of Education', 10) - 80, y: 90, size: 10, font: regularFont, color: rgb(0.6, 0.6, 0.8) });

  // Serialize
  const pdfBytes = await pdfDoc.save();
  const storageDir = path.join(__dirname, '../../storage/certs');
  if (!fs.existsSync(storageDir)) fs.mkdirSync(storageDir, { recursive: true });
  const filePath = path.join(storageDir, `${data.certId}.pdf`);
  fs.writeFileSync(filePath, pdfBytes);

  return filePath;
}
