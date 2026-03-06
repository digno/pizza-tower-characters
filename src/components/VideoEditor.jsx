import { useState } from 'react'

export default function VideoEditor({ characterId, onSave }) {
  const [videos, setVideos] = useState([])
  const [newVideo, setNewVideo] = useState({
    title: '',
    description: '',
    bvid: ''
  })

  const handleAddVideo = () => {
    if (!newVideo.bvid.startsWith('BV')) {
      alert('请输入正确的 BV 号（以 BV 开头）')
      return
    }
    
    setVideos([...videos, { ...newVideo, bvid: `bvid=${newVideo.bvid}` }])
    setNewVideo({ title: '', description: '', bvid: '' })
  }

  const handleSave = () => {
    onSave(characterId, videos)
    alert('视频列表已保存！请复制以下代码到 characters.js 文件中：\n\n' + JSON.stringify(videos, null, 2))
  }

  return (
    <div className="bg-white rounded-lg shadow p-6 mt-6">
      <h3 className="text-xl font-bold mb-4">📺 添加视频（管理员工具）</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">视频标题</label>
          <input
            type="text"
            value={newVideo.title}
            onChange={(e) => setNewVideo({...newVideo, title: e.target.value})}
            className="w-full px-3 py-2 border rounded"
            placeholder="例如：Peppino 无伤通关教学"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">视频描述</label>
          <input
            type="text"
            value={newVideo.description}
            onChange={(e) => setNewVideo({...newVideo, description: e.target.value})}
            className="w-full px-3 py-2 border rounded"
            placeholder="例如：详细讲解操作技巧"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">BV 号</label>
          <input
            type="text"
            value={newVideo.bvid}
            onChange={(e) => setNewVideo({...newVideo, bvid: e.target.value})}
            className="w-full px-3 py-2 border rounded"
            placeholder="例如：BV1Sz421Q7Mx"
          />
        </div>

        <button
          onClick={handleAddVideo}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          添加视频
        </button>

        {videos.length > 0 && (
          <div className="mt-4">
            <h4 className="font-medium mb-2">已添加的视频：</h4>
            <ul className="space-y-2">
              {videos.map((video, index) => (
                <li key={index} className="p-2 bg-gray-100 rounded">
                  <div className="font-medium">{video.title}</div>
                  <div className="text-sm text-gray-600">{video.description}</div>
                  <div className="text-xs text-gray-500">{video.bvid}</div>
                </li>
              ))}
            </ul>
            <button
              onClick={handleSave}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              生成代码
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
