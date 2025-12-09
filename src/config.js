const config = {
  //网页元数据
  metaData: {
    title: "王俊豪 - 游戏服务端开发工程师",
    description:
      "武汉理工大学软件工程专业 | 游戏服务端开发 | AI智能体 | 全栈开发",
    keywords:
      "王俊豪,游戏开发,服务端开发,Java,Python,AI智能体,全栈开发,武汉理工大学",
    icon: "/favicon.ico", //网页图标，支持外链
  },

  avatar: "/img/avatar.jpg", // 头像
  welcometitle: "Hi, I'm 王俊豪", // 标题

  // 颜色配置
  color: {
    themecolor: "#00FF88", // 主题颜色，鲜艳的青绿色
    welcometitlecolor: "#39FF14", // 标题颜色，霓虹绿，更鲜艳
    turntablecolor1: "#00FF88", // 转盘渐变色一
    turntablecolor2: "#39FF14", // 转盘渐变色二
  },

  brightness: 85, // 背景亮度 --%
  blur: 5, // 毛玻璃模糊效果

  // 我的标签
  tags: [
    "游戏开发",
    "AI智能体",
    "全栈开发",
    "高并发架构",
    "算法竞赛",
    "技术探索",
    "代码工匠",
    "持续学习",
  ],

  // 默认背景壁纸
  background: {
    pc: {
      //pc端
      type: "pic", //"pic":静态壁纸;"video":动态壁纸
      datainfo: {
        title: "海洋女孩",
        preview: "/img/wallpaper/static/海洋女孩/image-pre.webp",
        url: "/img/wallpaper/static/海洋女孩/image.png", //当然，也可填写网络地址或壁纸api，如随机PC壁纸api："url":"https://t.mwm.moe/pc"
      },
    },
    mobile: {
      //移动端
      type: "pic",
      datainfo: {
        title: "0001",
        preview: "/img/wallpaper/static-mobile/0001/image-pre.webp",
        url: "/img/wallpaper/static-mobile/0001/image.png", //同理，随机移动端壁纸："url":"https://t.mwm.moe/mp"
      },
    },
  },

  //极坐标图数据
  polarChart: {
    skills: [
      "Java",
      "Python",
      "C++",
      "MySQL",
      "Redis",
      "Docker",
      "MongoDB",
      "LangChain",
      "Spring Boot",
      "游戏开发",
      "AI智能体",
    ],
    skillPoints: [90, 88, 75, 85, 80, 82, 78, 85, 88, 85, 87],
  },

  //社交按钮
  socialPlatformIcons: [
    {
      icon: "mdi-github",
      type: "link",
      link: "https://github.com/itcast-aaaHao",
    },
    {
      icon: "mdi-email",
      type: "info",
      info: "2382539892@qq.com",
      label: "邮箱",
    },
    { icon: "mdi-phone", type: "info", info: "13523875435", label: "电话" },
    { icon: "mdi-qqchat", type: "info", info: "2382539892", label: "QQ" },
  ],

  //个人信息
  personalInfo: {
    name: "王俊豪",
    school: "武汉理工大学",
    major: "软件工程",
    grade: "大三在读",
    age: "20岁",
    gpa: "GPA: 3.98/5.0",
  },

  //打字机
  typeWriterStrings: [
    "游戏服务端开发工程师 | 专注于高并发分布式架构设计与AI智能体开发",
    "武汉理工大学软件工程专业 | GPA 3.98/5.0 | 大三在读",
    "全球人工智能算法精英大赛省级一等奖 | 全国大学生数学竞赛全国二等奖",
    "用代码构建游戏世界，用AI创造智能交互，用技术驱动未来创新。",
  ],

  //音乐播放配置，采用MetingJS Api(https://github.com/metowolf/MetingJS)
  musicPlayer: {
    server: "netease", //服务提供商 --网易云音乐
    type: "playlist", //歌单类型
    id: "2028178887", //歌单id ---> music.163.com/#/playlist?id=2028178887
  },

  //壁纸数据 -----可以将壁纸文件上传到图床获取网络直链。若想调用api，请前往脚本自行修改逻辑
  wallpaper: {
    pic: [
      {
        title: "海洋女孩",
        preview: "/img/wallpaper/static/海洋女孩/image-pre.webp",
        url: "/img/wallpaper/static/海洋女孩/image.png",
      },
      {
        title: "书房夜晚",
        preview: "/img/wallpaper/static/书房夜晚/image-pre.webp",
        url: "/img/wallpaper/static/书房夜晚/image.png",
      },
      {
        title: "安逸舒适",
        preview: "/img/wallpaper/static/安逸舒适/image-pre.webp",
        url: "/img/wallpaper/static/安逸舒适/image.png",
      },
      {
        title: "jswcMaMj",
        preview: "https://s21.ax1x.com/2025/07/23/pVGli59.md.jpg",
        url: "https://s21.ax1x.com/2025/07/23/pVGli59.jpg",
      },
      {
        title: "pgtTqoqq",
        preview: "https://s21.ax1x.com/2025/07/23/pVGlmDO.md.jpg",
        url: "https://s21.ax1x.com/2025/07/23/pVGlmDO.jpg",
      },
      {
        title: "cvKMKhue",
        preview: "https://s21.ax1x.com/2025/07/23/pVGlNqS.md.jpg",
        url: "https://s21.ax1x.com/2025/07/23/pVGlNqS.jpg",
      },
      {
        title: "XpxvQVoP",
        preview: "https://s21.ax1x.com/2025/07/23/pVGlfIJ.md.jpg",
        url: "https://s21.ax1x.com/2025/07/23/pVGlfIJ.jpg",
      },
      {
        title: "fVEEjEOA",
        preview: "https://s21.ax1x.com/2025/07/23/pVGlEgx.md.webp",
        url: "https://s21.ax1x.com/2025/07/23/pVGlEgx.webp",
      },
      {
        title: "jgnIKMpd",
        preview: "https://s21.ax1x.com/2025/07/23/pVGldaQ.md.jpg",
        url: "https://s21.ax1x.com/2025/07/23/pVGldaQ.jpg",
      },
      {
        title: "mgqyySeh",
        preview: "https://s21.ax1x.com/2025/07/23/pVGl82t.md.jpg",
        url: "https://s21.ax1x.com/2025/07/23/pVGl82t.jpg",
      },
      {
        title: "dSXZfZp",
        preview: "https://s21.ax1x.com/2025/07/23/pVGlaVg.md.jpg",
        url: "https://s21.ax1x.com/2025/07/23/pVGlaVg.jpg",
      },
    ],
    picMobile: [
      {
        title: "0001",
        preview: "/img/wallpaper/static-mobile/0001/image-pre.webp",
        url: "/img/wallpaper/static-mobile/0001/image.png",
      },
      {
        title: "0002",
        preview: "/img/wallpaper/static-mobile/0002/image-pre.webp",
        url: "/img/wallpaper/static-mobile/0002/image.png",
      },
      {
        title: "0003",
        preview: "/img/wallpaper/static-mobile/0003/image-pre.webp",
        url: "/img/wallpaper/static-mobile/0003/image.png",
      },
      {
        title: "0004",
        preview: "/img/wallpaper/static-mobile/0004/image-pre.webp",
        url: "/img/wallpaper/static-mobile/0004/image.png",
      },
      {
        title: "DfNHPPcc",
        preview: "https://s21.ax1x.com/2025/07/23/pVG1uQ0.md.jpg",
        url: "https://s21.ax1x.com/2025/07/23/pVG1uQ0.jpg",
      },
      {
        title: "cZZwzhis",
        preview: "https://s21.ax1x.com/2025/07/23/pVG1Vij.md.jpg",
        url: "https://s21.ax1x.com/2025/07/23/pVG1Vij.jpg",
      },
      {
        title: "aANKZHPX",
        preview: "https://s21.ax1x.com/2025/07/23/pVGlIR1.md.jpg",
        url: "https://s21.ax1x.com/2025/07/23/pVGlIR1.jpg",
      },
    ],
    video: [
      {
        title: "尼尔：机械纪元 团队",
        preview:
          "/img/wallpaper/dynamic/尼尔：机械纪元 团队/Nier-Automata-Team-pre.webm",
        url: "/img/wallpaper/dynamic/尼尔：机械纪元 团队/Nier-Automata-Team.webm",
      },
      {
        title: "向往航天的女孩",
        preview: "/img/wallpaper/dynamic/向往航天的女孩/Toy-Aeroplane-pre.webm",
        url: "/img/wallpaper/dynamic/向往航天的女孩/Toy-Aeroplane.webm",
      },
      {
        title: "世界很温柔《龙族》上杉绘梨衣",
        preview:
          "https://www.leleo.top/img/wallpaper/dynamic/%E4%B8%96%E7%95%8C%E5%BE%88%E6%B8%A9%E6%9F%94%E3%80%8A%E9%BE%99%E6%97%8F%E3%80%8B%E4%B8%8A%E6%9D%89%E7%BB%98%E6%A2%A8%E8%A1%A3/A2EF5E85-pre.webm",
        url: "https://www.leleo.top/img/wallpaper/dynamic/%E4%B8%96%E7%95%8C%E5%BE%88%E6%B8%A9%E6%9F%94%E3%80%8A%E9%BE%99%E6%97%8F%E3%80%8B%E4%B8%8A%E6%9D%89%E7%BB%98%E6%A2%A8%E8%A1%A3/A2EF5E85.webm",
      },
    ],
    videoMobile: [
      {
        title: "幻觉镇-gaako_illust",
        preview:
          "/img/wallpaper/dynamic-mobile/幻觉镇-gaako_illust/Hallucination_town-pre.mp4",
        url: "/img/wallpaper/dynamic-mobile/幻觉镇-gaako_illust/Hallucination_town.mp4",
      },
      {
        title: "chuva",
        preview: "/img/wallpaper/dynamic-mobile/chuva/chuva-pre.mp4",
        url: "/img/wallpaper/dynamic-mobile/chuva/chuva.mp4",
      },
      {
        title: "Doodle-小猫女仆降临",
        preview:
          "/img/wallpaper/dynamic-mobile/Doodle-小猫女仆降临/d12-pre.mp4",
        url: "/img/wallpaper/dynamic-mobile/Doodle-小猫女仆降临/d12.mp4",
      },
    ],
  },

  //项目卡片 其中 字段"show"控制初始卡片的text是否展开
  projectcards: [
    {
      go: "🤖 查看",
      img: "/img/sunshine.jpg",
      title: "Campus-Agent",
      subtitle: "基于LLM的多智能体交互系统",
      text: "主导多Agent后端架构设计，基于Python/LangChain构建智能NPC行为树。攻克长文本上下文记忆丢失问题，引入向量数据库优化RAG，使NPC对话准确率提升35%。重构WebSocket通信模块，单节点并发连接数从50提升至200+，平均响应延迟降低至80ms以内。",
      url: "https://github.com/itcast-aaaHao",
      show: false,
    },
    {
      go: "⚡ 查看",
      img: "/img/sunshine.jpg",
      title: "Core-Safe",
      subtitle: "高并发分布式后端架构",
      text: "负责后端核心服务搭建，使用Java Spring Boot结合MongoDB设计高可用数据存储方案。引入Redis二级缓存机制处理热点数据，使QPS提升200%。实施Docker容器化部署，优化镜像体积40%，配合Nginx实现负载均衡。设计RESTful API接口规范，产出20+高质量接口文档。",
      url: "https://github.com/itcast-aaaHao",
      show: false,
    },
    {
      go: "🎮 查看",
      img: "/img/sunshine.jpg",
      title: "斗地主小游戏Demo",
      subtitle: "Python/Pygame多人竞技游戏",
      text: "开发基于Python/Pygame + Socket的多人竞技游戏原型。引入对象池机制管理牌面动画与特效对象，减少运行时内存抖动，GC触发频率降低60%，帧率稳定在60 FPS。实现完整游戏逻辑框架：洗牌、发牌、叫分、出牌规则验证、胜负判定，采用状态机(FSM)设计，代码复用率提升40%。",
      url: "https://github.com/itcast-aaaHao",
      show: false,
    },
  ],

  statement: [
    "武汉理工大学软件工程专业 | 2023-2027",
    "Copyright © 2025 王俊豪",
  ],
};

export default config;
