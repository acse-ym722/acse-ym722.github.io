import { useEffect, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, ChevronLeft, ChevronRight, ExternalLink, Minus, X } from 'lucide-react'
import './case.css'

type Lang = 'zh' | 'en'
type LText = { zh: string; en: string }

const pick = (value: LText, lang: Lang) => value[lang]

const copy = {
  back: { zh: '返回研究主线', en: 'Back to the research line' },
  kicker: { zh: '交互式研究讲解 · 大模型智能体与记忆', en: 'Interactive research note · LLM agents and memory' },
  title: { zh: '让智能体记住并核对不断变化的工程状态', en: 'Helping agents remember and verify evolving task states' },
  byline: { zh: '孟洋 · 香港理工大学计算学系 · 与东方理工大学联合培养', en: 'Meng Yang · Department of Computing, The Hong Kong Polytechnic University, with the Eastern Institute of Technology' },
  supervisors: { zh: '导师：樊文奇、李清 · 合作导师：陈掌星', en: 'Supervisors: Wenqi Fan, Qing Li · Co-supervisor: Zhangxing Chen' },
  meta: { zh: '博士开题报告 · 2026 年 7 月', en: 'PhD confirmation report · July 2026' },
  nav: [
    { id: 'overview', zh: '速览', en: 'Overview' },
    { id: 'problem', zh: '问题', en: 'Problem' },
    { id: 'method', zh: '机制', en: 'Method' },
    { id: 'results', zh: '结果', en: 'Results' },
    { id: 'programme', zh: '课题', en: 'Programme' },
    { id: 'papers', zh: '论文', en: 'Papers' },
  ],
  langLabel: { zh: '切换语言', en: 'Switch language' },
  overviewIntro: {
    zh: '检索增强生成（RAG）擅长找到“与问题相关”的记忆片段。工业工作流要回答的是另一个问题：在这些片段里，哪一个值现在仍然有效？StateMemory 在语义检索之上加一层变量级状态，把记忆从“可检索的文本”变成“可核对的状态”。',
    en: 'Retrieval-augmented generation is good at finding memory snippets that are relevant to a question. Industrial workflows ask a different question: among those snippets, which value is still valid now? StateMemory adds a variable-level state layer on top of semantic retrieval, turning memory from retrievable text into verifiable state.',
  },
  cards: [
    {
      tag: { zh: '矛盾', en: 'Tension' },
      title: { zh: '相关，不等于当前', en: 'Relevant is not current' },
      text: {
        zh: '同一个参数会在日志、配置和汇报里反复出现。旧值往往同样相关，甚至出现得更多：检索越充分，越容易把过期值一并交给模型。',
        en: 'The same parameter appears repeatedly in logs, configuration files and reports. Old values are often just as relevant, and sometimes more frequent: the better the retrieval, the easier it is to hand a stale value to the model.',
      },
    },
    {
      tag: { zh: '方法', en: 'Method' },
      title: { zh: '查询时的状态层', en: 'A query-time state layer' },
      text: {
        zh: '先规划问题需要哪些变量，再从证据中抽取取值、构建时间轨迹，最后形成带证据的状态候选。简单问题仍走原来的检索。',
        en: 'Plan which variables the query needs, extract their values from evidence, build a temporal trace, and resolve a state candidate with supporting evidence. Simple questions still go through retrieval.',
      },
    },
    {
      tag: { zh: '证据', en: 'Evidence' },
      title: { zh: 'LongMemEval', en: 'LongMemEval' },
      text: {
        zh: '在三个基座模型上，S 划分的平均分提升 7.3 个百分点；时间推理与知识更新类问题的收益最大。',
        en: 'Across three base models, the S-split average improves by 7.3 points; temporal reasoning and knowledge-update questions gain the most.',
      },
    },
  ],
  heroLabel: { zh: '一条参数记忆的时间线', en: 'A parameter’s memory trace' },
  heroTitle: { zh: '记忆里有三个学习率，只有一个算数。', en: 'Three learning rates in memory. Only one counts.' },
  heroText: {
    zh: '语义检索会同时看到三处提到学习率的片段。状态层要回答的是：哪一处被覆盖、哪一处被接受，以及支撑它的证据是什么。',
    en: 'Semantic retrieval sees all three mentions of the learning rate. The state layer answers which were overwritten, which was accepted, and what evidence supports it.',
  },
  status: { rejected: { zh: '已废弃', en: 'Rejected' }, superseded: { zh: '已覆盖', en: 'Superseded' }, accepted: { zh: '当前', en: 'Current' } },
  metricNote: { zh: 'S 分提升 · 相对 mem0 语义记忆', en: 'S-split gain · over mem0 semantic memory' },
  metricSource: { zh: '数据：开题报告 Table 6.1、6.2', en: 'Data: report Tables 6.1 and 6.2' },
  metricAvg: { zh: '三模型平均', en: 'Three-model average' },
  problemTitle: { zh: '记忆里出现三个学习率，哪一个算数？', en: 'Three learning rates in memory. Which one counts?' },
  problemIntro: {
    zh: '下面是一段被压缩过的调参记录。选择一个查询，比较两种读法：语义检索把最相关的片段直接交给模型；StateMemory 先把片段整理成变量状态，再决定如何回答。',
    en: 'Below is a compressed record of one tuning session. Pick a query and compare two readings: semantic retrieval hands the most relevant snippets straight to the model; StateMemory first turns them into variable states, then decides how to answer.',
  },
  streamLabel: { zh: '记忆流 · 一次调参会话', en: 'Memory stream · one tuning session' },
  streamNote: {
    zh: '蓝色标记为检索命中的片段。它们按时间排列，但命中并不代表仍然有效。',
    en: 'Blue entries are the retrieved snippets. They are ordered by time, and being retrieved does not make them valid.',
  },
  queryLabel: { zh: '选择一个查询', en: 'Choose a query' },
  semanticTitle: { zh: '语义检索', en: 'Semantic retrieval' },
  semanticSub: { zh: '把 Top-3 片段直接交给阅读器', en: 'Top-3 snippets go straight to the reader' },
  stateTitle: { zh: 'StateMemory', en: 'StateMemory' },
  stateSub: { zh: '先构建变量状态，再回答', en: 'Build variable state first, then answer' },
  answer: { zh: '回答', en: 'Answer' },
  wrong: { zh: '与当前状态不符', en: 'Contradicts the current state' },
  right: { zh: '与记录一致', en: 'Consistent with the record' },
  gateState: { zh: '门控：使用状态候选', en: 'Gate: use the state candidate' },
  gateRaw: { zh: '门控：回退到语义检索', en: 'Gate: fall back to retrieval' },
  valueLabel: { zh: '值', en: 'Value' },
  timeLabel: { zh: '时间', en: 'Time' },
  statusLabel: { zh: '状态', en: 'Status' },
  supportLabel: { zh: '支持证据', en: 'Support' },
  fallbackNote: {
    zh: '这道题只问一次失败的原因，语义检索已经足够。状态层没有介入，门控选择回退。',
    en: 'This question only asks why one run failed, which retrieval already answers. The state layer stays out, and the gate falls back.',
  },
  demoNote: {
    zh: '演示数据为说明机制而构造，取值与任务类型参考了开题报告中的工业软件控制场景。',
    en: 'The demo is constructed to explain the mechanism; values and task types follow the industrial software-control setting in the report.',
  },
  methodTitle: { zh: '五步，把证据变成状态', en: 'Five steps from evidence to state' },
  methodIntro: {
    zh: 'StateMemory 不替换语义检索，而是在它之上工作。检索照常提供候选证据；新增的部分负责回答“这些证据能否组成一个可核对的状态”。',
    en: 'StateMemory works on top of semantic retrieval rather than replacing it. Retrieval still supplies candidate evidence; the new layer asks whether that evidence can form a verifiable state.',
  },
  steps: [
    {
      title: { zh: '规划变量', en: 'Plan the variables' },
      text: {
        zh: '从查询中识别需要跟踪的变量和操作：最新值、最优值、两次运行的差异，还是一次失败的原因。问题从“找相关文本”变成“需要哪些状态”。',
        en: 'Identify which variables and operations the query needs: the latest value, the best metric, the difference between two runs, or the cause of a failure. The question shifts from “find relevant text” to “which state is needed”.',
      },
    },
    {
      title: { zh: '抽取取值', en: 'Extract values' },
      text: {
        zh: '在检索到的片段里逐个变量抽取候选值，同时记录时间、来源和支持状态：明确、不完整，或彼此冲突。',
        en: 'For each variable, extract candidate values from the retrieved snippets along with time, source, and support status: clear, incomplete, or conflicting.',
      },
    },
    {
      title: { zh: '构建轨迹', en: 'Build the trace' },
      text: {
        zh: '同一变量的所有记录按时间排成一条轨迹，显式呈现覆盖、拒绝与接受的关系，而不是把片段平铺在一起。',
        en: 'All records of the same variable are ordered into a trace that makes overwrites, rejections and acceptances explicit, instead of leaving snippets side by side.',
      },
    },
    {
      title: { zh: '生成候选', en: 'Resolve a candidate' },
      text: {
        zh: '把轨迹解析成当前查询需要的结构化状态：变量、值、时间、证据，以及可以继续执行的操作。',
        en: 'Resolve the trace into the structured state the query needs: variables, values, time, evidence, and the operations that can follow.',
      },
    },
    {
      title: { zh: '证据门控', en: 'Gate by evidence' },
      text: {
        zh: '状态可靠时，与原始证据一起交给阅读器；证据不足或冲突时回退到语义检索；两者都不足时选择不回答。',
        en: 'When the state is reliable, pass it to the reader with the original evidence. When evidence is insufficient or conflicting, fall back to retrieval. When neither suffices, abstain.',
      },
    },
  ],
  recordTitle: { zh: '状态记录', en: 'State record' },
  recordRows: [
    { key: { zh: '查询', en: 'Query' }, value: { zh: '当前的学习率是多少？', en: 'What is the current learning rate?' } },
    { key: { zh: '变量', en: 'Variables' }, value: { zh: 'learning_rate', en: 'learning_rate' } },
    { key: { zh: '候选值', en: 'Candidates' }, value: { zh: '3e-4 · 1e-4 · 5e-5', en: '3e-4 · 1e-4 · 5e-5' } },
    { key: { zh: '轨迹', en: 'Trace' }, value: { zh: '09:12 废弃 → 10:05 覆盖 → 11:20 接受', en: '09:12 rejected → 10:05 superseded → 11:20 accepted' } },
    { key: { zh: '状态候选', en: 'Candidate' }, value: { zh: 'learning_rate = 5e-5 · 证据 m5、m6', en: 'learning_rate = 5e-5 · evidence m5, m6' } },
    { key: { zh: '门控', en: 'Gate' }, value: { zh: 'state → 阅读器（q, R, C）', en: 'state → reader(q, R, C)' } },
  ],
  flow: { zh: ['查询', '语义检索', '状态层', '阅读器'], en: ['Query', 'Retrieval', 'State layer', 'Reader'] },
  resultsTitle: { zh: '收益集中在“时间”和“更新”上', en: 'Gains concentrate on time and updates' },
  resultsIntro: {
    zh: '评测采用 LongMemEval 的 S 划分，比较完整上下文、mem0 语义记忆与 StateMemory。两种记忆方法使用相同的检索 top-k，差别只在于是否构建状态。切换基座模型查看四类问题上的得分。',
    en: 'Evaluation uses the S split of LongMemEval, comparing full context, mem0 semantic memory and StateMemory. Both memory methods share the same retrieval top-k; the difference is whether state is constructed. Switch the base model to see scores on four question types.',
  },
  modelLabel: { zh: '基座模型', en: 'Base model' },
  types: [
    { key: 'IE', zh: '信息抽取', en: 'Extraction' },
    { key: 'MR', zh: '多会话推理', en: 'Multi-session' },
    { key: 'KU', zh: '知识更新', en: 'Knowledge update' },
    { key: 'TR', zh: '时间推理', en: 'Temporal' },
    { key: 'avg', zh: '平均', en: 'Average' },
  ],
  legend: { mem0: { zh: 'mem0 语义记忆', en: 'mem0 semantic memory' }, state: { zh: 'StateMemory', en: 'StateMemory' } },
  finding: { zh: '关键发现', en: 'Finding' },
  findingText: {
    zh: '状态层最有用的时候，答案取决于“什么时候改过”“哪条已过期”“几次记录如何合并”。只问一个孤立事实时，语义检索通常已经足够。',
    en: 'The state layer matters most when the answer depends on when something changed, which record is stale, or how several records combine. For an isolated fact, retrieval is usually enough.',
  },
  ablationTitle: { zh: '消融：增益来自状态，不来自更多上下文', en: 'Ablation: the gain comes from state, not more context' },
  ablationIntro: {
    zh: '三个基座模型平均，S 划分得分（横轴 45–70）。只把查询拆成变量没有收益；把证据落成带时间的状态，才出现主要增益。',
    en: 'Averaged over three base models on the S split (axis 45–70). Splitting the query into variables alone does not help; turning evidence into temporally grounded state produces the gain.',
  },
  ablationBars: [
    { label: { zh: 'mem0 语义记忆', en: 'mem0 semantic memory' }, value: 57.1, delta: 0, full: false },
    { label: { zh: '仅查询规划', en: 'Query planning only' }, value: 56.8, delta: -0.8, full: false },
    { label: { zh: '证据抽取与状态轨迹', en: 'Value extraction and trace' }, value: 64.4, delta: 6.8, full: false },
    { label: { zh: '去掉结构化候选', en: 'Without structured candidate' }, value: 55.3, delta: -1.7, full: false },
    { label: { zh: '去掉时间元数据', en: 'Without temporal metadata' }, value: 52.5, delta: -5.8, full: false },
    { label: { zh: '完整 StateMemory', en: 'Full StateMemory' }, value: 64.6, delta: 7.6, full: true },
  ],
  ablationNote: {
    zh: '数值为 S 划分平均分，括注为相对 mem0 的变化。去掉时间元数据后，性能低于语义检索基线，说明“何时记录”本身就是状态的一部分。',
    en: 'Scores are S-split averages; changes are relative to mem0. Removing temporal metadata drops performance below the semantic baseline, showing that when a record was written is itself part of the state.',
  },
  cautionTitle: { zh: '它也会错', en: 'It also fails' },
  cautionText: {
    zh: '在两种方法结果不同的 107 个样本中，81 个是增益，26 个是损害；损害样本里有 76.9% 是把变量抽错。状态层把一类错误换成了另一类：从“读过时值”变成“抽错变量”，后者需要更强的抽取与校验。',
    en: 'Of the 107 examples where the two methods disagree, 81 are gains and 26 are harms; 76.9% of the harms come from extracting the wrong variable. The state layer trades one error for another: reading a stale value becomes extracting the wrong variable, which needs stronger extraction and verification.',
  },
  programmeTitle: { zh: '这项研究在博士课题里的位置', en: 'Where this sits in the doctoral programme' },
  programmeIntro: {
    zh: '记忆不是孤立的方法。它来自两个已完成的工作流研究，也需要领域评测作为地基。四条线共同回答一个问题：如何让大模型智能体在工业工作流里可靠地行动。',
    en: 'Memory is not an isolated method. It grew out of two completed workflow studies and needs domain evaluation as a foundation. Together the four lines ask how LLM agents can act reliably in industrial workflows.',
  },
  studies: [
    {
      index: '01',
      status: { zh: '已完成', en: 'Completed' },
      title: { zh: '单智能体软件控制', en: 'Single-agent software control' },
      text: {
        zh: '大模型作为配置优化器：读取数据、配置与日志，改写配置文件，软件执行后把指标写回日志。井筒曲线重建任务上，比遗传算法与元学习基线用更少迭代找到更好的配置。',
        en: 'The LLM acts as a configuration optimiser: it reads data, configuration files and logs, rewrites the configuration, and the software writes metrics back. On well-log reconstruction it reaches better configurations in fewer iterations than genetic-algorithm and meta-learning baselines.',
      },
    },
    {
      index: '02',
      status: { zh: '已完成 · 共同一作，PED', en: 'Completed · co-first author, PED' },
      title: { zh: '多智能体工作流自动化', en: 'Multi-agent workflow automation' },
      text: {
        zh: '总工程师智能体拆解任务，领域专家智能体各管一段，数值由专业工具产生。54,988 个样本、100 口现场井上，加权 F1 从 84% 升到 86%；混合油水层从 47% 升到 66%。',
        en: 'A chief-engineer agent decomposes the task, domain-expert agents each own one stage, and all numbers come from professional tools. Across 54,988 samples from 100 field wells, weighted F1 rises from 84% to 86%, and mixed oil–water layers from 47% to 66%.',
      },
    },
    {
      index: '03',
      status: { zh: '进行中', en: 'Ongoing' },
      title: { zh: 'PetroBench 与 GAIA', en: 'PetroBench and GAIA' },
      text: {
        zh: '19 个石油工程子领域、38,581 道单选／多选／计算题，配合领域自适应预训练与指令微调。8B 版本在开放题集上相对基座提升 7.71 分。',
        en: '19 petroleum subfields and 38,581 single-choice, multiple-choice and calculation questions, paired with domain-adaptive pre-training and instruction tuning. The 8B model gains 7.71 points over its base on the open question set.',
      },
    },
    {
      index: '04',
      status: { zh: '主线', en: 'Core line' },
      title: { zh: 'StateMemory', en: 'StateMemory' },
      text: {
        zh: '查询时的变量级状态层。三个基座模型平均 S 分提升 7.3；下一步进入真实的配置优化流程与多智能体共享状态。',
        en: 'A query-time, variable-scoped state layer. It improves the S-split average by 7.3 points across three base models; next it moves into real configuration-optimisation loops and shared state across agents.',
      },
    },
  ],
  questionsTitle: { zh: '四个研究问题', en: 'Four research questions' },
  questions: [
    { zh: '如何系统评测并适配石油领域的大模型？', en: 'How can LLMs be evaluated and adapted for petroleum-domain reasoning?' },
    { zh: '如何让智能体通过配置、工具与反馈接入工业软件？', en: 'How can agents connect to industrial software through configuration, tools and feedback?' },
    { zh: '如何用角色化的智能体自动化复杂工作流？', en: 'How can role-specialised agents automate complex workflows?' },
    { zh: '如何在语义检索之外，追踪不断变化的值与过程？', en: 'How can evolving values and procedures be tracked beyond semantic retrieval?' },
  ],
  papersTitle: { zh: '论文与资料', en: 'Papers and material' },
  papersIntro: {
    zh: '记忆方向的两篇工作正在准备投稿。已完成的工作流研究分别以共同一作和第一作者身份成稿。',
    en: 'Two memory-direction papers are being prepared for submission. The completed workflow studies exist as co-first-author and first-author manuscripts.',
  },
  papers: [
    {
      title: { zh: 'A multi-agent collaborative framework with human-in-the-loop for well log interpretation and applications', en: 'A multi-agent collaborative framework with human-in-the-loop for well log interpretation and applications' },
      note: { zh: 'Petroleum Exploration and Development · 2026 · 共同一作 · 已发表 · DOI 10.1016/S1876-3804(26)60734-3', en: 'Petroleum Exploration and Development · 2026 · co-first author · published · DOI 10.1016/S1876-3804(26)60734-3' },
      href: 'https://doi.org/10.1016/S1876-3804(26)60734-3',
    },
    {
      title: { zh: 'An Intelligent Agent Framework for Expert-Level Well-Log Reconstruction Across Geological Basins', en: 'An Intelligent Agent Framework for Expert-Level Well-Log Reconstruction Across Geological Basins' },
      note: { zh: '第一作者 · 已完成，审稿中', en: 'First author · completed, under review' },
      href: 'https://scholar.google.com/citations?user=HVADdVEAAAAJ&hl=zh-CN',
    },
    {
      title: { zh: 'PetroBench: A Large-Scale, Calculation-Aware Benchmark for Trustworthy LLMs in Petroleum Engineering', en: 'PetroBench: A Large-Scale, Calculation-Aware Benchmark for Trustworthy LLMs in Petroleum Engineering' },
      note: { zh: '第一作者 · 准备投稿 AAAI 2027', en: 'First author · preparing for AAAI 2027' },
      href: '',
    },
    {
      title: { zh: 'StateMemory: Query-Time Variable-Scoped Memory for Stateful LLM Agents', en: 'StateMemory: Query-Time Variable-Scoped Memory for Stateful LLM Agents' },
      note: { zh: '第一作者 · 准备投稿 AAAI 2027', en: 'First author · preparing for AAAI 2027' },
      href: '',
    },
  ],
  sourceNote: {
    zh: '本页依据 2026 年 7 月提交的博士开题报告整理。示意图用于解释机制，实验结果以论文与报告中的表格为准。',
    en: 'This page is based on the PhD confirmation report submitted in July 2026. Diagrams explain the mechanism; experimental results follow the tables in the report and papers.',
  },
  lineLink: { zh: '查看研究主线', en: 'View the research line' },
  scholar: { zh: 'Google Scholar', en: 'Google Scholar' },
  footer: { zh: 'StateMemory · 大模型智能体的状态感知记忆', en: 'StateMemory · State-aware memory for LLM agents' },
}

type MemoryItem = { id: string; time: string; text: LText; technical: string }
type StateRow = { value: string; time: string; status: 'rejected' | 'superseded' | 'accepted' }

const memory: MemoryItem[] = [
  { id: 'm1', time: '09:12', technical: 'config v1 · lr 3e-4', text: { zh: '配置 v1：learning_rate = 3e-4，batch_size = 64，训练 40 轮。', en: 'Config v1: learning_rate = 3e-4, batch_size = 64, 40 epochs.' } },
  { id: 'm2', time: '09:41', technical: 'run #1 · failed', text: { zh: '第 1 次训练在第 12 轮 loss 发散，运行终止。', en: 'Run #1 diverged at epoch 12 and was stopped.' } },
  { id: 'm3', time: '10:05', technical: 'config v2 · lr 1e-4', text: { zh: '配置 v2：根据失败日志把 learning_rate 下调到 1e-4。', en: 'Config v2: learning_rate lowered to 1e-4 after the failure log.' } },
  { id: 'm4', time: '10:31', technical: 'run #2 · RMSE 0.042', text: { zh: '第 2 次训练完成，验证 RMSE = 0.042，是当时最好的结果。', en: 'Run #2 finished with validation RMSE = 0.042, the best result so far.' } },
  { id: 'm5', time: '10:52', technical: 'config v3 · lr 5e-5', text: { zh: '配置 v3：评审建议继续下调 learning_rate 到 5e-5。', en: 'Config v3: review suggests lowering learning_rate further to 5e-5.' } },
  { id: 'm6', time: '11:20', technical: 'run #3 · RMSE 0.039', text: { zh: '第 3 次训练完成，验证 RMSE = 0.039；配置 v3 被接受为当前版本。', en: 'Run #3 finished with validation RMSE = 0.039; config v3 is accepted as current.' } },
]

type Query = {
  id: string
  label: LText
  retrieved: string[]
  semantic: { answer: LText; source: LText; ok: boolean }
  state: {
    variable: string
    rows: StateRow[]
    support: string
    answer: LText
    gate: 'state' | 'raw'
  } | null
}

const queries: Query[] = [
  {
    id: 'lr',
    label: { zh: '当前的学习率是多少？', en: 'What is the current learning rate?' },
    retrieved: ['m5', 'm3', 'm1'],
    semantic: { answer: { zh: '3e-4', en: '3e-4' }, source: { zh: '来自 09:12 的配置 v1', en: 'from config v1 at 09:12' }, ok: false },
    state: {
      variable: 'learning_rate',
      rows: [
        { value: '3e-4', time: '09:12', status: 'rejected' },
        { value: '1e-4', time: '10:05', status: 'superseded' },
        { value: '5e-5', time: '11:20', status: 'accepted' },
      ],
      support: 'm3 · m5 · m6',
      answer: { zh: '5e-5（当前配置 v3）', en: '5e-5 (current config v3)' },
      gate: 'state',
    },
  },
  {
    id: 'rmse',
    label: { zh: '目前最好的验证误差是多少？', en: 'What is the best validation error so far?' },
    retrieved: ['m4', 'm6', 'm2'],
    semantic: { answer: { zh: '0.042，第 2 次训练', en: '0.042 from run #2' }, source: { zh: '来自 10:31 的日志', en: 'from the log at 10:31' }, ok: false },
    state: {
      variable: 'validation_rmse',
      rows: [
        { value: '0.042', time: '10:31', status: 'superseded' },
        { value: '0.039', time: '11:20', status: 'accepted' },
      ],
      support: 'm4 · m6',
      answer: { zh: '0.039，第 3 次训练', en: '0.039 from run #3' },
      gate: 'state',
    },
  },
  {
    id: 'fail',
    label: { zh: '第 1 次运行为什么失败？', en: 'Why did run #1 fail?' },
    retrieved: ['m2', 'm3', 'm1'],
    semantic: { answer: { zh: '第 12 轮 loss 发散', en: 'Loss diverged at epoch 12' }, source: { zh: '来自 09:41 的运行日志', en: 'from the run log at 09:41' }, ok: true },
    state: null,
  },
]

const models = [
  {
    name: 'GPT-4o-mini',
    mem0: [87.3, 38.3, 71.8, 42.9, 60.1],
    state: [90.5, 42.9, 70.5, 57.1, 65.2],
  },
  {
    name: 'DeepSeek-V4-Flash',
    mem0: [89.7, 61.7, 70.5, 74.4, 74.1],
    state: [91.3, 62.4, 71.8, 74.4, 75.0],
  },
  {
    name: 'Qwen3-14B',
    mem0: [82.5, 27.1, 44.9, 32.3, 46.7],
    state: [88.1, 40.6, 64.1, 57.9, 62.7],
  },
]

function SectionHeading({ title, intro }: { title: string; intro?: string }) {
  return <div className="mc-heading">
    <h2>{title}</h2>
    {intro && <p className="mc-intro">{intro}</p>}
  </div>
}

function StatusChip({ status, lang }: { status: StateRow['status']; lang: Lang }) {
  return <span className={`mc-status ${status}`}>{pick(copy.status[status], lang)}</span>
}

function TraceCard({ lang }: { lang: Lang }) {
  return <div className="mc-trace">
    <span className="mc-label">{pick(copy.heroLabel, lang)}</span>
    <h2>{pick(copy.heroTitle, lang)}</h2>
    <ol>
      {[
        { value: '3e-4', time: '09:12', status: 'rejected' as const },
        { value: '1e-4', time: '10:05', status: 'superseded' as const },
        { value: '5e-5', time: '11:20', status: 'accepted' as const },
      ].map(row => <li key={row.time} className={row.status}>
        <span className="mc-trace-time">{row.time}</span>
        <code>{row.value}</code>
        <StatusChip status={row.status} lang={lang} />
      </li>)}
    </ol>
    <p>{pick(copy.heroText, lang)}</p>
  </div>
}

function Probe({ lang }: { lang: Lang }) {
  const [queryId, setQueryId] = useState(queries[0].id)
  const query = queries.find(item => item.id === queryId)!
  const hit = new Set(query.retrieved)

  return <div className="mc-probe">
    <div className="mc-probe-top">
      <div>
        <span className="mc-label">{pick(copy.streamLabel, lang)}</span>
        <ol className="mc-stream">
          {memory.map(item => <li key={item.id} className={hit.has(item.id) ? 'hit' : ''}>
            <time>{item.time}</time>
            <span>{pick(item.text, lang)}</span>
          </li>)}
        </ol>
        <p className="mc-stream-note">{pick(copy.streamNote, lang)}</p>
      </div>

      <div className="mc-probe-side">
        <div>
          <span className="mc-label">{pick(copy.queryLabel, lang)}</span>
          <div className="mc-queries" role="group" aria-label={pick(copy.queryLabel, lang)}>
            {queries.map(item => <button key={item.id} type="button" className={item.id === queryId ? 'active' : ''} aria-pressed={item.id === queryId} onClick={() => setQueryId(item.id)}>{pick(item.label, lang)}</button>)}
          </div>
        </div>

        <div className="mc-panel semantic">
          <div className="mc-panel-head"><strong>{pick(copy.semanticTitle, lang)}</strong><span>{pick(copy.semanticSub, lang)}</span></div>
          <p className="mc-answer-line"><span>{pick(copy.answer, lang)}</span><strong>{pick(query.semantic.answer, lang)}</strong></p>
          <p className="mc-source">{pick(query.semantic.source, lang)}</p>
          <p className={`mc-verdict ${query.semantic.ok ? 'ok' : 'bad'}`}>{query.semantic.ok ? <Check size={15} /> : <X size={15} />}{query.semantic.ok ? pick(copy.right, lang) : pick(copy.wrong, lang)}</p>
        </div>

        <div className="mc-panel state">
          <div className="mc-panel-head"><strong>{pick(copy.stateTitle, lang)}</strong><span>{pick(copy.stateSub, lang)}</span></div>
          {query.state ? <>
            <table className="mc-state-table">
              <thead><tr><th>{pick(copy.valueLabel, lang)}</th><th>{pick(copy.timeLabel, lang)}</th><th>{pick(copy.statusLabel, lang)}</th></tr></thead>
              <tbody>{query.state.rows.map(row => <tr key={row.time} className={row.status}>
                <td><code>{row.value}</code></td>
                <td>{row.time}</td>
                <td><StatusChip status={row.status} lang={lang} /></td>
              </tr>)}</tbody>
            </table>
            <p className="mc-answer-line"><span>{pick(copy.answer, lang)}</span><strong>{pick(query.state.answer, lang)}</strong></p>
            <p className="mc-source">{pick(copy.supportLabel, lang)}：{query.state.support}</p>
            <p className="mc-verdict ok"><Check size={15} />{pick(copy.gateState, lang)}</p>
          </> : <>
            <p className="mc-fallback">{pick(copy.fallbackNote, lang)}</p>
            <p className="mc-answer-line"><span>{pick(copy.answer, lang)}</span><strong>{pick(query.semantic.answer, lang)}</strong></p>
            <p className="mc-verdict ok"><Minus size={15} />{pick(copy.gateRaw, lang)}</p>
          </>}
        </div>
      </div>
    </div>
    <p className="mc-demo-note">{pick(copy.demoNote, lang)}</p>
  </div>
}

function Method({ lang }: { lang: Lang }) {
  const [active, setActive] = useState(0)
  const steps = copy.steps

  return <div className="mc-method">
    <div className="mc-flow" aria-hidden="true">
      {copy.flow[lang].map((node, index) => <div key={node} className={index === 2 ? 'focus' : ''}>
        <span>{node}</span>
        {index < 3 && <ArrowRight size={16} />}
      </div>)}
    </div>

    <div className="mc-stepper">
      <div className="mc-stepper-tabs" role="tablist" aria-label={pick(copy.methodTitle, lang)}>
        {steps.map((step, index) => <button key={step.title.en} role="tab" aria-selected={active === index} className={active === index ? 'active' : ''} onClick={() => setActive(index)}>
          <span>{index + 1}</span>{pick(step.title, lang)}
        </button>)}
      </div>
      <div className="mc-stepper-controls">
        <button type="button" onClick={() => setActive((active - 1 + steps.length) % steps.length)} aria-label={lang === 'zh' ? '上一步' : 'Previous step'}><ChevronLeft size={17} /></button>
        <button type="button" onClick={() => setActive((active + 1) % steps.length)} aria-label={lang === 'zh' ? '下一步' : 'Next step'}><ChevronRight size={17} /></button>
        <p><strong>{pick(steps[active].title, lang)}</strong>{pick(steps[active].text, lang)}</p>
      </div>
    </div>

    <div className="mc-record">
      <span className="mc-label">{pick(copy.recordTitle, lang)}</span>
      <dl>
        {copy.recordRows.map((row, index) => <div key={row.key.en} className={Math.min(index, 4) <= active ? 'visible' : ''}>
          <dt>{pick(row.key, lang)}</dt>
          <dd>{pick(row.value, lang)}</dd>
        </div>)}
      </dl>
    </div>
  </div>
}

function Results({ lang }: { lang: Lang }) {
  const [modelIndex, setModelIndex] = useState(0)
  const model = models[modelIndex]
  const max = 100

  return <>
    <div className="mc-results">
      <div className="mc-model-switch" role="group" aria-label={pick(copy.modelLabel, lang)}>
        {models.map((item, index) => <button key={item.name} type="button" className={index === modelIndex ? 'active' : ''} aria-pressed={index === modelIndex} onClick={() => setModelIndex(index)}>{item.name}</button>)}
      </div>

      <div className="mc-chart">
        <div className="mc-legend">
          <span><i className="mem0" />{pick(copy.legend.mem0, lang)}</span>
          <span><i className="state" />{pick(copy.legend.state, lang)}</span>
        </div>
        {copy.types.map((type, index) => {
          const before = model.mem0[index]
          const after = model.state[index]
          return <div className={`mc-bar-row ${type.key === 'avg' ? 'average' : ''}`} key={type.key}>
            <span className="mc-bar-label">{pick(type, lang)}</span>
            <div className="mc-bars">
              <div className="mc-bar mem0"><i style={{ width: `${(before / max) * 100}%` }} /><b>{before.toFixed(1)}</b></div>
              <div className="mc-bar state"><i style={{ width: `${(after / max) * 100}%` }} /><b>{after.toFixed(1)}</b></div>
            </div>
            <span className={`mc-bar-gain${after - before < 0 ? ' negative' : ''}`}>{after - before >= 0 ? '+' : ''}{(after - before).toFixed(1)}</span>
          </div>
        })}
      </div>

    </div>

    <div className="mc-band">
      <span>{pick(copy.finding, lang)}</span>
      <p>{pick(copy.findingText, lang)}</p>
    </div>

    <div className="mc-ablation">
      <h3>{pick(copy.ablationTitle, lang)}</h3>
      <p className="mc-intro">{pick(copy.ablationIntro, lang)}</p>
      <div className="mc-ablation-bars">
        {copy.ablationBars.map(bar => {
          const width = Math.max(2, Math.min(100, ((bar.value - 45) / 25) * 100))
          return <div key={bar.label.en} className={bar.full ? 'full' : ''}>
            <span className="mc-bar-label">{pick(bar.label, lang)}</span>
            <div className="mc-ablation-track"><i style={{ width: `${width}%` }} /></div>
            <b>{bar.value.toFixed(1)}</b>
            <em>{bar.delta === 0 ? '—' : `${bar.delta > 0 ? '+' : ''}${bar.delta.toFixed(1)}`}</em>
          </div>
        })}
      </div>
      <p className="mc-demo-note">{pick(copy.ablationNote, lang)}</p>
    </div>

    <div className="mc-caution">
      <h3>{pick(copy.cautionTitle, lang)}</h3>
      <p>{pick(copy.cautionText, lang)}</p>
    </div>
  </>
}

function Programme({ lang }: { lang: Lang }) {
  return <div className="mc-programme">
    <ol className="mc-studies">
      {copy.studies.map(study => <li key={study.index} className={study.index === '04' ? 'core' : ''}>
        <span className="mc-study-index">{study.index}</span>
        <div>
          <span className="mc-study-status">{pick(study.status, lang)}</span>
          <h3>{pick(study.title, lang)}</h3>
          <p>{pick(study.text, lang)}</p>
        </div>
      </li>)}
    </ol>
    <div className="mc-questions">
      <h3>{pick(copy.questionsTitle, lang)}</h3>
      <ol>{copy.questions.map(question => <li key={question.en}>{pick(question, lang)}</li>)}</ol>
    </div>
  </div>
}

function Papers({ lang }: { lang: Lang }) {
  return <>
    <p className="mc-intro">{pick(copy.papersIntro, lang)}</p>
    <ol className="mc-papers">
      {copy.papers.map(paper => <li key={paper.title.en}>
        <div>
          <strong>{pick(paper.title, lang)}</strong>
          <span>{pick(paper.note, lang)}</span>
        </div>
        {paper.href && <a href={paper.href} target="_blank" rel="noreferrer" aria-label={pick(copy.scholar, lang)}><ExternalLink size={16} /></a>}
      </li>)}
    </ol>
    <div className="mc-end">
      <a href="/research/llm-agents" target="_top">{pick(copy.lineLink, lang)}<ArrowRight size={16} /></a>
      <a href="https://scholar.google.com/citations?user=HVADdVEAAAAJ&hl=zh-CN" target="_blank" rel="noreferrer">{pick(copy.scholar, lang)}<ArrowUpRight size={14} /></a>
    </div>
  </>
}

export default function AgentMemoryCase() {
  const [lang, setLang] = useState<Lang>(() => {
    try { return localStorage.getItem('preferred-language') === 'en' ? 'en' : 'zh' } catch { return 'zh' }
  })
  const [active, setActive] = useState('overview')

  useEffect(() => {
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
    document.title = lang === 'zh' ? 'StateMemory — 交互式研究讲解' : 'StateMemory — Interactive research note'
  }, [lang])

  useEffect(() => {
    const sections = copy.nav.map(item => document.getElementById(item.id)).filter(Boolean) as HTMLElement[]
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
      if (visible) setActive(visible.target.id)
    }, { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.1, 0.3] })
    sections.forEach(section => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const changeLanguage = (next: Lang) => {
    setLang(next)
    try { localStorage.setItem('preferred-language', next) } catch { /* The page still works without storage. */ }
  }

  return <div className="memory-case">
    <a className="mc-skip" href="#overview">{lang === 'zh' ? '跳到正文' : 'Skip to content'}</a>

    <header className="mc-header">
      <div className="mc-header-inner">
        <div className="mc-header-top">
          <a className="mc-backlink" href="/research/llm-agents" target="_top">← {pick(copy.back, lang)}</a>
          <button className="mc-language" type="button" onClick={() => changeLanguage(lang === 'zh' ? 'en' : 'zh')} aria-label={pick(copy.langLabel, lang)}>
            <span className={lang === 'zh' ? 'selected' : ''}>中</span><span className="divider">/</span><span className={lang === 'en' ? 'selected' : ''}>EN</span>
          </button>
        </div>
        <p className="mc-brand">State<span>Memory</span></p>
        <p className="mc-kicker">{pick(copy.kicker, lang)}</p>
        <h1>State-Aware Memory for LLM Agents</h1>
        <p className="mc-title">{pick(copy.title, lang)}</p>
        <p className="mc-byline">{pick(copy.byline, lang)}</p>
        <p className="mc-supervisors">{pick(copy.supervisors, lang)}</p>
        <p className="mc-meta">{pick(copy.meta, lang)}</p>
      </div>
      <nav className="mc-nav" aria-label={lang === 'zh' ? '页面章节' : 'Sections'}>
        <div className="mc-nav-inner">
          {copy.nav.map(item => <a key={item.id} className={active === item.id ? 'active' : ''} href={`#${item.id}`}>{pick(item, lang)}</a>)}
        </div>
      </nav>
    </header>

    <main>
      <section id="overview" className="mc-section mc-overview">
        <SectionHeading title={lang === 'zh' ? '一分钟速览' : 'In one minute'} intro={pick(copy.overviewIntro, lang)} />
        <div className="mc-cards">
          {copy.cards.map(card => <article key={card.title.en}>
            <span>{pick(card.tag, lang)}</span>
            <h3>{pick(card.title, lang)}</h3>
            <p>{pick(card.text, lang)}</p>
          </article>)}
        </div>
        <div className="mc-hero">
          <TraceCard lang={lang} />
          <div className="mc-metrics">
            <p className="mc-metrics-note">{pick(copy.metricNote, lang)}</p>
            <div><strong>+5.1</strong><span>GPT-4o-mini</span></div>
            <div><strong>+16.0</strong><span>Qwen3-14B</span></div>
            <div><strong>+7.3</strong><span>{pick(copy.metricAvg, lang)}</span></div>
            <p>{pick(copy.metricSource, lang)}</p>
          </div>
        </div>
      </section>

      <section id="problem" className="mc-section">
        <SectionHeading title={pick(copy.problemTitle, lang)} intro={pick(copy.problemIntro, lang)} />
        <Probe lang={lang} />
      </section>

      <section id="method" className="mc-section">
        <SectionHeading title={pick(copy.methodTitle, lang)} intro={pick(copy.methodIntro, lang)} />
        <Method lang={lang} />
      </section>

      <section id="results" className="mc-section">
        <SectionHeading title={pick(copy.resultsTitle, lang)} intro={pick(copy.resultsIntro, lang)} />
        <Results lang={lang} />
      </section>

      <section id="programme" className="mc-section">
        <SectionHeading title={pick(copy.programmeTitle, lang)} intro={pick(copy.programmeIntro, lang)} />
        <Programme lang={lang} />
      </section>

      <section id="papers" className="mc-section">
        <SectionHeading title={pick(copy.papersTitle, lang)} />
        <Papers lang={lang} />
        <p className="mc-source-note">{pick(copy.sourceNote, lang)}</p>
      </section>
    </main>

    <footer className="mc-footer">
      <strong>{pick(copy.footer, lang)}</strong>
      <p>© {new Date().getFullYear()} Meng Yang · {lang === 'zh' ? '香港理工大学' : 'The Hong Kong Polytechnic University'}</p>
    </footer>
  </div>
}
