#!/usr/bin/env node

import puppeteer from 'puppeteer';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function generatePDF() {
  console.log('🚀 开始生成 PDF...\n');
  
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  const page = await browser.newPage();
  
  // HTML 文件路径
  const htmlPath = path.join(__dirname, '技术启蒙材料-完整版.html');
  const fileUrl = `file://${htmlPath}`;
  
  console.log('📄 加载 HTML 文件...');
  console.log(`   路径: ${htmlPath}\n`);
  
  await page.goto(fileUrl, {
    waitUntil: 'networkidle0',
    timeout: 60000
  });
  
  // PDF 文件路径
  const pdfPath = path.join(__dirname, 'Pizza-Tower-技术启蒙教材.pdf');
  
  console.log('📄 生成 PDF...');
  console.log(`   输出: ${pdfPath}\n`);
  
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '20mm',
      right: '20mm',
      bottom: '20mm',
      left: '20mm'
    },
    displayHeaderFooter: true,
    headerTemplate: `
      <div style="font-size: 10px; text-align: center; width: 100%; padding: 5px;">
        🍕 Pizza Tower 网站开发教程 - 给 12 岁的 Milo
      </div>
    `,
    footerTemplate: `
      <div style="font-size: 10px; text-align: center; width: 100%; padding: 5px;">
        第 <span class="pageNumber"></span> 页 / 共 <span class="totalPages"></span> 页
      </div>
    `
  });
  
  await browser.close();
  
  console.log('✅ PDF 生成成功！\n');
  console.log(`📍 文件位置: ${pdfPath}`);
  console.log('\n🎉 完成！');
}

// 错误处理
generatePDF().catch(error => {
  console.error('❌ 生成 PDF 失败:', error);
  process.exit(1);
});
