# 🍕 Pizza Tower Characters - 角色大百科

一个展示 Pizza Tower 游戏角色的互动网站，由 [孩子的名字] 和家人共同制作。

## ✨ 功能特性

- 🎨 精美的角色卡片展示
- 🎬 GIF 动画播放控制（点击播放/暂停）
- 📱 响应式设计，支持手机、平板、电脑
- 🎯 简洁易维护的代码结构
- 🚀 快速部署到 GitHub Pages

## 🛠️ 技术栈

- **前端框架**: React 18
- **构建工具**: Vite
- **样式**: TailwindCSS
- **部署**: GitHub Pages

## 📦 安装和运行

### 前置要求

- Node.js 16+ 
- npm 或 yarn

### 安装依赖

```bash
cd pizza-tower-characters
npm install
```

### 本地开发

```bash
npm run dev
```

访问 http://localhost:5173 查看网站

### 构建生产版本

```bash
npm run build
```

## 🚀 部署到 GitHub Pages

### 步骤 1: 创建 GitHub 仓库

1. 访问 https://github.com/new
2. 创建新仓库，命名为 `pizza-tower-characters`
3. 不要初始化 README、.gitignore 或 license

### 步骤 2: 修改配置

编辑 `package.json`，将 `[your-username]` 替换为你的 GitHub 用户名：

```json
{
  "homepage": "https://[your-username].github.io/pizza-tower-characters"
}
```

### 步骤 3: 推送代码

```bash
git init
git add .
git commit -m "Initial commit: Pizza Tower Characters website"
git branch -M main
git remote add origin https://github.com/[your-username]/pizza-tower-characters.git
git push -u origin main
```

### 步骤 4: 部署

```bash
npm run deploy
```

部署完成后，访问 `https://[your-username].github.io/pizza-tower-characters`

## 🎨 添加新角色

编辑 `src/data/characters.js`，在 `characters` 数组中添加新角色：

```javascript
{
  id: 'new-character',
  name: '新角色名称',
  role: '角色类型',
  description: '角色描述...',
  emoji: '🎮',  // 如果没有 GIF，会显示这个 emoji
  color: '#FF0000',  // 角色主题色
  gif: '/src/assets/gifs/new-character.gif',  // GIF 路径
  abilities: ['能力1', '能力2']
}
```

然后将 GIF 图片放到 `src/assets/gifs/` 目录。

## 🖼️ GIF 素材获取

### 官方素材源

1. **Pizza Tower Wiki**: https://pizzatower.wiki/
   - 高质量角色精灵图
   - 官方动画素材

2. **Pizza Tower Fandom**: https://pizzatower.fandom.com/
   - 社区收集的素材
   - 角色介绍

### 使用建议

- 优先使用官方素材
- 保持 GIF 文件较小（建议 < 500KB）
- 统一图片尺寸（推荐 200x200 或 400x400）

## 👨‍👩‍👧‍👦 孩子参与指南

这个项目设计为孩子可以轻松参与共建：

### 可以修改的内容

1. **角色文字**
   - 文件: `src/data/characters.js`
   - 修改角色描述、名字、能力

2. **颜色主题**
   - 文件: `src/data/characters.js`
   - 修改每个角色的 `color` 属性

3. **添加新角色**
   - 下载角色 GIF 图片
   - 在数据文件中添加新条目

4. **调整样式**
   - 文件: `src/App.jsx`
   - 修改背景色、卡片布局等

### 学习资源

- [React 官方教程](https://react.dev/)
- [TailwindCSS 文档](https://tailwindcss.com/)
- [JavaScript 基础](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript)

## 📝 项目结构

```
pizza-tower-characters/
├── src/
│   ├── components/          # React 组件
│   │   ├── CharacterCard.jsx    # 角色卡片
│   │   ├── GifPlayer.jsx        # GIF 播放器
│   │   └── Header.jsx           # 页面头部
│   ├── data/
│   │   └── characters.js        # 角色数据（孩子可编辑）
│   ├── assets/
│   │   └── gifs/               # GIF 图片存储
│   ├── App.jsx                 # 主应用
│   ├── main.jsx                # 入口文件
│   └── index.css               # 全局样式
├── public/
│   └── vite.svg                # 网站图标
├── index.html                  # HTML 模板
├── package.json                # 项目配置
├── vite.config.js              # Vite 配置
├── tailwind.config.js          # TailwindCSS 配置
└── README.md                   # 本文件
```

## 🎯 待改进功能

- [ ] 添加角色搜索功能
- [ ] 角色分类筛选（主角、Boss 等）
- [ ] 添加角色详情页
- [ ] 支持多语言（中英文切换）
- [ ] 添加音效
- [ ] 角色收藏功能

## 📄 许可说明

- **代码**: MIT License
- **游戏素材**: 角色和图片来自 Pizza Tower 游戏，仅用于个人学习展示，不用于商业用途

## 🙏 致谢

- [Pizza Tower](https://pizzatower.wiki/) - 游戏本体和素材
- [Tour de Pizza](https://twitter.com/TourDePizza123) - 游戏开发者
- [React](https://react.dev/) - 前端框架
- [TailwindCSS](https://tailwindcss.com/) - CSS 框架
- [Vite](https://vitejs.dev/) - 构建工具

---

Made with ❤️ by Milo & Family
