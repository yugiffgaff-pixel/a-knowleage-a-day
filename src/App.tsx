import { useEffect, useMemo, useState } from 'react'
import {
  SERIES_SUBTITLE,
  SERIES_TITLE,
  entries,
  formatDisplayDate,
  getEntryForDate,
  shanghaiDateString,
  type Entry,
} from './data/entries'

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function Analysis({ entry }: { entry: Entry }) {
  return (
    <>
      <section className="section app-shell" id="summary" aria-labelledby="summary-title">
        <div className="section-head">
          <p className="section-eyebrow">制度摘要</p>
          <h2 id="summary-title">
            {entry.company}如何做绩效：{entry.systemName}
          </h2>
          <p>
            {entry.companyEn} · {entry.industry} · {formatDisplayDate(entry.date)}
          </p>
        </div>
        <ol className="summary-list">
          {entry.summary.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      </section>

      <section className="split app-shell" id="analysis" aria-label="利弊分析">
        <div className="panel panel-good">
          <h3>
            先进之处 <span>Strengths</span>
          </h3>
          {entry.strengths.map((p) => (
            <article className="point" key={p.title}>
              <h4>{p.title}</h4>
              <p>{p.detail}</p>
            </article>
          ))}
        </div>
        <div className="panel panel-bad">
          <h3>
            不足之处 <span>Gaps</span>
          </h3>
          {entry.weaknesses.map((p) => (
            <article className="point" key={p.title}>
              <h4>{p.title}</h4>
              <p>{p.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="app-shell">
        <div className="takeaway">
          <p className="section-eyebrow">今日一得</p>
          <p>{entry.takeaway}</p>
        </div>
      </section>
    </>
  )
}

export default function App() {
  const today = useMemo(() => shanghaiDateString(), [])
  const todaysEntry = useMemo(() => getEntryForDate(today), [today])
  const [selectedId, setSelectedId] = useState(todaysEntry.id)

  const entry = entries.find((e) => e.id === selectedId) ?? todaysEntry
  const isToday = entry.date === todaysEntry.date

  useEffect(() => {
    document.title = `${SERIES_TITLE} · ${entry.company}${entry.systemName}`
  }, [entry])

  return (
    <div>
      <header className="hero">
        <div className="hero-bg" aria-hidden />
        <nav className="hero-nav">
          <span>{SERIES_SUBTITLE}</span>
          <a
            href="#archive"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('archive')
            }}
          >
            历史档案
          </a>
        </nav>
        <div className="hero-inner">
          <p className="hero-kicker rise">{isToday ? '今日精选' : '档案回看'}</p>
          <h1 className="brand rise rise-delay-1">{SERIES_TITLE}</h1>
          <span className="brand-rule" aria-hidden />
          <h2 className="hero-company rise rise-delay-2">
            <span className="hero-company-name">{entry.company}</span>
            <span className="hero-company-system">{entry.systemName}</span>
          </h2>
          <p className="hero-tagline rise rise-delay-3">{entry.tagline}</p>
          <div className="hero-actions rise rise-delay-3">
            <a
              className="btn btn-primary"
              href="#summary"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('summary')
              }}
            >
              阅读摘要
            </a>
            <a
              className="btn btn-ghost"
              href="#analysis"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('analysis')
              }}
            >
              看利弊分析
            </a>
          </div>
          <div className="hero-meta rise rise-delay-3">
            <div>
              <strong>{formatDisplayDate(entry.date)}</strong>
              上海时区排期
            </div>
            <div>
              <strong>{entry.companyEn}</strong>
              {entry.industry}
            </div>
            <div>
              <strong>
                第 {entries.findIndex((e) => e.id === entry.id) + 1} / {entries.length} 期
              </strong>
              世界级绩效制度系列
            </div>
          </div>
        </div>
      </header>

      <main>
        <Analysis entry={entry} />

        <section className="archive app-shell" id="archive" aria-labelledby="archive-title">
          <div className="section-head">
            <p className="section-eyebrow">历史档案</p>
            <h2 id="archive-title">每天一家公司</h2>
            <p>按上海时区每日更换；也可点选回看已发布的制度解剖。</p>
          </div>
          <div className="archive-grid">
            {entries.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`archive-item${item.id === entry.id ? ' is-active' : ''}`}
                onClick={() => {
                  setSelectedId(item.id)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
              >
                <span className="date">{item.date}</span>
                <span className="name">{item.company}</span>
                <span className="sys">{item.systemName}</span>
              </button>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer app-shell">
        <span>
          {SERIES_TITLE} · {SERIES_SUBTITLE}
        </span>
        <span>内容为公开资料基础上的管理研究摘要，不代表各公司现行内部规章全文。</span>
      </footer>
    </div>
  )
}
