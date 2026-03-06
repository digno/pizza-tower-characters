import db from './db.js';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const initialData = {
  characters: [
    {
      id: 'peppino',
      name: 'Peppino Spaghetti',
      role: '主角',
      description: '意大利披萨店老板，为了拯救自己的披萨店而踏上 Pizza Tower 的冒险之旅。性格急躁但充满决心！',
      emoji: '👨‍🍳',
      color: '#DC2626',
      abilities: ['超级奔跑', '跳跃攻击', '变身能力'],
      details: {
        gameplayTips: 'Peppino 是最容易上手的角色，适合新手玩家。',
        bilibiliVideos: [
          { title: 'Pizza Tower 教程', description: '详细讲解', bvid: 'bvid=BV1Sz421Q7Mx' }
        ],
        trivia: ['Peppino 的名字来源于意大利语的"胡椒"（Pepe）']
      }
    },
    {
      id: 'noise',
      name: 'The Noise',
      role: '可玩角色',
      description: '搞怪的噪音角色，是游戏中的第二位可玩角色。拥有独特的滑板技能！',
      emoji: '🤡',
      color: '#FBBF24',
      abilities: ['滑板冲刺', '双重跳跃', '噪音攻击'],
      details: {
        gameplayTips: 'The Noise 是一个技巧型角色。',
        bilibiliVideos: [
          { title: 'The Noise 教程', description: '玩法讲解', bvid: 'bvid=BV1F1421D7Cs' }
        ],
        trivia: ['The Noise 的设计灵感来自小丑和噪音污染']
      }
    }
  ]
};

function migrateData() {
  console.log('🔄 Starting data migration...');

  const insertCharacter = db.prepare(`
    INSERT OR REPLACE INTO characters (id, name, role, description, emoji, color, gif)
    VALUES (@id, @name, @role, @description, @emoji, @color, @gif)
  `);

  const insertAbility = db.prepare(`
    INSERT INTO abilities (character_id, ability)
    VALUES (?, ?)
  `);

  const insertVideo = db.prepare(`
    INSERT INTO videos (character_id, title, description, bvid)
    VALUES (?, ?, ?, ?)
  `);

  const insertTrivia = db.prepare(`
    INSERT INTO trivia (character_id, fact)
    VALUES (?, ?)
  `);

  const insertGameplayTips = db.prepare(`
    INSERT INTO gameplay_tips (character_id, tips)
    VALUES (?, ?)
  `);

  const transaction = db.transaction(() => {
    for (const char of initialData.characters) {
      insertCharacter.run({
        id: char.id,
        name: char.name,
        role: char.role,
        description: char.description,
        emoji: char.emoji,
        color: char.color,
        gif: char.gif || null
      });

      if (char.abilities) {
        for (const ability of char.abilities) {
          insertAbility.run(char.id, ability);
        }
      }

      if (char.details?.bilibiliVideos) {
        for (const video of char.details.bilibiliVideos) {
          insertVideo.run(char.id, video.title, video.description, video.bvid);
        }
      }

      if (char.details?.trivia) {
        for (const fact of char.details.trivia) {
          insertTrivia.run(char.id, fact);
        }
      }

      if (char.details?.gameplayTips) {
        insertGameplayTips.run(char.id, char.details.gameplayTips);
      }
    }
  });

  transaction();

  console.log('✅ Data migration completed successfully!');
  console.log(`📊 Migrated ${initialData.characters.length} characters`);
}

migrateData();

export { initialData };
