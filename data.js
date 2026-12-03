/* 页面内容集中在这里，便于按需更新个人资料与项目。 */
const portfolioData = {
  email: 'chenchenliu0315@gmail.com',
  resume: {
    name: 'Chenchen Liu',
    phone: '+852-5617 9405',
    location: 'Hong Kong',
    versions: [
      {
        language: 'ENGLISH VERSION',
        name: 'Chenchen Liu',
        profile: 'Fine Arts graduate and current MSc student in Arts Technology and Business at Lingnan University, with hands-on experience in art education, museum curation, and new media content creation. Skilled in exhibition planning and short-video production with proven audience-growth results.',
        sections: [
          {
            title: 'EDUCATION',
            entries: [
              { title: 'Lingnan University', date: 'Sep 2026 – Aug 2027', detail: 'Master of Science, Arts Technology and Business' },
              { title: 'Hunan City University', date: 'Sep 2021 – Jun 2025', detail: 'Bachelor of Arts, Fine Arts (Decoration)' }
            ]
          },
          {
            title: 'WORK EXPERIENCE',
            entries: [
              {
                title: 'Suzhou Liusha Company · New Media Videographer',
                date: 'May 2026 – Jun 2026',
                bullets: [
                  'Created multiple videos with over 1 million single views, enhancing brand online exposure.',
                  'Planned, shot, and edited short videos for the brand’s newly launched social media account. Grew the account to 500,000 followers within two months, with an overall video play rate reaching 30%.'
                ]
              },
              {
                title: 'Start Museum · Curatorial Assistant, Media Department',
                date: 'Jan 2025 – Dec 2025',
                bullets: [
                  'Assisted in exhibition implementation: Artists Genealogy Research No.19: Karolina Jabłońska: Which Way the Wind is Blowing.',
                  'Aided in constructing a site installation, mapping natural elements like wind, water, and clouds.'
                ]
              },
              {
                title: 'Zhen Yan High School · Classroom Teacher / Art and Design Instructor',
                date: 'Sep 2024 – Nov 2024',
                bullets: [
                  'Designed interdisciplinary arts activities such as “Art and Society” and “Intangible Cultural Heritage Preservation” to cultivate students’ cultural awareness and critical thinking.',
                  'Planned thematic arts projects, including campus art festivals and culturally themed exhibitions, integrating visual arts, music, and theater to enhance students’ cultural literacy.'
                ]
              },
              {
                title: 'Grain Warehouse / Micang Art Center · Exhibition Planning Intern',
                date: 'Jul 2022 – Sep 2022',
                bullets: ['Helped with preliminary exhibition research, venue setup, and on-site visitor inquiries.']
              }
            ]
          },
          {
            title: 'EXTRACURRICULAR EXPERIENCE',
            entries: [
              {
                title: 'Sketching & Investigation Group · Leader',
                date: 'Sep 2022 – Sep 2024',
                bullets: [
                  'Led members to Jincheng, Shanxi; Xiangxi, Hunan; and Luoyang, Henan to analyze local traditional handicraft markets.',
                  'Conducted on-site sketching and field research, producing a series of field sketches and realistic projects.'
                ]
              },
              {
                title: 'Nursing Home Service Programs · Volunteer',
                date: 'Sep 2021 – Sep 2022',
                bullets: ['Volunteered at nursing homes, cleaning premises and organizing small-scale cultural performances during holidays.']
              },
              {
                title: 'Individual Thesis Project',
                date: 'Sep 2021 – Sep 2022',
                detail: 'Between Cultural Authority and Public Accessibility (British Museum & Han Meilin Art Museum)'
              },
              {
                title: 'Personal Curatorial Project · Independent Curator',
                date: 'Sep 2021 – Sep 2022',
                link: 'https://www.kdocs.cn/l/cdCP156yzhj7'
              }
            ]
          },
          {
            title: 'HONORS & CERTIFICATES',
            entries: [{
              bullets: [
                'National Teacher Certification Examination (2025)',
                'Outstanding Peer Counselor, Student Affairs Office, Hunan City University (2024)',
                'Merit Student, Hunan City University (2024)',
                'Outstanding Student Leader, Hunan City University (2023)',
                'First Prize, National Youth Cup Art and Design Exhibition (2023)',
                'Third Prize, Sixth National Youth Cup Art and Design Competition (2022)'
              ]
            }]
          },
          {
            title: 'SKILLS',
            entries: [{
              bullets: [
                'Technical Skills: CapCut, InDesign, Adobe Acrobat, XIUMI, Photoshop',
                'Soft Skills: Leadership, Team Collaboration, Communication, Organization, Critical Thinking',
                'Languages: Mandarin (Native), English (Fluent)'
              ]
            }]
          }
        ]
      },
      {
        language: '繁體中文版',
        name: '劉晨晨',
        profile: '美術學士畢業，現為嶺南大學藝術科技與商業理學碩士研究生，具備藝術教育、博物館策展及新媒體內容製作的實務經驗；擅長展覽策劃與短視頻製作，並具備可驗證的帳號增長成果。',
        sections: [
          {
            title: '教育背景',
            entries: [
              { title: '嶺南大學', date: '2026年9月 – 2027年8月', detail: '藝術科技與商業理學碩士' },
              { title: '湖南城市學院', date: '2021年9月 – 2025年6月', detail: '美術學（裝飾方向）文學學士' }
            ]
          },
          {
            title: '工作經歷',
            entries: [
              {
                title: '蘇州流沙公司｜新媒體攝像師',
                date: '2026年5月 – 2026年6月',
                bullets: [
                  '製作多支單支播放量突破100萬的影片，提升品牌線上曝光度。',
                  '為品牌全新開設的社交媒體帳號負責起片、拍攝與剪輯；兩個月內將新帳號增長至50萬名追蹤者，整體影片播放率達30%。'
                ]
              },
              {
                title: '星美術館｜媒體部策展助理',
                date: '2025年1月 – 2025年12月',
                bullets: [
                  '協助展覽策劃與執行：《藝術家譜系研究第19期：卡羅琳娜・雅布隆斯卡：風往何處吹》（Artists Genealogy Research No.19: Karolina Jabłońska: Which Way the Wind is Blowing）。',
                  '協助場地裝置搭建，以風、水、雲等自然元素為創作映射主題。'
                ]
              },
              {
                title: '鎮燕高中｜課堂教師／藝術與設計導師',
                date: '2024年9月 – 2024年11月',
                bullets: [
                  '設計「藝術與社會」「非物質文化遺產保存」等跨領域藝術活動，培養學生的文化意識與批判性思維。',
                  '策劃校園藝術節、文化主題展覽等藝術專案，融合視覺藝術、音樂與戲劇元素，提升學生的文化素養。'
                ]
              },
              {
                title: '米倉藝術中心｜展覽策劃實習生',
                date: '2022年7月 – 2022年9月',
                bullets: ['負責展覽前期研究、場館佈置，以及現場觀眾諮詢接待。']
              }
            ]
          },
          {
            title: '課外經歷',
            entries: [
              {
                title: '寫生調查小組｜組長',
                date: '2022年9月 – 2024年9月',
                bullets: [
                  '帶領團隊前往山西晉城、湖南湘西、河南洛陽等地，分析當地傳統手工藝市場。',
                  '進行實地寫生與田野調查，完成系列田野速寫與寫實創作。'
                ]
              },
              {
                title: '安老院服務計劃｜義工',
                date: '2021年9月 – 2022年9月',
                bullets: ['於安老院協助清潔、佈置場地，並於節日期間籌辦小型文化表演活動。']
              },
              {
                title: '個人學位論文專案',
                date: '2021年9月 – 2022年9月',
                detail: '《文化權威與大眾可及性之間：大英博物館與韓美林藝術館之比較研究》（Between Cultural Authority and Public Accessibility: British Museum & Han Meilin Art Museum）'
              },
              {
                title: '個人策展項目｜獨立策展人',
                date: '2021年9月 – 2022年9月',
                link: 'https://www.kdocs.cn/l/cdCP156yzhj7'
              }
            ]
          },
          {
            title: '榮譽與證書',
            entries: [{
              bullets: [
                '國家教師資格考試（2025）',
                '湖南城市學院優秀學生事務處同儕輔導員（2024）',
                '湖南城市學院三好學生（2024）',
                '湖南城市學院優秀學生幹部（2023）',
                '全國青年杯高校藝術設計作品展一等獎（2023）',
                '第六屆全國青少年藝術裝飾設計大賽三等獎（2022）'
              ]
            }]
          },
          {
            title: '技能',
            entries: [{
              bullets: [
                '技術技能：剪映（CapCut）、InDesign、Adobe Acrobat、秀米（XIUMI）、Photoshop',
                '軟技能：領導力、團隊協作、溝通能力、組織能力、批判性思維',
                '語言能力：普通話（母語）、英語（流利）'
              ]
            }]
          }
        ]
      }
    ]
  },
  // 个人经历卡片：使用已确认的学习、项目与实践内容。
  explorationCards: [
    {
      icon: '🎓',
      title: '学历背景🎓',
      summary: '专注艺术与新媒体相关学习，持续把课堂知识转化为真实实践。',
      detail: '我持续学习艺术与新媒体相关知识，尝试把课堂观察、策划方法与创作表达带入实际项目中。',
      tags: ['持续学习', '艺术与新媒体']
    },
    {
      icon: '🏷️',
      title: '个人标签🏷️',
      summary: '展览策划与统筹、短视频内容创作、美育实践。',
      detail: '我习惯先梳理目标和流程，再和团队一起把想法落地；也乐于在展览、内容与美育之间尝试不同表达。',
      tags: ['项目统筹', '内容策划', '保持好奇']
    },
    {
      icon: '🔭',
      title: '正在探索的方向🔭',
      summary: '关注展览体验、短视频内容与艺术教育的连接。',
      detail: '从观众体验与内容表达出发，探索如何把艺术与新媒体转化成易理解、愿参与的体验。',
      tags: ['展览体验', '新媒体', '美育实践']
    },
    {
      icon: '🎨',
      title: '艺术作品🎨',
      summary: '参与展览执行、美育课堂与图文内容策划。',
      detail: '我的创作实践覆盖展览策划、课堂互动、短视频协作与图文企划，记录从想法整理到现场落地的过程。',
      tags: ['展览策划', '课堂实践', '内容创作']
    },
    {
      icon: '📱',
      title: '自媒体创作经历📱',
      summary: '参与短视频账号从 0 到 1 的创作，两个月涨粉超 50 万。',
      detail: '参与选题与内容拍摄协作；账号两个月内增长超过 50 万粉丝，并产出多条百万级播放作品。',
      tags: ['选题策划', '内容拍摄', '短视频']
    },
    {
      icon: '📚',
      title: '教学经历📚',
      summary: '参与美育课堂内容与互动设计，引导观察、表达和分享。',
      detail: '围绕艺术审美设计课程内容和互动环节，引导学生从观察开始，逐步表达自己的感受与想法。',
      tags: ['美育课程', '课堂互动', '学生引导']
    },
    {
      icon: '📊',
      title: '新媒体运营经历📊',
      summary: '协同账号起号、选题、拍摄发布，并观察数据反馈。',
      detail: '参与短视频账号从起号到日常运营的协作，关注定位、选题节奏与内容表现，结合反馈持续调整创作方向。',
      tags: ['账号运营', '内容策划', '数据观察']
    },
    {
      icon: '🏛️',
      title: '美术馆新媒体经历🏛️',
      summary: '在 START 星美术馆参与展览策划、行政协调和现场执行。',
      detail: '参与展览策划与落地，协调行政事务、团队和现场流程，关注如何让展览内容顺畅连接观众。',
      tags: ['START 星美术馆', '展览策划', '现场执行']
    },
    {
      icon: '🛠️',
      title: '我的技能🛠️',
      summary: '项目统筹、内容策划、拍摄剪辑与视觉表达。',
      detail: '我会把目标拆解为可执行步骤，协同推进项目；也参与内容选题、拍摄剪辑和图文视觉呈现。',
      tags: ['项目统筹', '内容策划', '拍摄剪辑', '视觉表达']
    },
    {
      icon: '💌',
      title: '如何联系我💌',
      summary: '有项目想法、合作邀请，或只是想聊聊？欢迎给我发邮件。',
      detail: '期待认识更多有趣的人，一起探索展览、新媒体、内容创作与美育实践的可能。',
      tags: ['合作邀请', '项目交流', '保持联系'],
      contact: true
    }
  ],
  // 作品图片使用 assets/ 占位文件，可直接替换路径或图片内容。
  projects: [
    {
      title: '让艺术走进日常现场',
      type: '展览策划',
      year: '2025',
      location: '上海 · 星美术馆',
      description: '参与 START 星美术馆展览策划与落地执行，协调团队、空间与现场流程，让艺术体验自然地发生在观众身边。',
      image: 'assets/work-exhibition.svg',
      mapX: 270,
      mapY: 355
    },
    {
      title: '从零启动一个新 IP',
      type: '新媒体运营',
      year: '2026',
      location: '内容工作室',
      description: '参与短视频账号从零起步的内容拍摄与运营，两个月积累超过 50 万关注，并产出多条百万级播放作品。',
      image: 'assets/work-social-video.svg',
      mapX: 482,
      mapY: 155
    },
    {
      title: '在课堂里种下美的种子',
      type: '美育实践',
      year: '2024',
      location: '校园 · 美育课堂',
      description: '围绕艺术审美设计课程与互动环节，在课堂中引导学生观察、表达与分享，让美育成为一次真实的参与。',
      image: 'assets/work-art-education.svg',
      mapX: 775,
      mapY: 325
    },
    {
      title: '把想法变成清晰的内容',
      type: '内容策划',
      year: '2025',
      location: '线上 · 内容企划',
      description: '独立完成图文选题、素材整理、内容撰写与版式发布，持续打磨内容方向，让复杂信息也能清楚抵达读者。',
      image: 'assets/work-content-planning.svg',
      mapX: 570,
      mapY: 520
    }
  ],
  notes: [
    { date: 'FIELD NOTE 01', title: '先找到真正的问题，再开始想答案。', category: '观察与策划' },
    { date: 'FIELD NOTE 02', title: '把大目标拆成小步骤，事情就开始动起来。', category: '项目与协作' },
    { date: 'FIELD NOTE 03', title: '好内容，是从认真倾听和持续记录开始的。', category: '内容与表达' }
  ]
};
