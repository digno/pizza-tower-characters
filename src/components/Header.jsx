export default function Header() {
  return (
    <header className="bg-gradient-to-r from-red-600 via-red-500 to-orange-500 text-white py-12 shadow-2xl relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-4 left-10 text-6xl animate-bounce">🍕</div>
        <div className="absolute bottom-4 right-10 text-6xl animate-bounce delay-100">🎮</div>
        <div className="absolute top-1/2 left-1/4 text-4xl animate-pulse">⭐</div>
        <div className="absolute top-1/3 right-1/4 text-4xl animate-pulse delay-150">✨</div>
      </div>
      
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-6xl font-black mb-4 tracking-tight">
          🍕 Pizza Tower 🍕
        </h1>
        <h2 className="text-3xl font-bold mb-3 text-yellow-200">
          角色大百科
        </h2>
        <p className="text-xl text-yellow-100 max-w-2xl mx-auto">
          探索所有你喜爱的角色！点击 GIF 图片可以播放/暂停动画
        </p>
      </div>
    </header>
  )
}
