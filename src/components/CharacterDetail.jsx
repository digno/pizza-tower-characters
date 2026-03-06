import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getCharacterById } from '../api/characters'
import GifPlayer from './GifPlayer'

export default function CharacterDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [character, setCharacter] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getCharacterById(id)
      .then(data => {
        setCharacter(data)
        setLoading(false)
      })
      .catch(err => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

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

  if (error || !character) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-orange-50 to-red-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">角色未找到</h1>
          <button 
            onClick={() => navigate('/')}
            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            返回首页
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-orange-50 to-red-50">
      <div className="container mx-auto px-4 py-8">
        <button 
          onClick={() => navigate('/')}
          className="mb-6 px-4 py-2 bg-white rounded-lg shadow hover:shadow-lg transition-all flex items-center gap-2"
        >
          <span>←</span>
          <span>返回角色列表</span>
        </button>

        <div className="bg-white rounded-xl shadow-2xl overflow-hidden max-w-6xl mx-auto">
          <div className="md:flex">
            <div className="md:w-1/2 bg-gradient-to-br from-gray-100 to-gray-200 p-8">
              <div className="aspect-square max-w-md mx-auto">
                {character.gif ? (
                  <GifPlayer src={character.gif} alt={character.name} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-9xl bg-white rounded-lg">
                    {character.emoji || '🍕'}
                  </div>
                )}
              </div>
            </div>

            <div className="md:w-1/2 p-8">
              <div className="flex items-center gap-4 mb-6">
                <h1 className="text-5xl font-black" style={{ color: character.color }}>
                  {character.name}
                </h1>
                <span className="px-4 py-2 bg-gray-100 rounded-full text-sm font-medium text-gray-600">
                  {character.role}
                </span>
              </div>

              <div className="space-y-6">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                    <span>📝</span> 角色介绍
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {character.description}
                  </p>
                </div>

                {character.abilities && character.abilities.length > 0 && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                      <span>⚡</span> 特殊能力
                    </h2>
                    <div className="flex flex-wrap gap-3">
                      {character.abilities.map((ability, index) => (
                        <span 
                          key={index}
                          className="px-4 py-2 bg-gradient-to-r from-yellow-100 to-orange-100 text-gray-700 rounded-lg text-base font-medium shadow"
                        >
                          {ability}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {character.details && (
            <div className="border-t border-gray-200">
              {character.details.gameplayTips && (
                <div className="p-8 bg-gradient-to-r from-blue-50 to-cyan-50">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                    <span className="text-4xl">🎮</span> 游戏攻略 & 通关心得
                  </h2>
                  <div className="bg-white rounded-lg p-6 shadow">
                    {character.details.gameplayTips.split('\n').map((tip, index) => (
                      <p key={index} className="text-gray-700 leading-relaxed mb-2">
                        {tip}
                      </p>
                    ))}
                  </div>
                </div>
              )}

              {character.videos && character.videos.length > 0 && (
                <div className="p-8 bg-gradient-to-r from-pink-50 to-purple-50">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                    <span className="text-4xl">📺</span> B站视频推荐
                  </h2>
                  <p className="text-sm text-gray-500 mb-4">
                    共 {character.videos.length} 个精选视频
                  </p>
                  
                  {character.videos.length === 1 ? (
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                      <div className="p-4 border-b border-gray-200">
                        <h3 className="font-bold text-gray-800 text-lg mb-1">{character.videos[0].title}</h3>
                        <p className="text-sm text-gray-600">{character.videos[0].description}</p>
                      </div>
                      <div className="aspect-video">
                        <iframe
                          src={`https://player.bilibili.com/player.html?${character.videos[0].bvid}&high_quality=1&danmaku=0`}
                          className="w-full h-full"
                          frameBorder="0"
                          allowFullScreen
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        />
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
                        <div className="p-4 border-b border-gray-200">
                          <div className="flex items-center justify-between mb-2">
                            <h3 className="font-bold text-gray-800 text-lg">{character.videos[0].title}</h3>
                            <span className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded">精选</span>
                          </div>
                          <p className="text-sm text-gray-600">{character.videos[0].description}</p>
                        </div>
                        <div className="aspect-video">
                          <iframe
                            src={`https://player.bilibili.com/player.html?${character.videos[0].bvid}&high_quality=1&danmaku=0`}
                            className="w-full h-full"
                            frameBorder="0"
                            allowFullScreen
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                          />
                        </div>
                      </div>
                      
                      {character.videos.length > 1 && (
                        <>
                          <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
                            <span>📹</span>
                            <span>更多视频</span>
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {character.videos.slice(1).map((video, index) => (
                              <div key={index} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="aspect-video">
                                  <iframe
                                    src={`https://player.bilibili.com/player.html?${video.bvid}&high_quality=1&danmaku=0`}
                                    className="w-full h-full"
                                    frameBorder="0"
                                    allowFullScreen
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                  />
                                </div>
                                <div className="p-3">
                                  <h4 className="font-medium text-gray-800 text-sm line-clamp-2">{video.title}</h4>
                                  <p className="text-xs text-gray-500 mt-1 line-clamp-1">{video.description}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </>
                      )}
                    </>
                  )}
                </div>
              )}

              {character.details.trivia && character.details.trivia.length > 0 && (
                <div className="p-8 bg-gradient-to-r from-yellow-50 to-orange-50">
                  <h2 className="text-3xl font-bold text-gray-800 mb-4 flex items-center gap-3">
                    <span className="text-4xl">💡</span> 趣味知识
                  </h2>
                  <ul className="space-y-3">
                    {character.details.trivia.map((fact, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <span className="text-2xl">•</span>
                        <p className="text-gray-700 leading-relaxed">{fact}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
