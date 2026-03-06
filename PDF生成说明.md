# 📚 PDF 生成说明

本文档说明如何将技术启蒙材料转换为 PDF 格式。

---

## 🎯 已生成的文件

### 1. **技术启蒙材料-完整版.html**
- 美观的 HTML 格式教学材料
- 包含彩色架构图和流程图
- 响应式设计，适合打印
- 可直接在浏览器中打开查看

### 2. **generate-pdf.js**
- Node.js PDF 生成脚本
- 使用 Puppeteer 将 HTML 转换为 PDF
- 支持 A4 格式，带页眉页脚

---

## 📋 生成 PDF 的三种方法

### 方法 1: 使用 Node.js 脚本（推荐）

**步骤：**

1. **安装 Node.js**
   - 访问 https://nodejs.org/
   - 下载并安装 LTS 版本

2. **安装依赖**
   ```bash
   cd pizza-tower-characters
   npm install puppeteer
   ```

3. **运行脚本**
   ```bash
   node generate-pdf.js
   ```

4. **查看生成的 PDF**
   - 文件名: `Pizza-Tower-技术启蒙教材.pdf`
   - 位置: `pizza-tower-characters/` 目录

**优点：**
- 自动化生成
- 格式完美
- 支持自定义页眉页脚
- 保持所有颜色和样式

---

### 方法 2: 浏览器打印（最简单）

**步骤：**

1. **打开 HTML 文件**
   ```bash
   open 技术启蒙材料-完整版.html
   ```
   或双击文件在浏览器中打开

2. **打印为 PDF**
   - Mac: `Cmd + P`
   - Windows: `Ctrl + P`
   - 选择"保存为 PDF"
   - 点击"保存"

**优点：**
- 无需安装任何工具
- 操作简单
- 适合快速生成

---

### 方法 3: 在线转换工具

**推荐工具：**

1. **Dillinger** (https://dillinger.io/)
   - 打开网站
   - 复制粘贴 Markdown 内容
   - 导出为 PDF

2. **Typora** (https://typora.io/)
   - 下载安装 Typora
   - 打开 Markdown 文件
   - 文件 → 导出 → PDF

3. **VS Code + Markdown PDF 插件**
   - 安装 VS Code
   - 安装 "Markdown PDF" 插件
   - 打开 Markdown 文件
   - 右键 → Markdown PDF: Export (pdf)

---

## 🎨 HTML 文件特色

### 1. 美观的架构图
- 使用 ASCII 艺术风格的流程图
- 彩色渐变背景
- 清晰的层次结构

### 2. 响应式设计
- 适配不同屏幕尺寸
- 打印友好
- 自动分页

### 3. 丰富的视觉元素
- 表格高亮
- 代码块语法高亮
- 练习题卡片
- 提示框

### 4. 打印优化
- `@media print` 样式
- 保持颜色和背景
- 自动页边距

---

## 📖 内容结构

### 第一章：网站是什么？
- 餐厅类比系统
- 网站工作流程图
- 前端/后端/数据库对比表

### 第二章：网站的三层结构
- 可视化架构图
- 项目文件结构
- 技术栈说明

### 第三章：数据库
- Excel 表格类比
- 外键连接图解
- SQL 代码示例

### 第四章：后端 API
- 服务员类比
- API 接口示例
- 请求流程图

### 第五章：前端 React
- 智能模板概念
- 组件代码示例
- 工作流程图

### 第六章：数据流动
- 完整请求流程图
- 异步操作说明
- 状态管理解释

### 第七章：动手实践
- 练习 1: 修改样式
- 练习 2: 添加角色
- 详细步骤说明

### 第八章：启动和部署
- 项目启动命令
- 部署到 GitHub Pages
- 访问地址

---

## 🔧 自定义修改

### 修改颜色主题

打开 `技术启蒙材料-完整版.html`，找到 `<style>` 标签，修改颜色：

```css
.header {
    background: linear-gradient(135deg, #FF6B6B 0%, #FFD93D 100%);
    /* 修改为你的颜色 */
}
```

### 修改字体

```css
body {
    font-family: 'Segoe UI', 'Microsoft YaHei', Arial, sans-serif;
    /* 修改为你的字体 */
}
```

### 添加新章节

在 HTML 文件中添加新的 `<div class="page-break"></div>` 和章节内容：

```html
<div class="page-break"></div>
<h2>新章节标题</h2>
<p>章节内容...</p>
```

---

## 📊 PDF 参数调整

打开 `generate-pdf.js`，可以调整以下参数：

### 页面格式
```javascript
format: 'A4',  // 改为 'Letter' 或 'Legal'
```

### 页边距
```javascript
margin: {
    top: '20mm',    // 上边距
    right: '20mm',  // 右边距
    bottom: '20mm', // 下边距
    left: '20mm'    // 左边距
}
```

### 页眉页脚
```javascript
headerTemplate: `
  <div style="font-size: 10px;">
    自定义页眉内容
  </div>
`,
footerTemplate: `
  <div style="font-size: 10px;">
    自定义页脚内容
  </div>
`
```

---

## 🚀 快速开始

**最快的方法：**

```bash
# 1. 打开 HTML 文件
open 技术启蒙材料-完整版.html

# 2. 在浏览器中按 Cmd+P (Mac) 或 Ctrl+P (Windows)

# 3. 选择"保存为 PDF"

# 完成！
```

---

## 💡 提示

1. **打印质量**
   - 选择"高质量"或"最佳"打印质量
   - 启用"背景图形"选项（保留颜色）

2. **文件大小**
   - HTML 文件约 50KB
   - PDF 文件约 2-5MB（取决于图片质量）

3. **浏览器兼容**
   - 推荐 Chrome 或 Edge 浏览器
   - Safari 可能不支持某些样式

4. **中文显示**
   - 确保系统安装了中文字体
   - PDF 会自动嵌入字体

---

## 🎯 下一步

1. **生成 PDF** - 选择你喜欢的方法
2. **打印或分享** - 给 Milo 学习
3. **动手实践** - 按照教程修改网站

---

**祝 Milo 学习愉快！🚀**
