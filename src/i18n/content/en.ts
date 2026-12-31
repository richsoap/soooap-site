import type { Copy } from '../config';

export default {
  nav: { home: 'Studio', game: 'Game', faq: 'FAQ', log: 'Devlog', picks: 'Picks' },
  picks: { title: "Moyu's Picks", intro: 'Indie games I recommend, what makes each one special and who might want to skip it.', published: 'Published', updated: 'Updated' },
  studio: 'LoafBird Studio',
  intro: 'I’m the solo developer behind LoafBird Studio. I make independent games with AI helping out on both code and art.',
  game: 'Gunmine Inc.',
  development: 'Gunmine Inc. is in active development at LoafBird Studio. I’m building it in Godot 4 with C# and using AI to help with programming and artwork.',
  art: 'The art starts with fine architectural lines on warm sketch paper. About 85% of the page stays open, so four vivid colored-pencil accents stand out.',
  palette: ['Engineering yellow', 'Crimson', 'Electric cyan', 'Warm amber'],
  faq: 'Who’s making Gunmine Inc., what tools are involved, and where can you follow development?',
  questions: [
    ['What is Gunmine Inc.?', 'Gunmine Inc. is an independent game currently in development.'],
    ['Who makes Gunmine Inc.?', 'LoafBird Studio is a one-person indie studio. The developer goes by 摸鱼鸽 in Chinese.'],
    ['Which engine does the game use?', 'Gunmine Inc. uses Godot 4 and C#.'],
    ['How does AI fit into development?', 'The developer uses AI to assist with engineering and art production.'],
    ['What does the artwork look like?', 'It pairs architectural sketches on warm paper with vivid yellow, crimson, cyan and amber colored-pencil marks.'],
    ['Where can I follow the project?', 'Look for LoafBird Studio or 摸鱼鸽做游戏 on Bilibili. Four devlog episodes have been published so far.'],
  ],
  log: 'Four episodes from my Bilibili series. Search for LoafBird Studio or 摸鱼鸽做游戏 to watch.',
  episodes: [
    ['Why make a game with AI?', 'I introduce myself and explain why I’m taking on a game solo as a programmer.'],
    ['A workbench of my own', 'I built a tool to keep prompts, versions and art assets together.'],
    ['Wrestling with procedural terrain', 'How do you generate distinct biomes and still give vehicles ground they can drive on?'],
    ['From two minutes to 30 seconds', 'I reworked the devlog into short, paper-style slides and cut each update down to half a minute.'],
  ],
} satisfies Copy;
