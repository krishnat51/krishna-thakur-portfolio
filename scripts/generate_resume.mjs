import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';
import fs from 'fs';
import path from 'path';

async function generateResume() {
  const pdfDoc = await PDFDocument.create();

  const timesBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const timesRoman = await pdfDoc.embedFont(StandardFonts.TimesRoman);
  const timesItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);
  const helvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const helveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const helveticaOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);

  // Colors
  const primaryBlue = rgb(0.118, 0.310, 0.541); // #1E4F8A
  const subHeadingBlue = rgb(0.090, 0.420, 0.600); // #176B99
  const darkText = rgb(0.12, 0.12, 0.12);
  const bodyText = rgb(0.18, 0.18, 0.18);
  const clientText = rgb(0.35, 0.35, 0.35);
  const ruleColor = rgb(0.118, 0.310, 0.541);
  const boxBorder = rgb(0.2, 0.4, 0.65);

  const pageWidth = 595.28; // A4
  const pageHeight = 841.89; // A4
  const margin = 48;
  const contentWidth = pageWidth - margin * 2;

  // ---------------- PAGE 1 ----------------
  const page1 = pdfDoc.addPage([pageWidth, pageHeight]);
  let y = pageHeight - margin;

  // Name
  page1.drawText('KRISHNA THAKUR', {
    x: margin,
    y: y - 24,
    size: 26,
    font: timesBold,
    color: primaryBlue,
  });
  y -= 34;

  // Tagline
  page1.drawText('INFLUENCER MARKETING EXECUTIVE | CREATOR PARTNERSHIPS | SOCIAL MEDIA MARKETING', {
    x: margin,
    y: y - 8,
    size: 8.5,
    font: helveticaBold,
    color: subHeadingBlue,
  });
  y -= 22;

  // Contact box
  const boxHeight = 22;
  page1.drawRectangle({
    x: margin,
    y: y - boxHeight,
    width: contentWidth,
    height: boxHeight,
    borderColor: boxBorder,
    borderWidth: 0.8,
    color: rgb(0.98, 0.99, 1.0),
  });

  // Contact text inside box
  page1.drawText('krishnathakur22k@gmail.com', {
    x: margin + 14,
    y: y - boxHeight + 7,
    size: 9,
    font: helvetica,
    color: primaryBlue,
  });

  const phoneText = '+91 8368942929';
  const phoneWidth = helvetica.widthOfTextAtSize(phoneText, 9);
  page1.drawText(phoneText, {
    x: margin + contentWidth - phoneWidth - 14,
    y: y - boxHeight + 7,
    size: 9,
    font: helvetica,
    color: primaryBlue,
  });
  y -= boxHeight + 14;

  // Summary paragraph (wrapped)
  const summary = "Influencer Marketing Executive with hands-on experience in executing end-to-end influencer campaigns across lifestyle, D2C, food, fashion, and e-commerce brands. Experienced in creator research, outreach, relationship management, campaign coordination, and social media management. Successfully executed 75+ influencer collaborations while managing daily content publishing for multiple brands. B.Com (Hons) student at the University of Delhi with a strong interest in digital marketing and brand growth.";
  
  function wrapText(text, maxWidth, font, fontSize) {
    const words = text.split(' ');
    const lines = [];
    let currentLine = '';

    for (const word of words) {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      const width = font.widthOfTextAtSize(testLine, fontSize);
      if (width <= maxWidth) {
        currentLine = testLine;
      } else {
        if (currentLine) lines.push(currentLine);
        currentLine = word;
      }
    }
    if (currentLine) lines.push(currentLine);
    return lines;
  }

  const summaryLines = wrapText(summary, contentWidth, timesRoman, 9.5);
  for (const line of summaryLines) {
    page1.drawText(line, {
      x: margin,
      y: y - 8,
      size: 9.5,
      font: timesRoman,
      color: darkText,
      lineHeight: 13,
    });
    y -= 13;
  }
  y -= 10;

  // Section Header Helper
  function drawSectionHeader(page, title, currentY) {
    page.drawText(title, {
      x: margin,
      y: currentY - 14,
      size: 14,
      font: timesBold,
      color: primaryBlue,
    });
    const titleWidth = timesBold.widthOfTextAtSize(title, 14);
    page.drawLine({
      start: { x: margin + titleWidth + 12, y: currentY - 10 },
      end: { x: margin + contentWidth, y: currentY - 10 },
      thickness: 0.8,
      color: ruleColor,
    });
    return currentY - 24;
  }

  // --- EXPERIENCE SECTION ---
  y = drawSectionHeader(page1, 'Experience', y);

  // Role 1
  page1.drawCircle({
    x: margin + 4,
    y: y - 5,
    size: 3,
    color: primaryBlue,
  });

  page1.drawText('INFLUENCER MARKETING INTERN (THE DESIGN ALT)', {
    x: margin + 14,
    y: y - 8,
    size: 9.5,
    font: helveticaBold,
    color: darkText,
  });

  const date1 = 'March 2026 – Present';
  const date1Width = helveticaOblique.widthOfTextAtSize(date1, 9);
  page1.drawText(date1, {
    x: margin + contentWidth - date1Width,
    y: y - 8,
    size: 9,
    font: helveticaOblique,
    color: clientText,
  });
  y -= 18;

  page1.drawText('CLIENTS: THE DESIGN CART | POPCORN & CO. | DESI LOCAL CO. | AMANI MART', {
    x: margin + 14,
    y: y - 5,
    size: 8,
    font: helveticaBold,
    color: clientText,
  });
  y -= 13;

  const role1Bullets = [
    'Executed 75+ influencer collaborations across lifestyle, food, fashion, home décor, and e-commerce categories.',
    'Managed end-to-end influencer marketing campaigns for Shark Tank India-featured brands The Design Cart and Popcorn & Co., along with Desi Local Co. (USA) and Amani Mart.',
    'Conducted creator research, influencer outreach, negotiations, onboarding, and relationship management.',
    'Coordinated campaign execution from product dispatch to content approvals, ensuring timely delivery of campaign deliverables.',
    'Built and maintained influencer databases, tracked campaign progress, and supported campaign reporting.',
    'Managed daily social media operations for 8 brands, including content scheduling, caption writing, and maintaining consistent brand communication across platforms.'
  ];

  for (const bullet of role1Bullets) {
    const wrapped = wrapText(bullet, contentWidth - 26, timesRoman, 9);
    for (let i = 0; i < wrapped.length; i++) {
      if (i === 0) {
        page1.drawText('•', {
          x: margin + 14,
          y: y - 6,
          size: 9,
          font: timesRoman,
          color: darkText,
        });
      }
      page1.drawText(wrapped[i], {
        x: margin + 24,
        y: y - 6,
        size: 9,
        font: timesRoman,
        color: bodyText,
      });
      y -= 11.5;
    }
  }
  y -= 6;

  // Role 2
  page1.drawCircle({
    x: margin + 4,
    y: y - 5,
    size: 3,
    color: primaryBlue,
  });

  page1.drawText('VISUAL DESIGN & BRAND ASSOCIATE (FREELANCE)', {
    x: margin + 14,
    y: y - 8,
    size: 9.5,
    font: helveticaBold,
    color: darkText,
  });

  const date2 = '2024-2025';
  const date2Width = helveticaOblique.widthOfTextAtSize(date2, 9);
  page1.drawText(date2, {
    x: margin + contentWidth - date2Width,
    y: y - 8,
    size: 9,
    font: helveticaOblique,
    color: clientText,
  });
  y -= 18;

  page1.drawText('CLIENTS: PARKASH INTERIOR & DECORATORS | MANROVIA ATELIER LLP', {
    x: margin + 14,
    y: y - 5,
    size: 8,
    font: helveticaBold,
    color: clientText,
  });
  y -= 13;

  const role2Bullets = [
    'Designed logos, brand identities, and marketing assets',
    'Created brand-aligned digital creatives',
    'Translated client ideas into compelling visual designs',
    'Maintained consistency across all brand deliverables'
  ];

  for (const bullet of role2Bullets) {
    const wrapped = wrapText(bullet, contentWidth - 26, timesRoman, 9);
    for (let i = 0; i < wrapped.length; i++) {
      if (i === 0) {
        page1.drawText('•', {
          x: margin + 14,
          y: y - 6,
          size: 9,
          font: timesRoman,
          color: darkText,
        });
      }
      page1.drawText(wrapped[i], {
        x: margin + 24,
        y: y - 6,
        size: 9,
        font: timesRoman,
        color: bodyText,
      });
      y -= 11.5;
    }
  }
  y -= 6;

  // Role 3
  page1.drawCircle({
    x: margin + 4,
    y: y - 5,
    size: 3,
    color: primaryBlue,
  });

  page1.drawText('HEADED JMIS VISUAL DESIGN TEAM', {
    x: margin + 14,
    y: y - 8,
    size: 9.5,
    font: helveticaBold,
    color: darkText,
  });

  const date3 = '2022-2023';
  const date3Width = helveticaOblique.widthOfTextAtSize(date3, 9);
  page1.drawText(date3, {
    x: margin + contentWidth - date3Width,
    y: y - 8,
    size: 9,
    font: helveticaOblique,
    color: clientText,
  });
  y -= 16;

  const role3Bullets = [
    'Led the visual design team for school events',
    'Designed branding and digital creatives',
    'Designed the overall layout and visual style of the magazine to ensure a cohesive and engaging presentation.'
  ];

  for (const bullet of role3Bullets) {
    const wrapped = wrapText(bullet, contentWidth - 26, timesRoman, 9);
    for (let i = 0; i < wrapped.length; i++) {
      if (i === 0) {
        page1.drawText('•', {
          x: margin + 14,
          y: y - 6,
          size: 9,
          font: timesRoman,
          color: darkText,
        });
      }
      page1.drawText(wrapped[i], {
        x: margin + 24,
        y: y - 6,
        size: 9,
        font: timesRoman,
        color: bodyText,
      });
      y -= 11.5;
    }
  }
  y -= 10;

  // --- EDUCATION SECTION ---
  y = drawSectionHeader(page1, 'Education', y);

  // School 1: JM International School
  page1.drawCircle({
    x: margin + 4,
    y: y - 5,
    size: 3,
    color: primaryBlue,
  });
  page1.drawText('JM International School', {
    x: margin + 14,
    y: y - 7,
    size: 9.5,
    font: helveticaBold,
    color: darkText,
  });
  y -= 15;

  page1.drawText('•  Class XII (Commerce) | 90% | 2023', {
    x: margin + 20,
    y: y - 5,
    size: 9,
    font: timesRoman,
    color: bodyText,
  });
  y -= 12;

  page1.drawText('•  Class X | 79%', {
    x: margin + 20,
    y: y - 5,
    size: 9,
    font: timesRoman,
    color: bodyText,
  });
  y -= 16;

  // School 2: University of Delhi
  page1.drawCircle({
    x: margin + 4,
    y: y - 5,
    size: 3,
    color: primaryBlue,
  });
  page1.drawText('University of Delhi', {
    x: margin + 14,
    y: y - 7,
    size: 9.5,
    font: helveticaBold,
    color: darkText,
  });
  y -= 15;

  page1.drawText('•  Bachelor of Commerce (Honours) | 2024-2028', {
    x: margin + 20,
    y: y - 5,
    size: 9,
    font: timesRoman,
    color: bodyText,
  });

  // ---------------- PAGE 2 ----------------
  const page2 = pdfDoc.addPage([pageWidth, pageHeight]);
  let y2 = pageHeight - margin;

  y2 = drawSectionHeader(page2, 'Skills', y2);
  y2 -= 10;

  const colWidth = (contentWidth - 30) / 2;
  const col1X = margin;
  const col2X = margin + colWidth + 30;

  // Column 1: Design & Creative Tools
  page2.drawText('Design & Creative Tools', {
    x: col1X,
    y: y2 - 8,
    size: 10,
    font: helveticaBold,
    color: darkText,
  });

  let curY1 = y2 - 24;
  const designTools = [
    'Canva (Advanced)',
    'Adobe Photoshop',
    'UI/UX Design Fundamentals',
    'CapCut/VN Editor'
  ];
  for (const item of designTools) {
    page2.drawText('•  ' + item, {
      x: col1X + 4,
      y: curY1 - 5,
      size: 9.5,
      font: timesRoman,
      color: bodyText,
    });
    curY1 -= 15;
  }

  // Column 2: Core Strengths
  page2.drawText('Core Strengths', {
    x: col2X,
    y: y2 - 8,
    size: 10,
    font: helveticaBold,
    color: darkText,
  });

  let curY2 = y2 - 24;
  const coreStrengths = [
    'Social Media Content Strategy',
    'Creator Outreach & Relationship Management',
    'Negotiation & Coordination',
    'Market Research',
    'Brand Communication'
  ];
  for (const item of coreStrengths) {
    page2.drawText('•  ' + item, {
      x: col2X + 4,
      y: curY2 - 5,
      size: 9.5,
      font: timesRoman,
      color: bodyText,
    });
    curY2 -= 15;
  }

  const pdfBytes = await pdfDoc.save();
  const outputPath = path.join(process.cwd(), 'public', 'Krishna_Thakur_Resume.pdf');
  fs.writeFileSync(outputPath, pdfBytes);
  console.log(`Resume PDF generated successfully at ${outputPath} (${pdfBytes.length} bytes)`);
}

generateResume().catch(console.error);
