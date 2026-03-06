#!/usr/bin/env python3
"""
快速添加视频工具
使用方法：python3 add-video.py
"""

def add_video():
    print("🍕 Pizza Tower 视频添加工具")
    print("=" * 50)
    
    characters = [
        'peppino', 'noise', 'gustavo', 'pepperman',
        'vigilante', 'pizzaface', 'fake-peppino', 'pizzahead'
    ]
    
    print("\n可用角色：")
    for i, char in enumerate(characters, 1):
        print(f"  {i}. {char}")
    
    char_idx = int(input("\n选择角色编号: ")) - 1
    if char_idx < 0 or char_idx >= len(characters):
        print("❌ 无效选择")
        return
    
    character = characters[char_idx]
    
    print(f"\n为 {character} 添加视频：")
    print("-" * 50)
    
    title = input("视频标题: ")
    description = input("视频描述: ")
    bv_id = input("BV号 (例如 BV1Sz421Q7Mx): ")
    
    if not bv_id.startswith('BV'):
        print("❌ BV号必须以 BV 开头")
        return
    
    print("\n" + "=" * 50)
    print("✅ 生成代码：")
    print("=" * 50)
    print(f"""
{{
  title: '{title}',
  description: '{description}',
  bvid: 'bvid={bv_id}'
}}
""")
    print("\n请将以上代码添加到 src/data/characters.js 中对应角色的 bilibiliVideos 数组里")

if __name__ == '__main__':
    add_video()
