# 🎨 如何添加角色 GIF 图片

## 步骤 1: 下载角色 GIF

### 官方素材源：

1. **Pizza Tower Wiki**: https://pizzatower.wiki/
   - 访问角色页面，例如: https://pizzatower.wiki/Peppino
   - 找到 "Gallery" 部分
   - 右键点击 GIF → "图片另存为"

2. **Pizza Tower Fandom**: https://pizzatower.fandom.com/wiki/List_of_characters
   - 浏览角色列表
   - 点击角色卡片查看详情
   - 下载喜欢的 GIF

## 步骤 2: 整理 GIF 文件

将下载的 GIF 文件重命名为以下格式：

```
peppino-idle.gif
noise-idle.gif
gustavo-idle.gif
pepperman-idle.gif
vigilante-idle.gif
pizzaface-idle.gif
fake-peppino-idle.gif
pizzahead-idle.gif
```

## 步骤 3: 放置文件

将 GIF 文件复制到项目的 `src/assets/gifs/` 目录：

```
pizza-tower-characters/
└── src/
    └── assets/
        └── gifs/
            ├── peppino-idle.gif
            ├── noise-idle.gif
            ├── gustavo-idle.gif
            └── ... (其他 GIF)
```

## 步骤 4: 验证

运行开发服务器：

```bash
npm run dev
```

访问 http://localhost:5173，检查 GIF 是否正确显示。

## 💡 优化建议

- **文件大小**: 尽量选择小于 500KB 的 GIF
- **图片尺寸**: 推荐使用 200x200 或 400x400 像素
- **动画长度**: 选择循环流畅的动画
- **背景透明**: 优先选择透明背景的 GIF

## 🔧 如果 GIF 不显示

1. 检查文件路径是否正确
2. 确认文件名与 `characters.js` 中的路径匹配
3. 检查浏览器控制台是否有错误
4. 确认文件格式确实是 GIF（不是 PNG 或 JPG）

## 📝 推荐下载的角色 GIF

- **Peppino**: idle, running, jumping 动画
- **The Noise**: skateboard, idle 动画
- **Gustavo**: guitar, walking 动画
- **Pizzaface**: chase, idle 动画

选择最能代表角色特点的动画！
