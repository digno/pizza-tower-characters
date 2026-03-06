import { useState, useEffect } from 'react'
import { characters } from '../data/characters'

export default function AdminPanel() {
  const [selectedCharacter, setSelectedCharacter] = useState(null)
  const [videos, setVideos] = useState(() => {
    const saved = localStorage.getItem('pizzaTowerVideos')
    return saved ? JSON.parse(saved) : {}
  })
  const [newVideo, setNewVideo] = useState({ title: '', description: '', bvid: '' })
  const [showCode, setShowCode] = useState(false)

  useEffect(() => {
    localStorage.setItem('pizzaTowerVideos', JSON.stringify(videos))
  }, [videos])

  const handleAddVideo = () => {
    if (!selectedCharacter) {
      alert('请先选择角色')
      return
    }
    
    if (!newVideo.bvid.trim()) {
      alert('请输入 BV 号')
      return
    }
    
    if (!newVideo.bvid.startsWith('BV')) {
      alert('BV 号必须以 BV 开头，例如：BV1Sz421Q7Mx')
      return
    }

    const charVideos = videos[selectedCharacter] || []
    const updatedVideos = [...charVideos, { ...newVideo, bvid: `bvid=${newVideo.bvid}` }]
    
    setVideos({
      ...videos,
      [selectedCharacter]: updatedVideos
    })
    
    setNewVideo({ title: '', description: '', bvid: '' })
    alert('✅ 视频已添加！')
  }

  const handleRemoveVideo = (charId, index) => {
    const charVideos = videos[charId] || []
    const updatedVideos = charVideos.filter((_, i) => i !== index)
    setVideos({
      ...videos,
      [charId]: updatedVideos
    })
  }

  const generateCode = () => {
    let code = `// 将以下代码复制到 src/data/characters.js 文件中\n\n`
    
    Object.keys(videos).forEach(charId => {
      if (videos[charId].length > 0) {
        const char = characters.find(c => c.id === charId)
        code += `// ${char.name} 的视频\n`
        code += `// 找到 characters.js 中的 id: '${charId}' 部分\n`
        code += `// 在 bilibiliVideos 数组中替换为：\n`
        code += `bilibiliVideos: ${JSON.stringify(videos[charId], null, 2)}\n\n`
      }
    })
    
    return code
  }

  const handleExport = () => {
    if (Object.keys(videos).length === 0) {
      alert('还没有添加任何视频')
      return
    }
    
    const code = generateCode()
    
    // 复制到剪贴板
    navigator.clipboard.writeText(code).then(() => {
      alert('✅ 代码已复制到剪贴板！\n\n请打开 src/data/characters.js 文件，\n找到对应角色，替换 bilibiliVideos 数组即可。')
    }).catch(() => {
      setShowCode(true)
    })
  }

  const handleClearAll = () => {
    if (confirm('确定要清空所有添加的视频吗？')) {
      setVideos({})
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-pink-50 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-xl shadow-2xl p-8">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-4xl font-black text-gray-800 mb-2">
                🎬 视频管理面板
              </h1>
              <p className="text-gray-600">添加您看过的 Pizza Tower 相关视频</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handleExport}
                className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                📋 导出代码
              </button>
              <button
                onClick={handleClearAll}
                className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
              >
                🗑️ 清空
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 左侧：角色选择 */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-4">选择角色</h2>
              <div className="grid grid-cols-2 gap-3">
                {characters.map(char => (
                  <button
                    key={char.id}
                    onClick={() => setSelectedCharacter(char.id)}
                    className={`p-4 rounded-lg border-2 transition-all ${
                      selectedCharacter === char.id
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{char.emoji}</span>
                      <div className="text-left">
                        <div className="font-bold" style={{ color: char.color }}>
                          {char.name}
                        </div>
                        <div className="text-xs text-gray-500">{char.role}</div>
                      </div>
                    </div>
                    {videos[char.id]?.length > 0 && (
                      <div className="mt-2 text-xs text-blue-600 font-medium">
                        已添加 {videos[char.id].length} 个视频
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* 右侧：视频添加 */}
            <div>
              {selectedCharacter ? (
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">
                    添加视频 - {characters.find(c => c.id === selectedCharacter)?.name}
                  </h2>
                  
                  <div className="bg-gray-50 rounded-lg p-6 space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        视频标题 *
                      </label>
                      <input
                        type="text"
                        value={newVideo.title}
                        onChange={(e) => setNewVideo({...newVideo, title: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="例如：Peppino 无伤通关教学"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        视频描述 *
                      </label>
                      <input
                        type="text"
                        value={newVideo.description}
                        onChange={(e) => setNewVideo({...newVideo, description: e.target.value})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="例如：详细讲解操作技巧和通关策略"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        BV 号 *
                      </label>
                      <input
                        type="text"
                        value={newVideo.bvid}
                        onChange={(e) => setNewVideo({...newVideo, bvid: e.target.value.trim()})}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="例如：BV1Sz421Q7Mx"
                      />
                      <p className="text-xs text-gray-500 mt-1">
                        从 B站视频链接中复制，例如：https://www.bilibili.com/video/<span className="font-mono text-blue-600">BV1Sz421Q7Mx</span>
                      </p>
                    </div>

                    <button
                      onClick={handleAddVideo}
                      className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium text-lg"
                    >
                      ➕ 添加视频
                    </button>
                  </div>

                  {/* 已添加的视频列表 */}
                  {videos[selectedCharacter]?.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-lg font-bold text-gray-800 mb-3">
                        已添加的视频
                      </h3>
                      <div className="space-y-3">
                        {videos[selectedCharacter].map((video, index) => (
                          <div key={index} className="bg-white border border-gray-200 rounded-lg p-4 flex items-start justify-between">
                            <div className="flex-1">
                              <div className="font-medium text-gray-800">{video.title}</div>
                              <div className="text-sm text-gray-600">{video.description}</div>
                              <div className="text-xs text-gray-500 mt-1 font-mono">{video.bvid}</div>
                            </div>
                            <button
                              onClick={() => handleRemoveVideo(selectedCharacter, index)}
                              className="ml-4 text-red-600 hover:text-red-800"
                            >
                              ✕
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-96 bg-gray-50 rounded-lg">
                  <div className="text-center text-gray-500">
                    <div className="text-6xl mb-4">👈</div>
                    <div className="text-xl">请先选择一个角色</div>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 代码展示区 */}
          {showCode && (
            <div className="mt-8 bg-gray-900 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">生成的代码</h3>
                <button
                  onClick={() => setShowCode(false)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>
              <pre className="text-sm text-green-400 overflow-x-auto whitespace-pre-wrap">
                {generateCode()}
              </pre>
            </div>
          )}
        </div>

        {/* 使用说明 */}
        <div className="mt-8 bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">📖 使用说明</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex gap-4">
              <div className="text-4xl">1️⃣</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">选择角色</h3>
                <p className="text-sm text-gray-600">点击左侧的角色卡片，选择要添加视频的角色</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-4xl">2️⃣</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">添加视频</h3>
                <p className="text-sm text-gray-600">输入视频标题、描述和 BV 号，点击添加</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="text-4xl">3️⃣</div>
              <div>
                <h3 className="font-bold text-gray-800 mb-1">导出代码</h3>
                <p className="text-sm text-gray-600">点击"导出代码"按钮，复制到 characters.js 文件</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
