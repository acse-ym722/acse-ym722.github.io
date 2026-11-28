import type { Language, LocalizedText } from './site'

export type ResearchLink = {
  label: LocalizedText
  description: LocalizedText
  href: string
  external?: boolean
}

export type ResearchStage = {
  date: LocalizedText
  title: LocalizedText
  summary: LocalizedText
}

export type ResearchLine = {
  slug: string
  index: string
  title: LocalizedText
  shortTitle: LocalizedText
  status: LocalizedText
  summary: LocalizedText
  question: LocalizedText
  keywords: LocalizedText[]
  stages: ResearchStage[]
  resources: ResearchLink[]
  nextQuestions: LocalizedText[]
  interactive?: ResearchLink
}

/**
 * 研究主线是长期容器：新论文、代码、阶段结果和后续问题都追加到这里。
 * 独立交互页面通过 interactive 接入，不与主页代码混写。
 */
export const researchLines: ResearchLine[] = [
  {
    slug: 'llm-agents',
    index: 'R–01',
    title: {
      zh: '面向工业工作流的状态感知大模型智能体',
      en: 'State-aware LLM agents for industrial workflows',
    },
    shortTitle: {
      zh: '大模型智能体的记忆与状态追踪',
      en: 'Memory and state tracking for LLM agents',
    },
    status: { zh: '博士课题 · 进行中', en: 'Doctoral research · Ongoing' },
    summary: {
      zh: '研究大模型智能体如何在长程工业工作流中记住并核对不断变化的任务状态——当前参数、配置版本、运行结果与证据来源；同时探索配置驱动的软件控制、多智能体协作与油气领域评测。',
      en: 'How LLM agents can remember and verify evolving task states across long-horizon industrial workflows — current parameters, configuration versions, run results, and evidence — alongside configuration-driven software control, multi-agent collaboration, and petroleum-domain evaluation.',
    },
    question: {
      zh: '当智能体反复调用软件、修改配置、读取日志时，它如何判断哪个数值是当前的、哪次运行产生了哪个结果、哪条证据仍然有效？语义检索能提供相关片段，却不一定能提供正确状态。',
      en: 'When an agent repeatedly runs software, revises configuration files, and reads logs, how does it know which value is current, which run produced which result, and which evidence is still valid? Semantic retrieval supplies relevant snippets, but not necessarily the correct state.',
    },
    keywords: [
      { zh: '大语言模型智能体', en: 'LLM agents' },
      { zh: '记忆机制', en: 'Memory mechanisms' },
      { zh: '状态追踪', en: 'State tracking' },
      { zh: '工业软件控制', en: 'Industrial software control' },
      { zh: '油气工程', en: 'Petroleum engineering' },
    ],
    stages: [
      {
        date: { zh: '阶段 01 · 已完成', en: 'Stage 01 · Completed' },
        title: { zh: '单智能体软件控制', en: 'Single-agent software control' },
        summary: {
          zh: '让大模型通过配置文件控制工业软件：读取数据与日志，改写配置，软件执行后把指标写回，形成迭代优化闭环。',
          en: 'An LLM controls industrial software through configuration files: it reads data and logs, revises the configuration, and the software writes metrics back, closing an iterative optimisation loop.',
        },
      },
      {
        date: { zh: '阶段 02 · 已完成', en: 'Stage 02 · Completed' },
        title: { zh: '多智能体工作流自动化', en: 'Multi-agent workflow automation' },
        summary: {
          zh: '把井筒解释拆成总工程师智能体、领域专家智能体与专业工具，数值由公式和模型产生，人保留审核与干预。',
          en: 'Well-log interpretation is decomposed into a chief-engineer agent, domain-expert agents, and professional tools; all numbers come from formulas and models, with humans retaining review and intervention.',
        },
      },
      {
        date: { zh: '阶段 03 · 进行中', en: 'Stage 03 · Ongoing' },
        title: { zh: 'PetroBench 与领域模型 GAIA', en: 'PetroBench and the GAIA domain model' },
        summary: {
          zh: '构建覆盖 19 个子领域、38,581 道题的石油工程评测集，并以继续预训练和指令微调训练领域模型。',
          en: 'A petroleum benchmark covering 19 subfields and 38,581 questions, paired with continued pre-training and instruction tuning for a domain model.',
        },
      },
      {
        date: { zh: '阶段 04 · 主线', en: 'Stage 04 · Core line' },
        title: { zh: 'StateMemory：查询时的状态层', en: 'StateMemory: a query-time state layer' },
        summary: {
          zh: '在语义检索之上规划变量、抽取取值、构建时间轨迹与状态候选，再由证据决定是否使用状态或回退到检索。',
          en: 'On top of semantic retrieval, plan variables, extract values, build temporal traces and state candidates, then let evidence decide whether to use state or fall back to retrieval.',
        },
      },
    ],
    resources: [
      {
        label: { zh: '多智能体井筒解释论文', en: 'Multi-agent well-log interpretation paper' },
        description: {
          zh: 'Petroleum Exploration and Development（2026）· 共同一作 · DOI 10.1016/S1876-3804(26)60734-3',
          en: 'Petroleum Exploration and Development (2026) · co-first author · DOI 10.1016/S1876-3804(26)60734-3',
        },
        href: 'https://doi.org/10.1016/S1876-3804(26)60734-3',
        external: true,
      },
      {
        label: { zh: '论文与引用记录', en: 'Publications and citations' },
        description: { zh: 'Google Scholar 公开档案', en: 'Public Google Scholar profile' },
        href: 'https://scholar.google.com/citations?user=HVADdVEAAAAJ&hl=zh-CN',
        external: true,
      },
    ],
    nextQuestions: [
      {
        zh: '多个智能体协作时，如何共享同一份已核验的任务状态，而不是各自维护一份日志？',
        en: 'When several agents collaborate, how can they share one verified task state instead of keeping separate logs?',
      },
      {
        zh: '状态层能否进入真实的配置优化循环，在失败试验、指标波动与预算约束下保持正确？',
        en: 'Can the state layer operate inside a real configuration-optimisation loop, staying correct through failed trials, noisy metrics, and budget limits?',
      },
      {
        zh: '如何系统校验变量抽取、数值聚合与冲突消解，减少“抽错变量”这类新的失败？',
        en: 'How can variable extraction, numerical aggregation, and conflict resolution be verified to reduce the new failure mode of extracting the wrong variable?',
      },
    ],
    interactive: {
      label: { zh: '进入交互式研究案例', en: 'Open the interactive research case' },
      description: {
        zh: '亲手比较语义检索与状态记忆的差别，逐步走完五步方法，并查看三个基座模型上的评测结果。',
        en: 'Compare semantic retrieval with state-aware memory, walk through the five-step method, and inspect results across three base models.',
      },
      href: '/research/llm-agents/interactive',
    },
  },
  {
    slug: 'super-resolution',
    index: 'R–02',
    title: {
      zh: '超越仪器极限的碳酸盐岩图像超分辨率重建',
      en: 'Super-resolution carbonate rock imaging beyond instrument limitations',
    },
    shortTitle: {
      zh: '数字岩心图像超分辨率',
      en: 'Super-resolution for digital rock images',
    },
    status: { zh: '论文已发表 · 持续拓展', en: 'Published · Ongoing directions' },
    summary: {
      zh: '从全局低分辨率与局部高分辨率扫描出发，学习跨尺度结构映射，重建兼顾大视野与微细孔隙的三维数字岩心，并进一步研究 ultraHR 外推与下采样过程中的信息保留。',
      en: 'Learning cross-scale structural mappings from global low-resolution and local high-resolution scans to reconstruct large-field, detail-preserving 3D digital rocks, with further studies of ultraHR extrapolation and information retention during downsampling.',
    },
    question: {
      zh: 'micro-CT 的大视野与高分辨率往往难以兼得。能否让局部清晰扫描“教会”模型理解全局图像，并判断模型补出的细节是否仍然具有可靠的岩石物理意义？',
      en: 'Micro-CT often trades field of view against resolution. Can local, detailed scans teach a model to interpret global images, and can we determine whether the synthesized details remain physically meaningful?',
    },
    keywords: [
      { zh: '数字岩心', en: 'Digital rock' },
      { zh: '图像超分辨率', en: 'Image super-resolution' },
      { zh: 'SwinIRGAN', en: 'SwinIRGAN' },
      { zh: '多尺度孔隙结构', en: 'Multiscale pore structures' },
    ],
    stages: [
      {
        date: { zh: '研究路径 01', en: 'Path 01' },
        title: { zh: '跨尺度配对与全局重建', en: 'Cross-scale pairing and global reconstruction' },
        summary: {
          zh: '将局部 HR 与全局 LR 图像构建为空间对应的训练样本，学习 LR → HR 映射，再用于完整三维岩心。',
          en: 'Spatially paired local HR and global LR images provide training samples for learning an LR → HR mapping that is then applied to the complete 3D core.',
        },
      },
      {
        date: { zh: '研究路径 02', en: 'Path 02' },
        title: { zh: '从 HR 到 ultraHR 的分辨率外推', en: 'Resolution extrapolation from HR to ultraHR' },
        summary: {
          zh: '利用多档真实扫描检验两种外推策略，并以独立 ultraHR 观测和物理参数评价预测结果。',
          en: 'Two extrapolation strategies are examined with multi-resolution scans, using independent ultraHR observations and physical properties for evaluation.',
        },
      },
      {
        date: { zh: '研究路径 03', en: 'Path 03' },
        title: { zh: '超分—下采样过程中的信息保留', en: 'Information retention through SR and downsampling' },
        summary: {
          zh: '将 ultraHR 预测结果下采样回原尺寸，追踪高频孔隙结构与表面信息如何影响最终图像及物理参数。',
          en: 'UltraHR predictions are downsampled to their original dimensions to trace how fine pore and surface information affects the resulting images and physical properties.',
        },
      },
    ],
    resources: [
      {
        label: { zh: '论文 · SPE Journal（2026）', en: 'Paper · SPE Journal (2026)' },
        description: { zh: 'DOI 10.2118/234678-PA', en: 'DOI 10.2118/234678-PA' },
        href: 'https://doi.org/10.2118/234678-PA',
        external: true,
      },
      {
        label: { zh: '三维超分交互科普', en: 'Interactive 3D super-resolution guide' },
        description: { zh: '从切片到体数据：三维训练、分块推理、显存与感受野实验', en: 'From slices to volumes: 3D training, tiled inference, memory, and receptive-field experiments' },
        href: '/research/super-resolution/3d',
      },
      {
        label: { zh: 'PoreBoostGAN 代码与模型', en: 'PoreBoostGAN code and models' },
        description: { zh: '二维／三维超分代码、配置与推理流程', en: '2D/3D SR code, configurations, and inference workflows' },
        href: 'https://github.com/acse-ym722/PoreBoostGAN',
        external: true,
      },
      {
        label: { zh: '三维超分仓库', en: '3D super-resolution repository' },
        description: { zh: 'PoreBoostGAN_3DSR', en: 'PoreBoostGAN_3DSR' },
        href: 'https://github.com/acse-ym722/PoreBoostGAN_3DSR',
        external: true,
      },
      {
        label: { zh: '多分辨率碳酸盐岩数据', en: 'Multiresolution carbonate rock data' },
        description: { zh: 'Mendeley Data · 原始三维 TIFF', en: 'Mendeley Data · Original 3D TIFF data' },
        href: 'https://data.mendeley.com/datasets/6kvtfb5kts/1',
        external: true,
      },
    ],
    nextQuestions: [
      {
        zh: '跨岩性、跨仪器与跨成像条件下，模型的泛化能力应如何系统评价？',
        en: 'How should generalization be evaluated across lithologies, instruments, and imaging conditions?',
      },
      {
        zh: '如何量化预测细结构的不确定性，并区分真实结构恢复与模型先验？',
        en: 'How can uncertainty in predicted fine structures be quantified, separating structural recovery from model priors?',
      },
      {
        zh: '二维与三维超分流程如何进一步衔接，并服务于孔尺度分析与流动模拟？',
        en: 'How can 2D and 3D SR workflows be better connected for pore-scale analysis and flow simulation?',
      },
    ],
    interactive: {
      label: { zh: '进入交互式研究案例', en: 'Open the interactive research case' },
      description: {
        zh: '通过图像对比、步骤演示与论文原图，完整理解研究原理和三组核心实验。',
        en: 'Explore the method and three core experiments through image comparisons, guided steps, and original paper figures.',
      },
      href: '/research/super-resolution/interactive',
    },
  },
]

export function getResearchLine(slug?: string) {
  return researchLines.find(line => line.slug === slug)
}

export function text(value: LocalizedText, language: Language) {
  return value[language]
}
