import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Fingerprint, Github, GraduationCap, LockKeyhole } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import {
  Link,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useOutletContext,
  useParams,
} from 'react-router'
import { getResearchLine, researchLines, text, type ResearchLink } from './content/research'
import { getTranslation, posts, type Post, type PostKind } from './content/posts'
import { site, ui, type Language } from './content/site'

type SiteContext = { language: Language }

const kindLabels: Record<PostKind, { zh: string; en: string }> = {
  paper: { zh: '论文解读', en: 'Paper explanations' },
  essay: { zh: '个人随笔', en: 'Essays' },
  reading: { zh: '阅读笔记', en: 'Reading notes' },
  guide: { zh: '技术教程', en: 'Technical guides' },
}

const copy = {
  researchPath: { zh: '研究路径', en: 'Research path' },
  researchQuestion: { zh: '核心问题', en: 'Core question' },
  resources: { zh: '成果与开放资源', en: 'Outputs and open resources' },
  next: { zh: '继续推进的问题', en: 'Questions for what comes next' },
  nextIntro: {
    zh: '研究主线不会在论文发表后结束。新的实验、代码与文章可以继续挂接到同一条路径。',
    en: 'A research line does not end at publication. New experiments, code, and articles can remain attached to the same path.',
  },
  all: { zh: '全部', en: 'All' },
  empty: { zh: '这个分类还没有公开文章。', en: 'No public articles in this category yet.' },
  related: { zh: '关联文章', en: 'Related writing' },
  viewAll: { zh: '查看全部', en: 'View all' },
  profiles: { zh: '学术档案', en: 'Academic profiles' },
  profileNote: {
    zh: 'Google Scholar、ORCID 与 GitHub 均指向本人公开页面。',
    en: 'Google Scholar, ORCID, and GitHub link to my public profiles.',
  },
  moreAbout: { zh: '更多关于我', en: 'More about me' },
  explore: { zh: '展开研究主线', en: 'Explore research line' },
}

function useLanguage() {
  return useOutletContext<SiteContext>().language
}

function useDocumentTitle(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])
}

function ScrollManager() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

function ProfileLinks({ language }: { language: Language }) {
  return <ul className="profile-links">
    <li><a href={site.scholar} target="_blank" rel="noreferrer"><GraduationCap size={15} strokeWidth={1.5} aria-hidden="true" />Google Scholar<ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" /></a></li>
    <li><a href={site.orcid} target="_blank" rel="noreferrer"><Fingerprint size={15} strokeWidth={1.5} aria-hidden="true" />ORCID<ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" /></a></li>
    <li><a href={site.github} target="_blank" rel="noreferrer"><Github size={15} strokeWidth={1.5} aria-hidden="true" />{ui.github[language]}<ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" /></a></li>
  </ul>
}

function SiteLayout({ language, onLanguageChange }: { language: Language; onLanguageChange: (language: Language) => void }) {
  return <div className="site">
    <a className="skip-link" href="#content">{language === 'zh' ? '跳到正文' : 'Skip to content'}</a>
    <header className="site-header">
      <div className="header-inner">
        <Link className="identity" to="/" aria-label={language === 'zh' ? '返回首页' : 'Back to home'}>
          <span className="name">{site.name[language]}</span>
          <span className="role">{site.role[language]}</span>
        </Link>
        <nav className="main-nav" aria-label={language === 'zh' ? '主导航' : 'Main navigation'}>
          {(['home', 'research', 'writing', 'about'] as const).map(item => {
            const to = item === 'home' ? '/' : `/${item}`
            return <NavLink key={item} to={to} end={item === 'home'}>{ui.nav[item][language]}</NavLink>
          })}
        </nav>
        <button
          className="language-toggle"
          type="button"
          onClick={() => onLanguageChange(language === 'zh' ? 'en' : 'zh')}
          aria-label={ui.language[language]}
        >
          <span className={language === 'zh' ? 'selected' : ''}>中</span>
          <span className="divider">/</span>
          <span className={language === 'en' ? 'selected' : ''}>EN</span>
        </button>
      </div>
    </header>
    <main className="main-content" id="content">
      <Outlet context={{ language } satisfies SiteContext} />
    </main>
    <footer className="site-footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} <strong>{site.name[language]}</strong> · {ui.footer[language]}</p>
        <ProfileLinks language={language} />
      </div>
    </footer>
  </div>
}

function Block({ title, action, intro, children }: { title: string; action?: ReactNode; intro?: string; children: ReactNode }) {
  return <section className="block">
    <div className="block-head">
      <h2>{title}</h2>
      {action}
    </div>
    {intro && <p className="block-intro">{intro}</p>}
    {children}
  </section>
}

function PageHeader({ title, intro, children }: { title: string; intro?: string; children?: ReactNode }) {
  return <header className="page-header">
    <h1>{title}</h1>
    {intro && <p className="page-intro">{intro}</p>}
    {children}
  </header>
}

function ResearchLinkRow({ link, language }: { link: ResearchLink; language: Language }) {
  const content = <>
    <span className="resource-copy">
      <span className="resource-label">{text(link.label, language)}</span>
      <span className="resource-desc">{text(link.description, language)}</span>
    </span>
    {link.external ? <ExternalLink size={15} strokeWidth={1.5} aria-hidden="true" /> : <ArrowRight size={15} strokeWidth={1.5} aria-hidden="true" />}
  </>
  return link.external
    ? <a className="resource-row" href={link.href} target="_blank" rel="noreferrer">{content}</a>
    : <Link className="resource-row" to={link.href}>{content}</Link>
}

function PostList({ items, language }: { items: Post[]; language: Language }) {
  return <ul className="post-list">
    {items.map(post => {
      const { translation } = getTranslation(post, language)
      if (!translation) return null
      return <li key={post.slug}>
        <Link className="post-row" to={`/writing/${post.slug}`}>
          <time dateTime={post.date}>{post.date}</time>
          <span className="post-body">
            <span className="post-title">{translation.title}</span>
            <span className="post-excerpt">{translation.excerpt}</span>
          </span>
          <span className="post-kind">{kindLabels[translation.kind][language]}</span>
        </Link>
      </li>
    })}
  </ul>
}

function HomePage() {
  const language = useLanguage()
  useDocumentTitle(language === 'zh' ? '孟洋 — 个人学术主页' : 'Meng Yang — Academic homepage')
  return <>
    <section className="masthead">
      <h1>{site.heroTitle[language]}</h1>
      <div className="masthead-row">
        <p className="masthead-text">{site.heroDescription[language]}</p>
        <div className="masthead-side">
          <p className="masthead-keywords">
            {site.availability[language].split(' · ').map(keyword => <span key={keyword}>{keyword}</span>)}
          </p>
          <ProfileLinks language={language} />
          <a className="campus-link" href="https://eit-campus-ym722.sunnytetra2048.chatgpt.site/" target="_blank" rel="noreferrer">
            <LockKeyhole size={14} aria-hidden="true" />
            {language === 'zh' ? '东理筑境 · 在线漫游' : 'EIT Campus · Private 3D tour'}
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <a className="campus-link" href="https://github.com/acse-ym722/EIT-Campus" target="_blank" rel="noreferrer">
            <LockKeyhole size={14} aria-hidden="true" />
            {language === 'zh' ? '东理筑境 · 私有仓库' : 'EIT Campus · Private repository'}
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>

    <Block
      title={ui.nav.research[language]}
      intro={ui.researchIntro[language]}
      action={<Link className="block-more" to="/research">{copy.viewAll[language]}</Link>}
    >
      <ul className="research-list">
        {researchLines.map(line => <li key={line.slug}>
          <Link className="research-row" to={`/research/${line.slug}`}>
            <span className="research-title">{text(line.shortTitle, language)}</span>
            <span className="research-summary">{text(line.summary, language)}</span>
            <span className="research-status">{text(line.status, language)}</span>
          </Link>
        </li>)}
      </ul>
    </Block>

    <Block
      title={ui.nav.writing[language]}
      intro={ui.writingIntro[language]}
      action={<Link className="block-more" to="/writing">{copy.viewAll[language]}</Link>}
    >
      <PostList items={posts.slice(0, 4)} language={language} />
    </Block>

    <p className="more-about"><Link to="/about">{copy.moreAbout[language]}<ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" /></Link></p>
  </>
}

function ResearchPage() {
  const language = useLanguage()
  useDocumentTitle(`${ui.nav.research[language]} — ${site.name[language]}`)
  return <div className="page">
    <PageHeader
      title={language === 'zh' ? '科研' : 'Research'}
      intro={language === 'zh'
        ? '研究方向不是孤立成果的陈列架。每条主线持续收录研究问题、阶段进展、论文、代码、数据与后续工作。'
        : 'Research areas are not shelves of isolated outputs. Each line connects questions, milestones, papers, code, data, and what comes next.'}
    />
    <ul className="research-index">
      {researchLines.map(line => <li key={line.slug}>
        <Link className="research-card" to={`/research/${line.slug}`}>
          <span className="research-card-head">
            <span className="research-title">{text(line.shortTitle, language)}</span>
            <span className="research-status">{text(line.status, language)}</span>
          </span>
          <span className="research-summary">{text(line.summary, language)}</span>
          <span className="research-keywords">{line.keywords.map(keyword => text(keyword, language)).join(' · ')}</span>
        </Link>
      </li>)}
    </ul>
  </div>
}

function ResearchDetailPage() {
  const language = useLanguage()
  const { slug } = useParams()
  const line = getResearchLine(slug)
  useDocumentTitle(line ? `${text(line.shortTitle, language)} — ${site.name[language]}` : copy.empty[language])
  if (!line) return <NotFoundPage />

  const related = posts.filter(post => {
    const { translation } = getTranslation(post, language)
    return translation?.research === line.slug
  })

  return <article className="page research-detail">
    <Link className="back-link" to="/research"><ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />{language === 'zh' ? '全部研究主线' : 'All research lines'}</Link>
    <PageHeader title={text(line.title, language)} intro={text(line.summary, language)}>
      <p className="research-keywords">{text(line.status, language)}</p>
      <p className="research-keywords">{line.keywords.map(keyword => text(keyword, language)).join(' · ')}</p>
    </PageHeader>

    <Block title={copy.researchQuestion[language]}>
      <p className="research-question">{text(line.question, language)}</p>
    </Block>

    <Block title={copy.researchPath[language]}>
      <ol className="timeline">
        {line.stages.map(stage => <li key={stage.title.en}>
          <span className="timeline-date">{text(stage.date, language)}</span>
          <span className="timeline-body">
            <span className="timeline-title">{text(stage.title, language)}</span>
            <span className="timeline-summary">{text(stage.summary, language)}</span>
          </span>
        </li>)}
      </ol>
    </Block>

    <Block title={copy.resources[language]}>
      <div className="resource-list">{line.resources.map(resource => <ResearchLinkRow key={resource.href} link={resource} language={language} />)}</div>
      {line.interactive && <div className="case-invitation">
        <p className="case-label">{language === 'zh' ? '独立案例' : 'Interactive case'}</p>
        <p className="case-title">{language === 'zh' ? '不只阅读结论，也亲手走一遍研究。' : 'Do not just read the results. Walk through the research.'}</p>
        <p className="case-desc">{text(line.interactive.description, language)}</p>
        <Link className="case-link" to={line.interactive.href}>{text(line.interactive.label, language)}<ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" /></Link>
      </div>}
    </Block>

    <Block title={copy.next[language]} intro={copy.nextIntro[language]}>
      <ol className="question-list">{line.nextQuestions.map(question => <li key={question.en}>{text(question, language)}</li>)}</ol>
    </Block>

    {related.length > 0 && <Block title={copy.related[language]}><PostList items={related} language={language} /></Block>}
  </article>
}

function WritingPage() {
  const language = useLanguage()
  const [filter, setFilter] = useState<'all' | PostKind>('all')
  useDocumentTitle(`${ui.nav.writing[language]} — ${site.name[language]}`)
  const filtered = useMemo(() => posts.filter(post => {
    if (filter === 'all') return true
    const { translation } = getTranslation(post, language)
    return translation?.kind === filter
  }), [filter, language])

  return <div className="page">
    <PageHeader
      title={language === 'zh' ? '文章' : 'Writing'}
      intro={language === 'zh'
        ? '混合收录已发表论文的解读、个人随笔、有趣文章的阅读笔记，以及从私有原稿库中选择性公开的技术教程。'
        : 'A mixed archive of published-paper explanations, personal essays, notes on interesting reading, and technical guides selectively released from a private draft library.'}
    />
    <div className="filter-bar" role="group" aria-label={language === 'zh' ? '筛选文章' : 'Filter articles'}>
      <button type="button" className={filter === 'all' ? 'active' : ''} aria-pressed={filter === 'all'} onClick={() => setFilter('all')}>{copy.all[language]}<span>{posts.length}</span></button>
      {(Object.keys(kindLabels) as PostKind[]).map(kind => <button type="button" key={kind} className={filter === kind ? 'active' : ''} aria-pressed={filter === kind} onClick={() => setFilter(kind)}>{kindLabels[kind][language]}</button>)}
    </div>
    {filtered.length ? <PostList items={filtered} language={language} /> : <div className="empty-state"><p>{copy.empty[language]}</p><button type="button" onClick={() => setFilter('all')}>{copy.all[language]}</button></div>}
  </div>
}

function PostPage() {
  const language = useLanguage()
  const { slug } = useParams()
  const post = posts.find(item => item.slug === slug)
  const result = post ? getTranslation(post, language) : undefined
  const translation = result?.translation
  useDocumentTitle(translation ? `${translation.title} — ${site.name[language]}` : ui.missing[language])

  if (!post || !translation || !result) return <NotFoundPage />
  return <article className={`article-page${translation.kind === 'essay' ? ' essay-page' : ''}`}>
    <Link className="back-link" to="/writing"><ArrowLeft size={14} strokeWidth={1.5} aria-hidden="true" />{ui.back[language]}</Link>
    <header className="article-header">
      <p className="article-meta">
        <span>{kindLabels[translation.kind][language]}</span>
        <time dateTime={post.date}>{post.date}</time>
        {translation.category !== kindLabels[translation.kind][language] && <span>{translation.category}</span>}
      </p>
      <h1>{translation.title}</h1>
      <p className="article-deck">{translation.excerpt}</p>
    </header>
    {result.isFallback && <p className="language-notice">{ui.fallback[language]}</p>}
    <div className="article-body"><ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        a: ({ href, children }) => {
          const external = /^https?:\/\//i.test(href ?? '')
          return <a href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>{children}</a>
        },
      }}
    >{translation.body}</ReactMarkdown></div>
    {translation.research && getResearchLine(translation.research) && <div className="article-end">
      <span>{language === 'zh' ? '所属研究主线' : 'Research line'}</span>
      <Link to={`/research/${translation.research}`}>{text(getResearchLine(translation.research)!.shortTitle, language)}<ArrowRight size={14} strokeWidth={1.5} aria-hidden="true" /></Link>
    </div>}
  </article>
}

function AboutPage() {
  const language = useLanguage()
  useDocumentTitle(`${ui.nav.about[language]} — ${site.name[language]}`)
  return <div className="page about-page">
    <PageHeader title={language === 'zh' ? '关于孟洋' : 'About Meng Yang'} />
    <div className="about-body">
      {site.aboutParagraphs.map(paragraph => <p key={paragraph.en}>{paragraph[language]}</p>)}
      <dl className="details-list">{site.details.map(detail => <div key={detail.label.en}><dt>{detail.label[language]}</dt><dd>{detail.value[language]}</dd></div>)}</dl>
      <section className="profile-section">
        <h2>{copy.profiles[language]}</h2>
        <p>{copy.profileNote[language]}</p>
        <ProfileLinks language={language} />
      </section>
    </div>
  </div>
}

function NotFoundPage() {
  const language = useLanguage()
  useDocumentTitle(`404 — ${site.name[language]}`)
  return <div className="missing-page"><h1>{language === 'zh' ? '这个页面还没有被写入。' : 'This page has not been written yet.'}</h1><Link className="back-link" to="/">{language === 'zh' ? '返回首页' : 'Back home'}</Link></div>
}

function InteractiveCase() {
  useDocumentTitle('PoreBoostGAN — Meng Yang')
  return <iframe
    className="interactive-case-frame"
    src="/poreboost.html"
    title="PoreBoostGAN 交互式论文讲解 / Interactive paper explanation"
  />
}

function ThreeSrCase() {
  useDocumentTitle('3D 超分辨率技术科普 — Meng Yang')
  return <iframe
    className="interactive-case-frame"
    src="/three-sr.html"
    title="三维超分辨率训练、推理与显存交互科普 / Interactive 3D super-resolution guide"
  />
}

function AgentsCase() {
  useDocumentTitle('StateMemory — 交互式研究讲解 — Meng Yang')
  return <iframe
    className="interactive-case-frame"
    src="/agents.html"
    title="StateMemory 大模型智能体记忆研究交互讲解 / Interactive LLM agent memory research note"
  />
}

export default function AcademicSite() {
  const [language, setLanguage] = useState<Language>(() => {
    try { return localStorage.getItem('preferred-language') === 'en' ? 'en' : 'zh' } catch { return 'zh' }
  })
  const changeLanguage = (next: Language) => {
    setLanguage(next)
    try { localStorage.setItem('preferred-language', next) } catch { /* Browsing can continue without storage. */ }
  }
  useEffect(() => { document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en' }, [language])

  return <>
    <ScrollManager />
    <Routes>
      <Route path="/research/super-resolution/interactive" element={<InteractiveCase />} />
      <Route path="/research/super-resolution/3d" element={<ThreeSrCase />} />
      <Route path="/research/llm-agents/interactive" element={<AgentsCase />} />
      <Route element={<SiteLayout language={language} onLanguageChange={changeLanguage} />}>
        <Route index element={<HomePage />} />
        <Route path="research" element={<ResearchPage />} />
        <Route path="research/:slug" element={<ResearchDetailPage />} />
        <Route path="writing" element={<WritingPage />} />
        <Route path="writing/:slug" element={<PostPage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  </>
}
