# 🎬 社区视频功能使用说明

## ✅ 功能已完成

详情页现在支持显示通过管理面板添加的视频！

---

## 📺 视频显示区域

详情页现在有两个视频区域：

### 1. **B站视频推荐** (粉色区域)
- 显示预置的官方推荐视频
- 来自数据库初始数据
- 每个角色 1-2 个视频

### 2. **社区视频** (绿色区域) 🆕
- 显示通过管理面板添加的视频
- 由 Milo 添加的视频
- 可以动态添加新视频

---

## 🎮 如何使用

### 方式 1: 通过管理面板添加（推荐）

1. 访问管理面板：http://localhost:5173/pizza-tower-characters/admin
2. 选择要添加视频的角色
3. 填写视频信息：
   - 视频标题
   - 视频描述
   - BV 号（例如：BV1Sz421Q7Mx）
4. 点击"添加视频"
5. 视频会自动显示在详情页的"社区视频"区域

### 方式 2: 通过 API 添加

```bash
curl -X POST http://localhost:3001/api/characters/peppino/videos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "视频标题",
    "description": "视频描述",
    "bvid": "BV号"
  }'
```

---

## 📊 示例：查看 Peppino 的视频

```bash
# 查看 Peppino 的所有视频
curl http://localhost:3001/api/characters/peppino | jq '.videos'
```

**返回结果**：
```json
[
  {
    "title": "Pizza Tower 教程：如何操作 Peppino",
    "description": "详细讲解 Peppino 的基础操作和进阶技巧",
    "bvid": "bvid=BV1Sz421Q7Mx"
  },
  {
    "title": "Pizza Tower 101%全成就速通",
    "description": "世界纪录级别全关卡P评价通关",
    "bvid": "bvid=BV1Cg4y137vo"
  },
  {
    "title": "Peppino 快速通关技巧",
    "description": "学习如何快速通关 Peppino 的关卡",
    "bvid": "BV1Sz421Q7Mx"
  }
]
```

---

## 🧪 测试步骤

### 1. 添加测试视频

访问管理面板添加视频，或使用 API：

```bash
curl -X POST http://localhost:3001/api/characters/peppino/videos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "我的测试视频",
    "description": "这是一个测试视频",
    "bvid": "BV1example"
  }'
```

### 2. 查看详情页

访问：http://localhost:5173/pizza-tower-characters/character/peppino

### 3. 验证视频显示

- 滚动到"社区视频"区域（绿色背景）
- 应该能看到刚添加的视频
- 点击播放按钮可以内嵌播放

---

## 🔧 删除视频

```bash
# 删除视频（需要视频 ID）
curl -X DELETE http://localhost:3001/api/videos/15
```

---

## 📝 数据结构

### 视频对象
```javascript
{
  "id": 1,                    // 视频ID
  "character_id": "peppino",  // 角色ID
  "title": "视频标题",         // 标题
  "description": "视频描述",   // 描述
  "bvid": "BV1Sz421Q7Mx",     // B站BV号
  "created_at": "2026-03-05"  // 创建时间
}
```

---

## 🎨 UI 展示

### 详情页布局

```
┌─────────────────────────────────────┐
│  角色信息和 GIF                      │
├─────────────────────────────────────┤
│  角色介绍                            │
├─────────────────────────────────────┤
│  特殊能力                            │
├─────────────────────────────────────┤
│  🎮 游戏攻略 & 通关心得              │
├─────────────────────────────────────┤
│  📺 B站视频推荐 (粉色)               │
│  - 预置的官方视频                    │
├─────────────────────────────────────┤
│  🎬 社区视频 (绿色) 🆕               │
│  - 通过管理面板添加的视频            │
├─────────────────────────────────────┤
│  💡 趣味知识                         │
└─────────────────────────────────────┘
```

---

## ✨ 特性

- ✅ 内嵌播放器（无需跳转 B站）
- ✅ 高清画质（1080P）
- ✅ 弹幕关闭（更清爽）
- ✅ 响应式布局
- ✅ 动态添加/删除
- ✅ 区分预置视频和社区视频

---

## 🔗 相关链接

- **管理面板**: http://localhost:5173/pizza-tower-characters/admin
- **Peppino 详情页**: http://localhost:5173/pizza-tower-characters/character/peppino
- **API 文档**: http://localhost:3001/api/characters

---

## 📌 注意事项

1. **BV 号格式**: 只需要 BV 号部分，不需要完整 URL
   - ✅ 正确: `BV1Sz421Q7Mx`
   - ❌ 错误: `https://www.bilibili.com/video/BV1Sz421Q7Mx`

2. **视频来源**: 建议使用真实的 B站视频 BV 号

3. **数据持久化**: 所有视频都保存在 SQLite 数据库中

4. **视频数量**: 没有限制，可以添加任意数量的视频

---

## 🎉 完成！

现在您可以通过管理面板为每个角色添加视频了！

访问 Peppino 的详情页查看效果：
http://localhost:5173/pizza-tower-characters/character/peppino

祝您和 Milo 玩得开心！🍕🎮
