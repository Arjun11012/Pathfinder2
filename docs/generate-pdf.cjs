const PDFDocument = require('pdfkit');
const fs = require('fs');
const path = require('path');

const mdContent = fs.readFileSync(path.join(__dirname, 'PsychoAssess_Technical_Guide.md'), 'utf-8');
const doc = new PDFDocument({
  size: 'A4',
  margins: { top: 60, bottom: 60, left: 55, right: 55 },
  bufferPages: true,
  info: {
    Title: 'PsychoAssess - Complete Backend Technical Guide',
    Author: 'PsychoAssess Development Team',
    Subject: 'Full-Stack Psychometric Assessment Application',
  }
});

const output = fs.createWriteStream(path.join(__dirname, 'PsychoAssess_Technical_Guide.pdf'));
doc.pipe(output);

const PRIMARY = '#E8430A';
const DARK = '#1a1a2e';
const GRAY = '#555555';
const LIGHT_BG = '#f5f5f5';
const CODE_BG = '#f0f0f0';

const PAGE_WIDTH = 595.28 - 55 - 55;

let currentPage = 1;

function addPageNumber() {
  const pages = doc.bufferedPageRange();
  for (let i = 0; i < pages.count; i++) {
    doc.switchToPage(i);
    doc.fontSize(9).fillColor('#999999')
       .text(`Page ${i + 1}`, 55, doc.page.height - 40, { align: 'center', width: PAGE_WIDTH });
  }
}

doc.rect(0, 0, 595.28, 841.89).fill('#1a1a2e');
doc.fontSize(36).fillColor('#ffffff').font('Helvetica-Bold')
   .text('PsychoAssess', 55, 200, { align: 'center', width: PAGE_WIDTH });
doc.moveDown(0.5);
doc.fontSize(16).fillColor(PRIMARY)
   .text('Complete Backend Technical Guide', { align: 'center', width: PAGE_WIDTH });
doc.moveDown(2);
doc.fontSize(13).fillColor('#cccccc').font('Helvetica')
   .text('A Step-by-Step Guide to Building a Full-Stack\nPsychometric Career Assessment Application', { align: 'center', width: PAGE_WIDTH });
doc.moveDown(3);
doc.fontSize(11).fillColor('#888888')
   .text('Stack: React + Node.js + Express + PostgreSQL + Drizzle ORM', { align: 'center', width: PAGE_WIDTH });
doc.moveDown(0.5);
doc.text('March 2026', { align: 'center', width: PAGE_WIDTH });

doc.addPage();

const lines = mdContent.split('\n');
let inCodeBlock = false;
let codeBuffer = [];
let inTable = false;
let tableRows = [];

function flushCode() {
  if (codeBuffer.length === 0) return;
  const code = codeBuffer.join('\n');
  
  doc.moveDown(0.3);
  const codeHeight = doc.fontSize(8.5).font('Courier').heightOfString(code, { width: PAGE_WIDTH - 20 });
  
  if (doc.y + codeHeight + 20 > doc.page.height - 70) {
    doc.addPage();
  }
  
  const startY = doc.y;
  doc.rect(55 - 5, startY, PAGE_WIDTH + 10, codeHeight + 14).fill('#f0f0f0');
  doc.rect(55 - 5, startY, 3, codeHeight + 14).fill(PRIMARY);
  
  doc.fontSize(8.5).font('Courier').fillColor('#333333')
     .text(code, 60, startY + 7, { width: PAGE_WIDTH - 20 });
  
  doc.moveDown(0.5);
  codeBuffer = [];
}

function flushTable() {
  if (tableRows.length === 0) return;
  
  const headerRow = tableRows[0];
  const dataRows = tableRows.slice(1);
  const numCols = headerRow.length;
  const colWidth = PAGE_WIDTH / numCols;
  
  const tableHeight = (dataRows.length + 1) * 22 + 10;
  if (doc.y + tableHeight > doc.page.height - 70) {
    doc.addPage();
  }
  
  let y = doc.y;
  
  doc.rect(55, y, PAGE_WIDTH, 20).fill('#e8430a15');
  doc.rect(55, y, PAGE_WIDTH, 20).lineWidth(0.5).stroke('#dddddd');
  
  for (let c = 0; c < numCols; c++) {
    const cellText = headerRow[c].trim().substring(0, 30);
    doc.fontSize(7.5).font('Helvetica-Bold').fillColor(DARK)
       .text(cellText, 57 + c * colWidth, y + 5, { width: colWidth - 6, lineBreak: false });
  }
  y += 20;
  
  for (let r = 0; r < dataRows.length; r++) {
    if (y + 20 > doc.page.height - 70) {
      doc.addPage();
      y = doc.y;
    }
    
    if (r % 2 === 0) {
      doc.rect(55, y, PAGE_WIDTH, 20).fill('#fafafa');
    }
    doc.rect(55, y, PAGE_WIDTH, 20).lineWidth(0.3).stroke('#eeeeee');
    
    for (let c = 0; c < Math.min(dataRows[r].length, numCols); c++) {
      const cellText = dataRows[r][c].trim().substring(0, 50);
      doc.fontSize(7).font('Helvetica').fillColor('#444444')
         .text(cellText, 57 + c * colWidth, y + 5, { width: colWidth - 6, lineBreak: false });
    }
    y += 20;
  }
  
  doc.y = y + 5;
  tableRows = [];
  inTable = false;
}

for (let i = 0; i < lines.length; i++) {
  const line = lines[i];
  
  if (line.startsWith('```')) {
    if (inCodeBlock) {
      flushCode();
      inCodeBlock = false;
    } else {
      inCodeBlock = true;
    }
    continue;
  }
  
  if (inCodeBlock) {
    codeBuffer.push(line);
    continue;
  }
  
  if (line.startsWith('|') && line.includes('|')) {
    if (line.match(/^\|[\s-|]+\|$/)) continue;
    
    const cells = line.split('|').filter((_, idx, arr) => idx > 0 && idx < arr.length - 1);
    if (!inTable) {
      inTable = true;
      tableRows = [];
    }
    tableRows.push(cells);
    continue;
  } else if (inTable) {
    flushTable();
  }
  
  if (doc.y > doc.page.height - 80) {
    doc.addPage();
  }
  
  if (line.startsWith('# ') && !line.startsWith('## ')) {
    const text = line.replace(/^# /, '').replace(/\*\*/g, '');
    
    if (i > 5) {
      doc.addPage();
    }
    
    doc.moveDown(0.5);
    doc.rect(55, doc.y, PAGE_WIDTH, 2).fill(PRIMARY);
    doc.moveDown(0.4);
    doc.fontSize(22).font('Helvetica-Bold').fillColor(PRIMARY)
       .text(text, { width: PAGE_WIDTH });
    doc.moveDown(0.5);
    continue;
  }
  
  if (line.startsWith('## ')) {
    const text = line.replace(/^## /, '').replace(/\*\*/g, '');
    doc.moveDown(0.8);
    doc.fontSize(16).font('Helvetica-Bold').fillColor(DARK)
       .text(text, { width: PAGE_WIDTH });
    doc.moveDown(0.3);
    doc.rect(55, doc.y, 60, 1.5).fill(PRIMARY);
    doc.moveDown(0.4);
    continue;
  }
  
  if (line.startsWith('### ')) {
    const text = line.replace(/^### /, '').replace(/\*\*/g, '');
    doc.moveDown(0.5);
    doc.fontSize(13).font('Helvetica-Bold').fillColor('#333333')
       .text(text, { width: PAGE_WIDTH });
    doc.moveDown(0.3);
    continue;
  }
  
  if (line.startsWith('**Q') && line.includes(':**')) {
    doc.moveDown(0.4);
    const text = line.replace(/\*\*/g, '');
    doc.fontSize(10.5).font('Helvetica-Bold').fillColor(PRIMARY)
       .text(text, { width: PAGE_WIDTH });
    doc.moveDown(0.2);
    continue;
  }
  
  if (line.startsWith('A: ') || line.startsWith('**A:**')) {
    const text = line.replace(/^A: /, '').replace(/\*\*/g, '');
    doc.fontSize(10).font('Helvetica').fillColor('#333333')
       .text(text, { width: PAGE_WIDTH });
    doc.moveDown(0.3);
    continue;
  }
  
  if (line.trim() === '' || line.trim() === '---') {
    if (line.trim() === '---') {
      doc.moveDown(0.3);
    } else {
      doc.moveDown(0.2);
    }
    continue;
  }
  
  let text = line
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[(.*?)\]\(.*?\)/g, '$1');
  
  if (line.startsWith('- ') || line.startsWith('* ')) {
    text = '  •  ' + text.replace(/^[-*] /, '');
    doc.fontSize(10).font('Helvetica').fillColor('#444444')
       .text(text, { width: PAGE_WIDTH, indent: 5 });
  } else if (line.match(/^\d+\. /)) {
    doc.fontSize(10).font('Helvetica').fillColor('#444444')
       .text(text, { width: PAGE_WIDTH, indent: 5 });
  } else {
    doc.fontSize(10).font('Helvetica').fillColor('#444444')
       .text(text, { width: PAGE_WIDTH });
  }
  doc.moveDown(0.15);
}

if (inTable) flushTable();
if (codeBuffer.length > 0) flushCode();

addPageNumber();

doc.end();

output.on('finish', () => {
  const stats = fs.statSync(path.join(__dirname, 'PsychoAssess_Technical_Guide.pdf'));
  console.log(`PDF generated: ${(stats.size / 1024).toFixed(0)} KB`);
});
