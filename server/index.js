import express from 'express';
import cors from 'cors';
import db from './db.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.get('/api/characters', (req, res) => {
  try {
    const characters = db.prepare(`
      SELECT 
        c.*,
        GROUP_CONCAT(DISTINCT a.ability) as abilities,
        GROUP_CONCAT(DISTINCT t.fact) as trivia,
        gt.tips as gameplay_tips
      FROM characters c
      LEFT JOIN abilities a ON c.id = a.character_id
      LEFT JOIN trivia t ON c.id = t.character_id
      LEFT JOIN gameplay_tips gt ON c.id = gt.character_id
      GROUP BY c.id
    `).all();

    const result = characters.map(char => ({
      ...char,
      abilities: char.abilities ? char.abilities.split(',') : [],
      trivia: char.trivia ? char.trivia.split(',') : [],
      gameplay_tips: char.gameplay_tips
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/characters/:id', (req, res) => {
  try {
    const char = db.prepare(`
      SELECT 
        c.*,
        GROUP_CONCAT(DISTINCT a.ability) as abilities,
        GROUP_CONCAT(DISTINCT t.fact) as trivia,
        gt.tips as gameplay_tips
      FROM characters c
      LEFT JOIN abilities a ON c.id = a.character_id
      LEFT JOIN trivia t ON c.id = t.character_id
      LEFT JOIN gameplay_tips gt ON c.id = gt.character_id
      WHERE c.id = ?
      GROUP BY c.id
    `).get(req.params.id);

    if (!char) {
      return res.status(404).json({ error: 'Character not found' });
    }

    const videos = db.prepare(`
      SELECT title, description, bvid
      FROM videos
      WHERE character_id = ?
    `).all(req.params.id);

    res.json({
      ...char,
      abilities: char.abilities ? char.abilities.split(',') : [],
      trivia: char.trivia ? char.trivia.split(',') : [],
      gameplay_tips: char.gameplay_tips,
      videos
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/characters/:id/videos', (req, res) => {
  try {
    const { title, description, bvid } = req.body;
    
    if (!title || !description || !bvid) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const result = db.prepare(`
      INSERT INTO videos (character_id, title, description, bvid)
      VALUES (?, ?, ?, ?)
    `).run(req.params.id, title, description, bvid);

    res.json({ 
      success: true, 
      videoId: result.lastInsertRowid,
      message: 'Video added successfully' 
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/videos/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM videos WHERE id = ?').run(req.params.id);
    
    if (result.changes === 0) {
      return res.status(404).json({ error: 'Video not found' });
    }

    res.json({ success: true, message: 'Video deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/game-info', (req, res) => {
  res.json({
    title: 'Pizza Tower',
    developer: 'Tour de Pizza',
    releaseYear: 2023,
    description: 'Pizza Tower 是一款快节奏的 2D 平台游戏，灵感来自经典的 Wario Land 系列。玩家扮演 Peppino Spaghetti，攀登 Pizza Tower 拯救自己的披萨店！',
    website: 'https://pizzatower.wiki/'
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📡 API endpoints:`);
  console.log(`   GET  /api/characters`);
  console.log(`   GET  /api/characters/:id`);
  console.log(`   POST /api/characters/:id/videos`);
  console.log(`   DELETE /api/videos/:id`);
  console.log(`   GET  /api/game-info`);
});
