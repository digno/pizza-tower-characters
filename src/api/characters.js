const API_BASE_URL = 'http://localhost:3001/api';

// 动态导入所有 GIF 文件
const gifImports = import.meta.glob('../assets/gifs/*.gif');

async function getCharacterGif(id) {
  const gifPath = `../assets/gifs/${id}-idle.gif`;
  try {
    if (gifImports[gifPath]) {
      const module = await gifImports[gifPath]();
      return module.default;
    }
  } catch (error) {
    console.warn(`GIF not found for ${id}:`, error);
  }
  return null;
}

export async function getCharacters() {
  const response = await fetch(`${API_BASE_URL}/characters`);
  if (!response.ok) {
    throw new Error('Failed to fetch characters');
  }
  const data = await response.json();
  
  const charactersWithGifs = await Promise.all(
    data.map(async (char) => {
      const gif = await getCharacterGif(char.id);
      return {
        ...char,
        gif,
        details: {
          gameplayTips: char.gameplay_tips,
          bilibiliVideos: char.videos || [],
          trivia: char.trivia || []
        }
      };
    })
  );
  
  return charactersWithGifs;
}

export async function getCharacterById(id) {
  const response = await fetch(`${API_BASE_URL}/characters/${id}`);
  if (!response.ok) {
    throw new Error('Failed to fetch character');
  }
  const char = await response.json();
  const gif = await getCharacterGif(char.id);
  
  const allVideos = char.videos || [];
  const uniqueVideos = allVideos.filter((video, index, self) => 
    index === self.findIndex(v => v.bvid === video.bvid)
  );
  
  return {
    ...char,
    gif,
    videos: uniqueVideos,
    details: {
      gameplayTips: char.gameplay_tips,
      bilibiliVideos: [],
      trivia: char.trivia || []
    }
  };
}

export async function addVideo(characterId, video) {
  const response = await fetch(`${API_BASE_URL}/characters/${characterId}/videos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(video),
  });
  if (!response.ok) {
    throw new Error('Failed to add video');
  }
  return await response.json();
}

export async function deleteVideo(videoId) {
  const response = await fetch(`${API_BASE_URL}/videos/${videoId}`, {
    method: 'DELETE',
  });
  if (!response.ok) {
    throw new Error('Failed to delete video');
  }
  return await response.json();
}

export const gameInfo = {
  title: 'Pizza Tower',
  developer: 'Tour de Pizza',
  releaseYear: 2023,
  description: 'Pizza Tower 是一款快节奏的 2D 平台游戏，灵感来自经典的 Wario Land 系列。玩家扮演 Peppino Spaghetti，攀登 Pizza Tower 拯救自己的披萨店！',
  website: 'https://pizzatower.wiki/'
};
