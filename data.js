/* 所有可更新的个人内容集中在这里，页面会自动读取并渲染。 */
const portfolioData = {
  availability: '现在正在接一些有趣的项目',
  intro: '我是一名新媒体创作者，兼具行政统筹与项目管理经验。擅长内容拍摄与账号起号，熟悉办公统筹，一直在思考：能不能做得更出彩一点？',
  email: 'Chenchen Liu@163.com',
  resumeLink: 'mailto:hello@linman.design?subject=请发我一份简历',
  bio: '过去 6 年，我和各种各样的团队一起，把模糊的想法整理成清晰、好用、让人想多看一眼的体验。我的工具箱里有 Figma、React、相机，还有一颗不太安分的脑袋。',
  skills: [
    { name: '产品体验', detail: '研究 · 策略 · UI/UX', level: '01' },
    { name: '品牌视觉', detail: '定位 · 视觉系统 · 传播', level: '02' },
    { name: '创意开发', detail: 'HTML · CSS · JavaScript', level: '03' }
  ],
  projects: [
    { title: '把日子过成一首诗', type: '品牌视觉', year: '2024', description: '为一家不想长大的生活方式品牌，设计一套会呼吸的视觉系统。', image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85', color: 'yellow', number: '01' },
    { title: 'Tiny Habits', type: '产品设计', year: '2023', description: '一个帮助人们把大目标拆成小习惯的轻量级 App。', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=85', color: 'blue', number: '02' },
    { title: '城市漫游指南', type: '实验项目', year: '2023', description: '把城市里那些容易错过的风景，做成一份可以随身携带的指南。', image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85', color: 'pink', number: '03' },
    { title: 'Saturday Coffee Club', type: '品牌视觉', year: '2022', description: '从一杯咖啡开始，重新设计周末的打开方式。', image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85', color: 'orange', number: '04' }
  ],
  notes: [
    { date: '2024.06.18', title: '为什么好的设计，应该有一点点笨拙？', category: 'DESIGN THINKING', color: 'pink' },
    { date: '2024.05.02', title: '我从养植物这件事里学到的三个产品道理', category: 'LIFE & WORK', color: 'yellow' },
    { date: '2024.03.14', title: '给自己的数字花园：一些工具和方法', category: 'TOOLS', color: 'blue' }
  ]
};
