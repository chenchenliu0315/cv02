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
      title: '关于我',
      subtitle: '艺术表达 × 新媒体内容 × 项目落地',
      summary: '美术学士背景，持续探索艺术、内容与观众体验之间的连接。',
      paragraphs: [
        '刘晨晨（Cici），美术学（装饰方向）文学学士，履历列示于香港岭南大学艺术科技与商务理学硕士项目（2026.09–2027.08）。实践经历横跨艺术教育、美术馆策展、新媒体视频与视觉内容。',
        '我擅长把一个想法拆解为选题、内容、视觉与执行步骤；既关注表达是否有吸引力，也重视信息是否清楚、项目是否真正落地。'
      ],
      bullets: [
        { label: '内容实践', text: '参与短视频账号从 0 到 1 的内容策划、拍摄与运营，两个月增长至 50 万粉丝。' },
        { label: '艺术现场', text: '参与 START 星美术馆展览执行与场地装置搭建。' },
        { label: '跨领域协作', text: '有艺术与设计教学、图文视觉、活动策划和团队协作经验。' }
      ],
      images: [
        { src: 'assets/planets/profile.jpg', caption: '作品集个人形象照' }
      ],
      tags: ['美术学士', '内容策划', '视觉表达', '项目执行']
    },
    {
      icon: '🏷️',
      title: '教育背景',
      subtitle: '从美术与装饰方向，走向艺术科技与商务',
      summary: '以美术训练为基础，继续拓展艺术、科技与商业的交叉视野。',
      paragraphs: [
        '岭南大学｜艺术科技与商务理学硕士，2026 年 9 月至 2027 年 8 月（简历所列）。',
        '湖南城市学院｜美术学（装饰方向）文学学士，2021 年 9 月至 2025 年 6 月。所提供资料未列出具体主修课程，因此不额外补写课程名称。'
      ],
      bullets: [
        { label: '硕士阶段', text: '艺术科技与商务理学硕士；学校：香港岭南大学；时间：2026.09–2027.08。' },
        { label: '本科阶段', text: '美术学（装饰方向）文学学士；学校：湖南城市学院；时间：2021.09–2025.06。' },
        { label: '主修课程', text: '资料未列出。' }
      ],
      images: [],
      tags: ['岭南大学', '湖南城市学院', '美术学', '艺术科技']
    },
    {
      icon: '🔭',
      title: '专业技能',
      subtitle: '工具、协作与语言能力',
      summary: '覆盖短视频制作、平面设计、版式排版与内容运营的实用技能组合。',
      paragraphs: [
        '技能依据简历与作品集所列内容整理。资料没有提供软件熟练度等级，因此不标注未经确认的等级或评分。'
      ],
      bullets: [
        { label: '影像与剪辑', text: '剪映（CapCut）短视频剪辑。' },
        { label: '视觉与排版', text: 'Adobe Photoshop、InDesign、Adobe Acrobat、秀米（XIUMI）。' },
        { label: '项目协作', text: '项目统筹、多任务并行、团队协作、沟通与组织、批判性思维。' },
        { label: '语言', text: '普通话（母语）；英语（流利）。' }
      ],
      images: [
        { src: 'assets/planets/product-washer.jpg', caption: '智能洗袜机功能信息图' },
        { src: 'assets/planets/product-toothbrush.jpg', caption: '仿生牙刷产品信息图' }
      ],
      tags: ['CapCut', 'Photoshop', 'InDesign', 'XIUMI', '普通话 / 英语']
    },
    {
      icon: '🎨',
      title: '实习与工作经历',
      subtitle: '新媒体、策展、美育与展览执行',
      summary: '在内容团队、美术馆、学校与艺术中心积累不同场景的实践经验。',
      paragraphs: [
        '苏州流沙新媒体影像制作｜新媒体摄像师，2026.05–2026.06：参与品牌新账号的策划、拍摄与剪辑；简历记载账号两个月增长至 50 万粉丝，整体视频播放率达 30%，并有多支视频单支播放量超过 100 万。',
        'START 星美术馆｜媒体部策展助理，2025.01–2025.12：协助展览《艺术家谱系研究第 19 期：卡罗利娜·雅布隆斯卡：风往何处吹》执行，参与以风、水、云为映射的场地装置搭建；作品集另列 Safwan Dahoul 个展开幕支持。',
        '真颜高中｜艺术与设计教师，2024.09–2024.11：设计跨领域艺术活动与主题项目；米仓艺术中心｜展览策划实习生，2022.07–2022.09：参与前期研究、场地布置与现场观众咨询。2021.09–2022.09 参与安老院服务计划，协助清洁、布置场地及节日文化活动。'
      ],
      bullets: [
        { label: '新媒体影像', text: '选题与内容策划、短视频拍摄剪辑、账号协作与数据复盘。' },
        { label: '策展执行', text: '展览落地、场地装置、现场流程与观众服务。' },
        { label: '艺术教育', text: '开展“艺术与社会”“非物质文化遗产保护”等跨领域艺术活动，并策划校园艺术节及文化主题展览。' },
        { label: '展览支持', text: '协助展览前期研究、场地布置和现场观众咨询。' },
        { label: '志愿服务', text: '参与安老院服务，协助环境整理与节日文化活动。' }
      ],
      images: [
        { src: 'assets/planets/exhibition-opening.jpg', caption: 'START 星美术馆展览视觉记录' },
        { src: 'assets/planets/exhibition-space.jpg', caption: 'START 星美术馆展览空间' }
      ],
      tags: ['苏州流沙', 'START 星美术馆', '艺术教育', '展览执行']
    },
    {
      icon: '📱',
      title: '新媒体账号实战',
      subtitle: '从 0 到 1 的内容增长实践',
      summary: '参与品牌新账号起号，两个月积累 50 万粉丝，整体视频播放率达 30%。',
      paragraphs: [
        '在苏州流沙新媒体影像制作期间，负责新账号短片企划、拍摄、剪辑与运营协作。作品集记录账号两个月从 0 增长至 500K+ 粉丝，整体视频播放率为 30%，并有多支视频单支播放量超过 100 万。',
        '作品集归纳的内容方法包括：根据平台特点差异化选题，提炼可复用的爆款结构，维持发布节奏，并依据播放与互动数据持续复盘。'
      ],
      bullets: [
        { label: '账号增长', text: '两个月由 0 增长至 500,000+ 粉丝。' },
        { label: '内容表现', text: '整体视频播放率 30%；多支视频单支播放量超过 1,000,000。' },
        { label: '工作内容', text: '短片企划、选题、拍摄、剪辑及日常运营协作。' },
        { label: '复盘方式', text: '结合平台差异、内容结构、发布节奏与数据反馈迭代选题。' }
      ],
      images: [
        { src: 'assets/planets/social-account.jpg', caption: '新媒体账号内容案例' },
        { src: 'assets/planets/social-insights.jpg', caption: '短视频后台数据与表现分析' },
        { src: 'assets/planets/social-video.jpg', caption: '在地生活短视频内容案例' }
      ],
      tags: ['0 → 500K+', '30% 播放率', '百万播放', '短视频运营']
    },
    {
      icon: '📚',
      title: '品牌与活动项目',
      subtitle: '香港 Support Dream 中小型活动全案',
      summary: '作品集将其列为香港本地机构活动项目，并注明由我负责核心策划与执行工作。',
      paragraphs: [
        '作品集将 Support Dream 项目标注为 2026 年 11 月香港本地中小型活动全案，注明“全权负责核心工作”。资料描述了完整工作链路；活动具体举办状态与落地结果未在提供材料中说明，因此此处仅按项目资料呈现工作范围。',
        '另有品牌主视觉与活动物料案例，包括《感恩节·港漂游园会》海报，以及《爷爷奶奶去看展》联合展览主视觉。作品集说明这些视觉项目由概念、插画风格把控、字体排版到多尺寸延展独立完成。'
      ],
      bullets: [
        { label: '前期策划', text: '活动立项、整体策划、流程梳理与内容框架搭建。' },
        { label: '视觉设计', text: '主视觉海报设计，统一画面风格与排版调性，并延展宣传物料。' },
        { label: '线上宣发', text: '撰写宣发文案并进行社交平台发布，贴合香港语境。' },
        { label: '落地统筹', text: '活动预热推广、落地跟进与细节统筹。' }
      ],
      images: [
        { src: 'assets/planets/event-thanksgiving.jpg', caption: '《感恩节·港漂游园会》活动主视觉' },
        { src: 'assets/planets/event-grandparents.jpg', caption: '《爷爷奶奶去看展》联合展览主视觉' }
      ],
      tags: ['Support Dream', '香港活动', '活动策划', '品牌视觉']
    },
    {
      icon: '📊',
      title: '策展与美术馆实践',
      subtitle: 'START 星美术馆 · 媒体部策展助理',
      summary: '参与展览执行、现场装置搭建及展讯内容与观众服务。',
      paragraphs: [
        '任职时间为 2025 年 1 月至 12 月，地点为上海。协助执行《艺术家谱系研究第 19 期：卡罗利娜·雅布隆斯卡：风往何处吹》（Karolina Jabłońska: Which Way the Wind is Blowing）。',
        '参与场地装置艺术搭建，以风、水、云等自然元素作为创作映射；作品集还记录 Safwan Dahoul 个展开幕支持，包括展讯内容、现场媒体与观众服务。'
      ],
      bullets: [
        { label: '展览执行', text: '协助展览实施与现场协调，连接策展内容和观众体验。' },
        { label: '空间装置', text: '参与场地搭建，以风、水、云等自然元素作为映射主题。' },
        { label: '媒体支持', text: '支持展讯介绍卡、社交媒体宣发内容及开幕现场服务。' }
      ],
      images: [
        { src: 'assets/planets/exhibition-opening.jpg', caption: 'START 星美术馆开幕展邀请视觉' },
        { src: 'assets/planets/exhibition-card.jpg', caption: '卡罗利娜·雅布隆斯卡展览介绍卡' },
        { src: 'assets/planets/exhibition-space.jpg', caption: '展览空间与现场陈列' }
      ],
      tags: ['START 星美术馆', '策展助理', '展览执行', '现场媒体']
    },
    {
      icon: '🏛️',
      title: '视觉设计与内容作品',
      subtitle: '海报、展览物料、信息图与图文排版',
      summary: '从视觉概念与信息梳理出发，把项目内容转化为清晰易读的视觉作品。',
      paragraphs: [
        '作品集展示了多类平面与内容设计：活动海报、线上邀请函、展览介绍卡、产品功能长图及自媒体图文版式。工作过程包含素材整理、信息层级梳理、版面编排与视觉风格统一。',
        '产品信息图案例包括智能洗袜机功能长图，以及仿生牙刷设计说明；作品集分别呈现功能拆解、参数信息、产品细节和原理图示。'
      ],
      bullets: [
        { label: '活动视觉', text: '《感恩节·港漂游园会》主视觉与多尺寸宣传延展。' },
        { label: '展览物料', text: 'START 星美术馆线上邀请函及卡罗利娜·雅布隆斯卡个展介绍卡。' },
        { label: '产品信息图', text: '智能洗袜机功能长图、仿生牙刷科普信息图。' },
        { label: '图文排版', text: '在地生活内容与社交平台封面、长图版式整理。' }
      ],
      images: [
        { src: 'assets/planets/product-washer.jpg', caption: '智能洗袜机功能信息图' },
        { src: 'assets/planets/product-toothbrush.jpg', caption: '仿生牙刷产品信息图' },
        { src: 'assets/planets/event-grandparents.jpg', caption: '联合展览主视觉延展案例' }
      ],
      tags: ['海报设计', '展览物料', '信息图', '图文排版']
    },
    {
      icon: '🛠️',
      title: '研究、实践与荣誉',
      subtitle: '田野观察、学术写作与阶段性成果',
      summary: '将实地调查、策展研究与荣誉经历纳入同一条持续学习的轨迹。',
      paragraphs: [
        '学位论文题为《文化权威与大众可及性之间：大英博物馆与韩美林艺术馆之比较研究》（Between Cultural Authority and Public Accessibility: British Museum & Han Meilin Art Museum）。另有个人策展项目，履历列示时间为 2021.09–2022.09。',
        '2022 年 9 月至 2024 年 9 月担任写生调查小组组长，带队前往山西晋城、湖南湘西与河南洛阳，调查传统手工艺市场并完成系列田野速写与写实创作。'
      ],
      bullets: [
        { label: '奖项', text: '全国青年杯高校艺术设计作品展一等奖（2023）；第六届全国青年杯艺术设计大赛三等奖（2022）。' },
        { label: '校级荣誉', text: '湖南城市学院优秀学生事务处同侪辅导员、三好学生（2024）；优秀学生干部（2023）。' },
        { label: '证书', text: '国家教师资格考试（2025）。' },
        { label: '研究与实践', text: '个人策展项目、博物馆比较研究、传统手工艺田野调查。' }
      ],
      images: [
        { src: 'assets/planets/research-exhibition.jpg', caption: '个人策展项目视觉与研究板块' },
        { src: 'assets/planets/research-map.jpg', caption: '展馆选址与动线分析图' },
        { src: 'assets/planets/research-poster.jpg', caption: '策展项目海报与主题视觉' }
      ],
      tags: ['学术写作', '田野调查', '独立策展', '艺术设计奖项']
    },
    {
      icon: '💌',
      title: '联系方式',
      subtitle: '欢迎交流、合作与项目邀约',
      summary: '常驻香港，欢迎围绕新媒体内容、品牌视觉、展览与活动策划联系我。',
      paragraphs: [
        '如果你正在筹备一场活动、寻找内容与视觉协作，或希望交流展览、新媒体与艺术教育，欢迎通过邮件或电话联系。'
      ],
      bullets: [
        { label: '邮箱', text: 'chenchenliu0315@gmail.com' },
        { label: '电话', text: '+852-5617 9405' },
        { label: '所在地', text: '香港 Hong Kong。' },
        { label: '沟通语言', text: '普通话（母语）、英语（流利）。' }
      ],
      images: [],
      tags: ['合作邀请', '项目交流', '香港'],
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
