# 🗄️ 数据库持久化完成

## ✅ 已完成的工作

### 1. 数据库设计
- 使用 **SQLite** 作为数据库（轻量级、零配置）
- 创建了 5 个表：
  - `characters` - 角色基本信息
  - `abilities` - 角色能力
  - `videos` - B站视频
  - `trivia` - 趣味知识
  - `gameplay_tips` - 游戏攻略

### 2. 后端 API 服务
- **服务器地址**: `http://localhost:3001`
- **API 端点**:
  - `GET /api/characters` - 获取所有角色
  - `GET /api/characters/:id` - 获取单个角色详情
  - `POST /api/characters/:id/videos` - 添加视频
  - `DELETE /api/videos/:id` - 删除视频
  - `GET /api/game-info` - 获取游戏信息

### 3. 前端集成
- 创建了 API 客户端 (`src/api/characters.js`)
- 更新了 `App.jsx` 从 API 获取数据
- 更新了 `CharacterDetail.jsx` 从 API 获取数据
- 添加了加载状态和错误处理

---

## 🚀 启动方式

### 方式 1: 同时启动前后端（推荐）
```bash
cd pizza-tower-characters
npm run dev
```

这会同时启动：
- 前端开发服务器：`http://localhost:5173/pizza-tower-characters/`
- 后端 API 服务器：`http://localhost:3001`

### 方式 2: 分别启动
```bash
# 终端 1: 启动后端
cd pizza-tower-characters
npm run server

# 终端 2: 启动前端
cd pizza-tower-characters
npm run client
```

---

## 📊 数据库管理

### 查看数据库
```bash
# 安装 SQLite 命令行工具（如果没有）
brew install sqlite  # macOS
# 或
sudo apt-get install sqlite3  # Ubuntu

# 打开数据库
sqlite3 pizza-tower-characters/database/pizza-tower.db

# 查询角色
SELECT * FROM characters;

# 查询视频
SELECT * FROM videos;

# 退出
.quit
```

### 重新初始化数据库
```bash
cd pizza-tower-characters
npm run init-db
```

---

## 🔧 API 使用示例

### 获取所有角色
```bash
curl http://localhost:3001/api/characters
```

### 获取单个角色
```bash
curl http://localhost:3001/api/characters/peppino
```

### 添加视频
```bash
curl -X POST http://localhost:3001/api/characters/peppino/videos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "新视频标题",
    "description": "视频描述",
    "bvid": "BV1Sz421Q7Mx"
  }'
```

### 删除视频
```bash
curl -X DELETE http://localhost:3001/api/videos/1
```

---

## 📁 项目结构

```
pizza-tower-characters/
├── database/
│   └── pizza-tower.db          # SQLite 数据库文件
├── server/
│   ├── db.js                   # 数据库初始化
│   ├── migrate-data.js         # 数据迁移脚本
│   └── index.js                # Express API 服务器
├── src/
│   ├── api/
│   │   └── characters.js       # API 客户端
│   ├── components/
│   │   ├── AdminPanel.jsx      # 管理面板（添加视频）
│   │   ├── CharacterCard.jsx   # 角色卡片
│   │   ├── CharacterDetail.jsx # 角色详情（从 API 获取）
│   │   └── GifPlayer.jsx       # GIF 播放器
│   └── App.jsx                 # 主应用（从 API 获取）
└── package.json
```

---

## 🎯 下一步可以做什么

### 1. 完善数据
当前数据库只有 2 个角色的简化数据。您可以：

**选项 A: 通过管理面板添加**
1. 访问 `http://localhost:5173/pizza-tower-characters/admin`
2. 选择角色
3. 添加视频和攻略

**选项 B: 扩展迁移脚本**
编辑 `server/migrate-data.js`，添加所有 8 个角色的完整数据，然后运行：
```bash
npm run init-db
```

### 2. 添加更多功能
- 用户评论系统
- 收藏功能
- 搜索功能
- 数据统计

### 3. 优化性能
- 添加 Redis 缓存
- 实现分页查询
- 添加图片 CDN

---

## ⚠️ 注意事项

1. **CORS 已启用**: 后端允许前端跨域访问
2. **数据持久化**: 数据库文件在 `database/pizza-tower.db`
3. **GIF 图片**: 仍然存储在文件系统中（`src/assets/gifs/`）
4. **开发模式**: 当前配置仅用于开发，生产环境需要更多配置

---

## 🐛 常见问题

### Q: 前端显示"加载失败"
**A**: 确保后端服务器正在运行
```bash
curl http://localhost:3001/api/characters
```

### Q: 数据库文件在哪里？
**A**: `pizza-tower-characters/database/pizza-tower.db`

### Q: 如何重置数据库？
**A**: 
```bash
rm pizza-tower-characters/database/pizza-tower.db
cd pizza-tower-characters
npm run init-db
```

### Q: 如何添加更多角色？
**A**: 编辑 `server/migrate-data.js`，添加角色数据，然后运行 `npm run init-db`

---

## 🎉 完成！

现在您的 Pizza Tower 网站已经：
- ✅ 数据持久化到 SQLite 数据库
- ✅ 前后端分离架构
- ✅ RESTful API
- ✅ 动态数据加载
- ✅ 管理面板支持添加视频

访问 `http://localhost:5173/pizza-tower-characters/` 查看效果！
