export type Language = 'zh' | 'en'
export type LocalizedText = Record<Language, string>

/** 站点公开内容配置。 */
export const site = {
  name: { zh: '孟洋', en: 'Meng Yang' } satisfies LocalizedText,
  role: { zh: '香港理工大学 · 计算学博士研究生', en: 'PhD student in Computing, HK PolyU' } satisfies LocalizedText,
  github: 'https://github.com/acse-ym722',
  scholar: 'https://scholar.google.com/citations?user=HVADdVEAAAAJ&hl=zh-CN',
  orcid: 'https://orcid.org/0000-0002-4444-5445',
  heroTitle: {
    zh: '研究、写作，以及持续整理知识。',
    en: 'Research, writing, and a living archive of ideas.',
  } satisfies LocalizedText,
  heroDescription: {
    zh: '香港理工大学计算学博士研究生，与东方理工大学联合培养。研究把计算机视觉用于数字岩心成像，从全局低分辨率与局部高分辨率扫描中学习跨尺度映射，重建兼顾大视野与微细孔隙的三维岩心；也关注计算流体力学与大语言模型如何进入油气工程。',
    en: 'PhD student in Computing at The Hong Kong Polytechnic University, working with the Eastern Institute of Technology. I apply computer vision to digital rock imaging, learning cross-scale mappings from global low-resolution and local high-resolution scans to reconstruct 3D cores that keep both field of view and fine pore structure. I also work on bringing computational fluid dynamics and large language models into petroleum engineering.',
  } satisfies LocalizedText,
  availability: {
    zh: '数字岩心 · 图像超分辨率 · 多孔介质 · 大语言模型',
    en: 'Digital rock · Super-resolution · Porous media · Large language models',
  } satisfies LocalizedText,
  research: [
    {
      title: { zh: '研究方向一', en: 'Research area one' },
      description: {
        zh: '写下一个具体研究问题，以及你希望通过什么方法回答它。',
        en: 'Describe one specific research question and the methods you use to investigate it.',
      },
    },
    {
      title: { zh: '研究方向二', en: 'Research area two' },
      description: {
        zh: '可以介绍正在进行的项目、代表性工作，或长期关注的研究主题。',
        en: 'Introduce an ongoing project, representative work, or a long-term research theme.',
      },
    },
    {
      title: { zh: '研究方向三', en: 'Research area three' },
      description: {
        zh: '保持每项介绍简短；需要展开的内容可以写成一篇独立文章。',
        en: 'Keep each summary concise; expand deeper ideas into a separate article.',
      },
    },
  ],
  aboutParagraphs: [
    {
      zh: '我是孟洋，香港理工大学计算学博士研究生（2024 年起），与东方理工大学联合培养。此前在帝国理工学院取得应用计算科学与工程硕士学位，在中国石油大学（北京）完成本科学习。',
      en: 'I am Meng Yang, a PhD student in Computing at The Hong Kong Polytechnic University since 2024, in collaboration with the Eastern Institute of Technology. I completed an MSc in Applied Computational Science and Engineering at Imperial College London and my undergraduate degree at China University of Petroleum, Beijing.',
    },
    {
      zh: '我的主要研究是数字岩心成像中的超分辨率。micro-CT 的大视野与高分辨率难以兼得：视野越大，体素越粗，微细孔隙就越模糊。我的做法是让局部高分辨率扫描“教会”模型理解全局图像，学习低分辨率到高分辨率的跨尺度映射，再用于完整三维岩心，并进一步研究分辨率外推与下采样过程中的信息保留。相关工作以第一作者发表于 SPE Journal（2026）。',
      en: 'My main work is super-resolution for digital rock imaging. Micro-CT trades field of view against resolution: the larger the field, the coarser the voxel and the blurrier the fine pores. I let local high-resolution scans teach a model to read global images, learning a low-resolution to high-resolution cross-scale mapping, and apply it to complete 3D cores; I then study resolution extrapolation and what information survives downsampling. This work appears as a first-author paper in SPE Journal (2026).',
    },
    {
      zh: '除此之外，我也把计算流体力学、数值模拟与大语言模型放进油气问题的链条里：从测井解释的多智能体协同，到面向专业领域的推理评测。长期目标是把 AI 方法与传统能源行业真正接起来，而不停留在演示层面。如果你在做相近的方向，欢迎交流。',
      en: 'Beyond imaging, I connect computational fluid dynamics, numerical simulation and large language models to petroleum problems, from multi-agent collaboration for well-log interpretation to benchmarks for expert-domain reasoning. The longer-term goal is to make AI methods genuinely part of the energy industry rather than a demonstration. I am always glad to hear from people working on similar questions.',
    },
  ],
  details: [
    {
      label: { zh: '当前身份', en: 'Current role' },
      value: { zh: '计算学博士研究生', en: 'PhD student in Computing' },
    },
    {
      label: { zh: '所在机构', en: 'Affiliation' },
      value: {
        zh: '香港理工大学，与东方理工大学联合培养',
        en: 'The Hong Kong Polytechnic University, with the Eastern Institute of Technology',
      },
    },
    {
      label: { zh: '教育背景', en: 'Education' },
      value: {
        zh: '帝国理工学院 应用计算科学与工程 硕士（2023）· 中国石油大学（北京）学士（2022）',
        en: 'MSc Applied Computational Science and Engineering, Imperial College London (2023) · BSc, China University of Petroleum, Beijing (2022)',
      },
    },
    {
      label: { zh: '研究关键词', en: 'Keywords' },
      value: {
        zh: '数字岩心、图像超分辨率、多孔介质、计算流体力学、大语言模型',
        en: 'Digital rock, image super-resolution, porous media, computational fluid dynamics, large language models',
      },
    },
  ],
}

export const ui = {
  nav: {
    home: { zh: '首页', en: 'Home' },
    research: { zh: '科研', en: 'Research' },
    writing: { zh: '文章', en: 'Writing' },
    about: { zh: '关于', en: 'About' },
  },
  researchIntro: {
    zh: '用清晰的问题组织研究，而不是堆砌项目。',
    en: 'Organize research around clear questions, not a pile of projects.',
  },
  writingIntro: {
    zh: '科研经验、论文解读与长期值得保留的笔记。',
    en: 'Research notes, paper readings, and ideas worth keeping.',
  },
  latest: { zh: '文章索引', en: 'Writing index' },
  read: { zh: '阅读文章', en: 'Read article' },
  back: { zh: '返回文章列表', en: 'Back to writing' },
  missing: { zh: '没有找到这篇文章。', en: 'This article could not be found.' },
  fallback: {
    zh: '这篇文章暂未提供中文版本，当前显示英文原文。',
    en: 'This article is not yet available in English; the Chinese version is shown.',
  },
  language: { zh: '切换至英文', en: 'Switch to Chinese' },
  github: { zh: 'GitHub 主页', en: 'GitHub profile' },
  footer: {
    zh: '以 Markdown 写作，以静态页面长期维护。',
    en: 'Written in Markdown. Maintained as a static site.',
  },
}
