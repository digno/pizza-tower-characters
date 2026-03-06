import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import CharacterCard from './components/CharacterCard'
import CharacterDetail from './components/CharacterDetail'
import Header from './components/Header'
import AdminPanel from './components/AdminPanel'
import { getCharacters, gameInfo } from './api/characters'

function HomePage() {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getCharacters()
      .then(data => {
        setCharacters(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-orange-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl animate-spin mb-4">🍕</div>
          <p className="text-xl text-gray-600">加载中...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-orange-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">❌</div>
          <p className="text-xl text-red-600">加载失败: {error}</p>
        </div>
      </div>
    )
  }

  return (
    <>
      <Header />
      
      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 bg-white rounded-lg shadow-lg p-6 max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center">
            🎮 关于游戏
          </h2>
          <p className="text-gray-600 leading-relaxed text-center">
            {gameInfo.description}
          </p>
          <div className="mt-4 flex justify-center gap-6 text-sm text-gray-500">
            <span>开发商: {gameInfo.developer}</span>
            <span>发布年份: {gameInfo.releaseYear}</span>
          </div>
        </div>

        <div className="mb-8 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-2">
            📖 角色列表
          </h2>
          <p className="text-gray-600">
            共 {characters.length} 个角色 · 点击卡片查看详情
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {characters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      </main>

      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <div className="mb-4">
            <p className="text-lg mb-2">
              🍕 角色和图片来自 Pizza Tower 游戏，仅用于个人学习展示 🍕
            </p>
            <p className="text-sm text-gray-400">
              Made with ❤️ by Milo & Family
            </p>
          </div>
          
          <div className="border-t border-gray-700 pt-4">
            <p className="text-xs text-gray-500">
              此网站为个人学习项目，不用于商业用途
            </p>
            <div className="mt-2 flex justify-center gap-4">
              <a 
                href={gameInfo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-blue-400 hover:text-blue-300"
              >
                了解更多: Pizza Tower Wiki →
              </a>
              <Link to="/admin" className="text-sm text-purple-400 hover:text-purple-300">
                🎬 管理视频
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

function App() {
  return (
    <Router basename="/pizza-tower-characters">
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/character/:id" element={<CharacterDetail />} />
        <Route path="/admin" element={<AdminPanel />} />
      </Routes>
    </Router>
  )
}

export default App
