import { useNavigate } from 'react-router-dom'
import GifPlayer from './GifPlayer'

export default function CharacterCard({ character }) {
  const navigate = useNavigate()

  return (
    <div 
      onClick={() => navigate(`/character/${character.id}`)}
      className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer"
    >
      <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 relative">
        {character.gif ? (
          <GifPlayer src={character.gif} alt={character.name} />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-8xl">
            {character.emoji || '🍕'}
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-2xl font-bold" style={{ color: character.color }}>
            {character.name}
          </h3>
          <span className="px-3 py-1 bg-gray-100 rounded-full text-xs text-gray-600 font-medium">
            {character.role}
          </span>
        </div>
        
        <p className="text-gray-600 leading-relaxed">
          {character.description}
        </p>
        
        {character.abilities && character.abilities.length > 0 && (
          <div className="mt-4 pt-4 border-t border-gray-200">
            <h4 className="text-sm font-semibold text-gray-700 mb-2">特殊能力:</h4>
            <div className="flex flex-wrap gap-2">
              {character.abilities.map((ability, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-gradient-to-r from-yellow-100 to-orange-100 text-gray-700 rounded text-xs font-medium"
                >
                  {ability}
                </span>
              ))}
            </div>
          </div>
        )}
        
        <div className="mt-4 flex items-center justify-end text-red-600 font-medium text-sm">
          <span>查看详情 →</span>
        </div>
      </div>
    </div>
  )
}
