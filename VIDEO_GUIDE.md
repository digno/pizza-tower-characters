# 如何添加您看过的视频

## 步骤 1：获取 BV 号

1. 登录 B站
2. 打开您看过的 Pizza Tower 视频
3. 从 URL 中复制 BV 号

示例 URL：
```
https://www.bilibili.com/video/BV1Sz421Q7Mx
                              ^^^^^^^^^^^^
                              这就是 BV 号
```

## 步骤 2：编辑配置文件

打开 `src/data/my-videos.js`，按照格式添加：

```javascript
export const myWatchedVideos = {
  peppino: [
    {
      title: '视频标题',
      description: '您的观后感',
      bvid: 'bvid=BV1Sz421Q7Mx'
    }
  ],
  // 其他角色...
}
```

## 步骤 3：重启开发服务器

```bash
npm run dev
```

---

## 安全提示

- ❌ 不要在任何文件中写入您的账号密码
- ❌ 不要将包含个人信息的代码上传到公开仓库
- ✅ 使用 .gitignore 排除敏感文件
