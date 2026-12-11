import { RESUME_DATA } from '../data/resumeData';

type PdfFont = 'F1' | 'F2' | 'F3'; // F1 = Helvetica, F2 = Helvetica-Bold, F3 = Helvetica-Oblique

interface PdfLine {
  text: string;
  font: PdfFont;
  size: number;
  x: number;
  y: number;
  color?: [number, number, number];
  ruleBelow?: boolean;
  alignRightAt?: number;
}

const MARGIN_X = 42;
const RIGHT_X = 570;

function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u2192/g, '->')
    .replace(/\u00D7/g, 'x')
    .replace(/\u00B7/g, '|')
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function estimateTextWidth(text: string, size: number, font: PdfFont): number {
  const avgFactor = font === 'F2' ? 0.54 : 0.49;
  return text.length * size * avgFactor;
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxChars) {
      current += ` ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildResumePages(): PdfLine[][] {
  const topY = 758;
  const bottomY = 40;

  const pages: PdfLine[][] = [[]];
  let currentPage = pages[0];
  let y = topY;

  const ensureSpace = (needed: number) => {
    if (y - needed < bottomY) {
      currentPage = [];
      pages.push(currentPage);
      y = topY;
    }
  };

  const addSectionTitle = (title: string) => {
    ensureSpace(24);
    y -= 6;
    currentPage.push({
      text: title.toUpperCase(),
      font: 'F2',
      size: 10,
      x: MARGIN_X,
      y,
      color: [0.06, 0.09, 0.16],
      ruleBelow: true,
    });
    y -= 13;
  };

  const { heading, education, skills, projects, publications, achievements } = RESUME_DATA;

  // Heading block (left + right columns)
  currentPage.push({
    text: heading.name,
    font: 'F2',
    size: 17,
    x: MARGIN_X,
    y,
    color: [0.04, 0.06, 0.12],
  });
  currentPage.push({
    text: `Mobile: ${heading.mobile}`,
    font: 'F1',
    size: 8.8,
    x: RIGHT_X,
    y,
    color: [0.15, 0.19, 0.27],
    alignRightAt: RIGHT_X,
  });
  y -= 13;

  currentPage.push({
    text: `Portfolio: ${heading.portfolioLabel}`,
    font: 'F1',
    size: 8.8,
    x: MARGIN_X,
    y,
    color: [0.15, 0.19, 0.27],
  });
  currentPage.push({
    text: `Email: ${heading.email}`,
    font: 'F1',
    size: 8.8,
    x: RIGHT_X,
    y,
    color: [0.15, 0.19, 0.27],
    alignRightAt: RIGHT_X,
  });
  y -= 11;

  currentPage.push({
    text: `Github: ${heading.githubLabel}`,
    font: 'F1',
    size: 8.8,
    x: MARGIN_X,
    y,
    color: [0.15, 0.19, 0.27],
  });
  currentPage.push({
    text: `Linkedin: ${heading.linkedinLabel}`,
    font: 'F1',
    size: 8.8,
    x: RIGHT_X,
    y,
    color: [0.15, 0.19, 0.27],
    alignRightAt: RIGHT_X,
  });
  y -= 10;

  // Education
  addSectionTitle('Education');
  for (const edu of education) {
    ensureSpace(26);
    currentPage.push({
      text: edu.institution,
      font: 'F2',
      size: 9.2,
      x: MARGIN_X,
      y,
      color: [0.05, 0.08, 0.14],
    });
    currentPage.push({
      text: edu.location,
      font: 'F1',
      size: 9,
      x: RIGHT_X,
      y,
      color: [0.15, 0.19, 0.27],
      alignRightAt: RIGHT_X,
    });
    y -= 11;

    currentPage.push({
      text: edu.degree,
      font: 'F3',
      size: 8.8,
      x: MARGIN_X,
      y,
      color: [0.22, 0.26, 0.34],
    });
    currentPage.push({
      text: edu.period,
      font: 'F3',
      size: 8.8,
      x: RIGHT_X,
      y,
      color: [0.22, 0.26, 0.34],
      alignRightAt: RIGHT_X,
    });
    y -= 13;
  }

  // Skills
  addSectionTitle('Skills');
  for (const group of skills) {
    const lineText = `${group.category}: ${group.items}`;
    for (const wrapped of wrapText(lineText, 108)) {
      ensureSpace(12);
      currentPage.push({
        text: wrapped,
        font: 'F1',
        size: 8.8,
        x: MARGIN_X,
        y,
        color: [0.12, 0.16, 0.23],
      });
      y -= 11;
    }
  }

  // Projects
  addSectionTitle('Projects');
  for (const project of projects) {
    ensureSpace(40);
    currentPage.push({
      text: project.title,
      font: 'F2',
      size: 9.2,
      x: MARGIN_X,
      y,
      color: [0.05, 0.08, 0.14],
    });
    currentPage.push({
      text: project.period,
      font: 'F1',
      size: 8.8,
      x: RIGHT_X,
      y,
      color: [0.15, 0.19, 0.27],
      alignRightAt: RIGHT_X,
    });
    y -= 11;

    currentPage.push({
      text: project.subtitle,
      font: 'F3',
      size: 8.6,
      x: MARGIN_X,
      y,
      color: [0.25, 0.29, 0.37],
    });
    y -= 11.5;

    for (const bullet of project.bullets) {
      const wrapped = wrapText(`- ${bullet}`, 104);
      for (const line of wrapped) {
        ensureSpace(11);
        currentPage.push({
          text: line,
          font: 'F1',
          size: 8.5,
          x: MARGIN_X + 8,
          y,
          color: [0.12, 0.16, 0.23],
        });
        y -= 10.5;
      }
    }
    y -= 3;
  }

  // Publications
  addSectionTitle('Publications');
  for (const pub of publications) {
    ensureSpace(36);
    currentPage.push({
      text: `${pub.title} [DOI: ${pub.doiUrl}]`,
      font: 'F2',
      size: 9,
      x: MARGIN_X,
      y,
      color: [0.05, 0.08, 0.14],
    });
    currentPage.push({
      text: pub.date,
      font: 'F1',
      size: 8.8,
      x: RIGHT_X,
      y,
      color: [0.15, 0.19, 0.27],
      alignRightAt: RIGHT_X,
    });
    y -= 11;

    currentPage.push({
      text: pub.venue,
      font: 'F3',
      size: 8.6,
      x: MARGIN_X,
      y,
      color: [0.25, 0.29, 0.37],
    });
    y -= 11.5;

    for (const bullet of pub.bullets) {
      const wrapped = wrapText(`- ${bullet}`, 104);
      for (const line of wrapped) {
        ensureSpace(11);
        currentPage.push({
          text: line,
          font: 'F1',
          size: 8.5,
          x: MARGIN_X + 8,
          y,
          color: [0.12, 0.16, 0.23],
        });
        y -= 10.5;
      }
    }
    y -= 2;
  }

  // Certifications and Technical Achievements
  addSectionTitle('Certifications and Technical Achievements');
  for (const item of achievements) {
    ensureSpace(12);
    currentPage.push({
      text: `- ${item.title} - ${item.detail}`,
      font: 'F1',
      size: 8.7,
      x: MARGIN_X + 8,
      y,
      color: [0.12, 0.16, 0.23],
    });
    y -= 11;
  }

  return pages;
}

function buildContentStream(lines: PdfLine[]): string {
  const cmds: string[] = [];
  for (const line of lines) {
    const cleanText = sanitizePdfText(line.text);
    const [r, g, b] = line.color ?? [0.1, 0.1, 0.1];
    const drawX =
      line.alignRightAt !== undefined
        ? Math.max(MARGIN_X, line.alignRightAt - estimateTextWidth(cleanText, line.size, line.font))
        : line.x;

    cmds.push('BT');
    cmds.push(`/${line.font} ${line.size} Tf`);
    cmds.push(`${r.toFixed(2)} ${g.toFixed(2)} ${b.toFixed(2)} rg`);
    cmds.push(`1 0 0 1 ${drawX.toFixed(1)} ${line.y} Tm`);
    cmds.push(`(${cleanText}) Tj`);
    cmds.push('ET');

    if (line.ruleBelow) {
      cmds.push('0.10 0.12 0.16 RG');
      cmds.push('0.7 w');
      cmds.push(`${MARGIN_X} ${line.y - 3.5} m ${RIGHT_X} ${line.y - 3.5} l S`);
    }
  }
  return cmds.join('\n');
}

export function generateResumePdfBlob(): Blob {
  const pages = buildResumePages();
  const encoder = new TextEncoder();

  // Object allocation:
  // 1 = Catalog, 2 = Pages, 3 = F1 (Helvetica), 4 = F2 (Helvetica-Bold), 5 = F3 (Helvetica-Oblique)
  // Then for each page i: pageObj = 6 + i*2, contentObj = 7 + i*2
  const objects: string[] = [];
  const pageRefs: string[] = [];

  for (let i = 0; i < pages.length; i++) {
    const pageObjId = 6 + i * 2;
    const contentObjId = 7 + i * 2;
    pageRefs.push(`${pageObjId} 0 R`);

    const stream = buildContentStream(pages[i]);
    const streamBytes = encoder.encode(stream).length;

    objects.push(
      `${pageObjId} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> >> /Contents ${contentObjId} 0 R >>\nendobj\n`,
    );
    objects.push(
      `${contentObjId} 0 obj\n<< /Length ${streamBytes} >>\nstream\n${stream}\nendstream\nendobj\n`,
    );
  }

  const headerObjects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    `2 0 obj\n<< /Type /Pages /Kids [${pageRefs.join(' ')}] /Count ${pages.length} >>\nendobj\n`,
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Oblique >>\nendobj\n',
  ];

  const allObjects = [...headerObjects, ...objects];
  const pdfHeader = '%PDF-1.4\n';
  let body = pdfHeader;
  const offsets: number[] = [0];

  for (const obj of allObjects) {
    offsets.push(encoder.encode(body).length);
    body += obj;
  }

  const xrefStart = encoder.encode(body).length;
  let xref = `xref\n0 ${allObjects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${allObjects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  const pdfString = body + xref + trailer;

  return new Blob([encoder.encode(pdfString)], { type: 'application/pdf' });
}

export function downloadResumePdf(): void {
  const blob = generateResumePdfBlob();
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = RESUME_DATA.fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
