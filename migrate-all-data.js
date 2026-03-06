import db from './server/db.js';

const allCharacters = [
  {
    id: 'peppino',
    name: 'Peppino Spaghetti',
    role: '主角',
    description: '意大利披萨店老板，为了拯救自己的披萨店而踏上 Pizza Tower 的冒险之旅。性格急躁但充满决心！',
    emoji: '👨‍🍳',
    color: '#DC2626',
    gif: '/src/assets/gifs/peppino-idle.gif',
    abilities: ['超级奔跑', '跳跃攻击', '变身能力'],
    gameplayTips: `Peppino 是最容易上手的角色，适合新手玩家。

**基础操作技巧：**
- 按住冲刺键可以加速，速度越快破坏力越强
- 在墙上跳跃可以攀爬高墙
- 下落时按攻击键可以进行下坠攻击

**进阶技巧：**
- 利用 Mach Run（高速冲刺）可以撞碎障碍物
- 学会 Super Jump（超级跳跃）可以到达隐藏区域
- 变身形态（如骑士、幽灵）各有特殊能力

**通关建议：**
1. 先熟悉每个关卡的基本路线
2. 收集所有 Toppins（小披萨人）获得额外分数
3. 不要着急，Pizza Time 倒计时足够完成关卡`,
    videos: [
      { title: 'Pizza Tower 教程：如何操作 Peppino', description: '详细讲解 Peppino 的基础操作和进阶技巧', bvid: 'bvid=BV1Sz421Q7Mx' },
      { title: 'Pizza Tower 101%全成就速通', description: '世界纪录级别全关卡P评价通关', bvid: 'bvid=BV1Cg4y137vo' }
    ],
    trivia: [
      'Peppino 的名字来源于意大利语的"胡椒"（Pepe）',
      '他的披萨店名叫"Peppino\'s Pizza"',
      '角色设计灵感来自经典游戏 Wario Land 系列'
    ]
  },
  {
    id: 'noise',
    name: 'The Noise',
    role: '可玩角色',
    description: '搞怪的噪音角色，是游戏中的第二位可玩角色。拥有独特的滑板技能！',
    emoji: '🤡',
    color: '#FBBF24',
    gif: '/src/assets/gifs/noise-idle.gif',
    abilities: ['滑板冲刺', '双重跳跃', '噪音攻击'],
    gameplayTips: `The Noise 是一个技巧型角色，操作难度比 Peppino 高。

**独特技能：**
- 滑板：可以在空中滑翔，有独特的物理效果
- 双重跳跃：可以在空中再次跳跃
- 噪音攻击：投掷噪音炸弹攻击敌人

**操作要点：**
- 利用滑板在空中延长滞空时间
- 双重跳跃可以到达 Peppino 无法到达的区域
- 噪音炸弹可以远程攻击敌人

**适合玩家：**
- 喜欢挑战高难度关卡的玩家
- 想要探索隐藏区域的玩家
- 已经熟练掌握 Peppino 的玩家`,
    videos: [
      { title: 'The Noise 无伤全 Boss 战', description: 'The Noise 角色无伤通关所有 Boss', bvid: 'bvid=BV1F1421D7Cs' }
    ],
    trivia: [
      'The Noise 的设计灵感来自小丑和噪音污染',
      '他有自己的女朋友叫 Noisette',
      '是游戏中唯一可以使用滑板的角色'
    ]
  },
  {
    id: 'gustavo',
    name: 'Gustavo',
    role: '配角',
    description: '吉他手角色，与搭档 Brick 一起行动。充满音乐天赋的友善角色！',
    emoji: '🎸',
    color: '#10B981',
    gif: '/src/assets/gifs/gustavo-idle.gif',
    abilities: ['吉他攻击', '与 Brick 合体', '音乐力量'],
    gameplayTips: `Gustavo 和 Brick 是一对搭档，在特定关卡可以使用。

**独特机制：**
- Gustavo 可以骑在 Brick 背上
- Brick 可以撞碎特殊障碍物
- 吉他攻击可以击退敌人

**关卡特点：**
- 只在特定关卡出现
- 有独特的音乐和关卡设计
- 需要利用 Brick 的力量解谜

**通关技巧：**
1. 学会切换 Gustavo 和 Brick 的模式
2. 利用 Brick 的冲撞能力
3. 注意收集音符获得额外分数`,
    videos: [
      { title: 'Pizza Tower 教程系列', description: '包含 Gustavo & Brick 玩法讲解', bvid: 'bvid=BV1Sz421Q7Mx' }
    ],
    trivia: [
      'Gustavo 的吉他不仅是武器，也是他的标志',
      'Brick 是一只老鼠，是 Gustavo 的好搭档',
      '他们的关卡音乐非常有特色'
    ]
  },
  {
    id: 'pepperman',
    name: 'Pepperman',
    role: 'Boss',
    description: '第一个 Boss，一个艺术感十足的辣椒角色。喜欢创作艺术品！',
    emoji: '🌶️',
    color: '#8B5CF6',
    gif: '/src/assets/gifs/pepperman-idle.gif',
    abilities: ['艺术攻击', '冲刺撞击', '绘画陷阱'],
    gameplayTips: `Pepperman 是游戏的第一个 Boss，难度适中。

**Boss 战流程：**
第一阶段：
- Pepperman 会在画布上移动
- 躲避他的冲刺攻击
- 趁他作画时攻击

第二阶段：
- 攻击速度加快
- 会召唤艺术品攻击
- 注意躲避绘画陷阱

**通关策略：**
1. 观察 Pepperman 的移动规律
2. 等他停下来作画时攻击
3. 不要贪攻击，安全第一
4. 保持移动，避免被撞到

**评分技巧：**
- 快速击败可以获得 S 评价
- 不受伤害可以获得额外分数`,
    videos: [
      { title: 'Pepperman Boss 无伤打法详解', description: '甜椒人P评价Boss战教学', bvid: 'bvid=BV1eY4y1D74d' },
      { title: 'Pepperman 音乐剧', description: '熟肉音乐剧：甜椒人来袭', bvid: 'bvid=BV1p7421Z7Az' }
    ],
    trivia: [
      'Pepperman 是一个艺术家，喜欢画自画像',
      '他的关卡主题是美术馆',
      '是游戏中唯一的辣椒角色'
    ]
  },
  {
    id: 'vigilante',
    name: 'The Vigilante',
    role: 'Boss',
    description: '第二个 Boss，一个牛仔风格的芝士角色。擅长射击！',
    emoji: '🤠',
    color: '#F59E0B',
    gif: '/src/assets/gifs/vigilante-idle.gif',
    abilities: ['枪械射击', '绳索陷阱', '牛仔精神'],
    gameplayTips: `The Vigilante 是第二个 Boss，难度比 Pepperman 高。

**Boss 战流程：**
第一阶段：
- 使用手枪射击
- 注意躲避子弹
- 利用掩体保护自己

第二阶段：
- 会使用绳索陷阱
- 移动速度加快
- 攻击更加频繁

**通关策略：**
1. 利用场景中的掩体
2. 在他换子弹时攻击
3. 注意地上的绳索陷阱
4. 保持距离，寻找攻击机会

**评价要求：**
- 快速通关：S 评价
- 不受伤害：完美评价`,
    videos: [
      { title: 'The Vigilante Boss 无伤打法', description: '奶酪警长P评价Boss战教学', bvid: 'bvid=BV1eY4y1D74d' }
    ],
    trivia: [
      'The Vigilante 是一个芝士块，但有牛仔的装扮',
      '他的关卡主题是西部荒野',
      '是游戏中唯一使用枪械的 Boss'
    ]
  },
  {
    id: 'pizzaface',
    name: 'Pizzaface',
    role: 'Boss',
    description: '游戏的标志性反派，会追逐玩家的可怕披萨脸！',
    emoji: '🍕',
    color: '#EF4444',
    gif: '/src/assets/gifs/pizzaface-idle.gif',
    abilities: ['追逐玩家', 'Pizza Time', '变形攻击'],
    gameplayTips: `Pizzaface 不是传统的 Boss，而是游戏的核心机制。

**Pizza Time 机制：**
- 到达关卡终点时会触发 Pizza Time
- Pizzaface 会开始追逐玩家
- 必须在限定时间内逃回起点

**应对策略：**
1. 熟悉关卡路线，找到最短路径
2. 利用 Mach Run（高速冲刺）快速移动
3. 不要停下，保持速度
4. 注意躲避障碍物

**评分影响：**
- 快速逃出可以获得高评价
- 被 Pizzaface 追上会损失生命
- 熟练玩家可以无伤通过

**高级技巧：**
- 利用传送门可以快速移动
- 某些关卡有隐藏捷径`,
    videos: [
      { title: 'Pizzaface Boss 无伤P评分', description: '披萨脸Boss战完整演示', bvid: 'bvid=BV1Sz421Q7Mx' },
      { title: "It's Pizza Time 音乐剧", description: '高质量填词翻唱音乐剧', bvid: 'bvid=BV1RD421A7FK' }
    ],
    trivia: [
      'Pizzaface 是游戏的标志性形象',
      '他的设计灵感来自恐怖电影中的追逐场景',
      'Pizza Time 机制是游戏的核心特色'
    ]
  },
  {
    id: 'fake-peppino',
    name: 'Fake Peppino',
    role: 'Boss',
    description: 'Peppino 的扭曲版本，拥有诡异的外表和不可预测的行动！',
    emoji: '👾',
    color: '#6366F1',
    gif: '/src/assets/gifs/fake-peppino-idle.gif',
    abilities: ['变形攻击', '瞬移', '复制能力'],
    gameplayTips: `Fake Peppino 是最诡异的 Boss，行动不可预测。

**Boss 战特点：**
- 模仿 Peppino 的动作
- 移动轨迹诡异
- 会分裂成多个分身

**通关策略：**
1. 观察 Fake Peppino 的移动规律
2. 不要被他误导，保持冷静
3. 等他露出破绽时攻击
4. 注意躲避分身

**难度评价：**
- 初见杀 Boss，需要多次尝试
- 熟练后可以快速击败
- 是游戏中最独特的 Boss 战

**心理准备：**
- 这个 Boss 的设计很恐怖
- 保持冷静，不要慌张
- 多尝试几次就能掌握`,
    videos: [
      { title: 'Fake Peppino 无伤P评分', description: '假主角Boss战完整攻略', bvid: 'bvid=BV1g94y1y7ZD' }
    ],
    trivia: [
      'Fake Peppino 的设计灵感来自恐怖游戏',
      '他的动作模仿 Peppino 但更加扭曲',
      '是游戏中视觉最恐怖的 Boss'
    ]
  },
  {
    id: 'pizzahead',
    name: 'Pizzahead',
    role: '最终Boss',
    description: 'Pizza Tower 的最终 Boss，隐藏在 Pizzaface 内部的神秘角色！',
    emoji: '😈',
    color: '#7C3AED',
    gif: '/src/assets/gifs/pizzahead-idle.gif',
    abilities: ['多重攻击', '召唤 Boss', '最终形态'],
    gameplayTips: `Pizzahead 是游戏的最终 Boss，战斗分为多个阶段。

**最终战流程：**
第一阶段：
- Pizzaface 持续追逐
- 需要快速反应
- 利用场景道具

第二阶段：
- Pizzahead 现身
- 会召唤之前的 Boss
- 需要逐一击败

第三阶段（最终形态）：
- 最激烈的战斗
- 全技能使用
- 最终决战

**通关策略：**
1. 保持冷静，这是最终战
2. 回顾之前所有 Boss 的打法
3. 合理使用道具和技能
4. 不要放弃，多尝试几次

**评价要求：**
- 快速通关：S 评价
- 无伤通关：完美评价
- 收集所有秘密：真结局`,
    videos: [
      { title: 'Pizza Tower 101%全成就速通', description: '包含最终Boss完整通关流程', bvid: 'bvid=BV1Cg4y137vo' },
      { title: 'Pizza Tower 教程系列', description: '包含真结局解锁攻略', bvid: 'bvid=BV1Sz421Q7Mx' }
    ],
    trivia: [
      'Pizzahead 是 Pizzaface 背后的真正反派',
      '他的设计融合了游戏中所有 Boss 的元素',
      '击败他是完成游戏的必经之路'
    ]
  }
];

function migrateAllData() {
  console.log('🔄 开始迁移所有角色数据...\n');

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

  const deleteOldAbilities = db.prepare('DELETE FROM abilities WHERE character_id = ?');
  const deleteOldVideos = db.prepare('DELETE FROM videos WHERE character_id = ?');
  const deleteOldTrivia = db.prepare('DELETE FROM trivia WHERE character_id = ?');
  const deleteOldTips = db.prepare('DELETE FROM gameplay_tips WHERE character_id = ?');

  const transaction = db.transaction(() => {
    for (const char of allCharacters) {
      // 清理旧数据
      deleteOldAbilities.run(char.id);
      deleteOldVideos.run(char.id);
      deleteOldTrivia.run(char.id);
      deleteOldTips.run(char.id);

      // 插入角色基本信息
      insertCharacter.run({
        id: char.id,
        name: char.name,
        role: char.role,
        description: char.description,
        emoji: char.emoji,
        color: char.color,
        gif: char.gif
      });

      console.log(`✅ ${char.name} (${char.role})`);

      // 插入能力
      if (char.abilities) {
        for (const ability of char.abilities) {
          insertAbility.run(char.id, ability);
        }
      }

      // 插入视频
      if (char.videos) {
        for (const video of char.videos) {
          insertVideo.run(char.id, video.title, video.description, video.bvid);
        }
      }

      // 插入趣味知识
      if (char.trivia) {
        for (const fact of char.trivia) {
          insertTrivia.run(char.id, fact);
        }
      }

      // 插入攻略
      if (char.gameplayTips) {
        insertGameplayTips.run(char.id, char.gameplayTips);
      }
    }
  });

  transaction();

  console.log('\n✅ 数据迁移完成！');
  console.log(`📊 已迁移 ${allCharacters.length} 个角色的完整数据`);
  
  // 统计数据
  const stats = {
    characters: db.prepare('SELECT COUNT(*) as count FROM characters').get().count,
    abilities: db.prepare('SELECT COUNT(*) as count FROM abilities').get().count,
    videos: db.prepare('SELECT COUNT(*) as count FROM videos').get().count,
    trivia: db.prepare('SELECT COUNT(*) as count FROM trivia').get().count,
    tips: db.prepare('SELECT COUNT(*) as count FROM gameplay_tips').get().count
  };
  
  console.log('\n📈 数据统计：');
  console.log(`   角色: ${stats.characters} 个`);
  console.log(`   能力: ${stats.abilities} 个`);
  console.log(`   视频: ${stats.videos} 个`);
  console.log(`   趣味知识: ${stats.trivia} 条`);
  console.log(`   攻略: ${stats.tips} 条`);
}

migrateAllData();
