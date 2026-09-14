/* 所有可更新的个人内容集中在这里，页面会自动读取并渲染。 */
const portfolioData = {
  availability: '现在正在接一些有趣的项目',
  intro: '我是一名新媒体创作者，兼具行政统筹与项目管理经验。擅长内容拍摄与账号起号，熟悉办公统筹，一直在思考：能不能做得更出彩一点？',
  email: 'Chenchen Liu@163.com',
  resumeLink: 'mailto:hello@linman.design?subject=请发我一份简历',
  bio: '过去几年，我和不同团队协作，把创意想法转化成可落地的项目与内容。我的工具箱里有相机、Excel、Word，还有一颗愿意持续探索、细心统筹的头脑。',
  skills: [
    { name: '展览谋划', detail: '研究 · 策略 · UI/UX', level: '01' },
    { name: '新媒体传播', detail: '定位 · 视觉系统 · 传播', level: '02' },
    { name: '创意开发', detail: 'HTML · CSS · JavaScript', level: '03' }
  ],
  projects: [
    { title: '让艺术走进日常现场', type: '展览策展', year: '2025', description: '在START星美术馆参与展览策展工作，统筹展览落地、行政协调与现场执行，搭建艺术和观众之间沟通的桥梁。', image: './DSC03242.JPG', color: 'yellow', number: '01' },
    { title: '新IP快速破局', type: '新媒体项目', year: '2026', description: '从零启动短视频账号，两个月内账号涨粉突破50万，打造多条百万级播放视频，完成内容拍摄与流量运营。', image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1200&q=85', color: 'blue', number: '02' },
    { title: '课堂美育教育实践', type: '教学项目', year: '2024', description: '负责课堂教学与学生引导，策划美育相关课程内容，设计互动环节，传递艺术审美思维。', image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85', color: 'pink', number: '03' },
    { title: '图文内容策划与撰写', type: '内容运营', year: '2025', description: '独立完成图文内容选题与撰写，整理素材、排版发布，持续优化内容方向，提升阅读与互动数据。', image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?auto=format&fit=crop&w=1200&q=85', color: 'orange', number: '04' }
  ],
  notes: [
    { date: '2024.06.18', title: '先判断问题，再开始设计 从一个真问题开始', category: 'DESIGN THINKING', color: 'pink' },
    { date: '2024.05.02', title: '把大目标拆成小任务 拆成可执行小步骤', category: 'LIFE & WORK', color: 'yellow' },
    { date: '2024.03.14', title: '让内容清楚，完整视觉把结果落地', category: 'TOOLS', color: 'blue' }
  ]
};
