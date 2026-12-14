import { useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  DoorOpen,
  House,
  Landmark,
  LayoutGrid,
  Monitor,
  MonitorCog,
  Presentation,
  Server,
  Settings2,
  ShieldCheck,
  Users,
  Zap
} from 'lucide-react'
import { useUi, type ViewState } from '../../ui/UiProvider'
import { useData } from '../../ui/DataStore'
import { appCategories, type AppItem, type AppGroup } from '../../data/apps'
import { todoTabs } from '../../data/todos'
import { newsData } from '../../data/news'
import { iconMap } from '../iconMap'
import AppsConfig from '../AppsConfig'
import AlertView from '../AlertView'
import { ParkInfoModal, ProfileModal } from '../UserMenuPages'
import { heroArtInner } from './heroArt'
import '../../styles/home17.css'

type Selection = Record<string, string[]>

const appRoutes: Record<string, ViewState> = {
  s1: { name: 'security', page: 'dashboard' },
  s2: { name: 'security', page: 'fire' },
  s3: { name: 'security', page: 'patrol' },
  s4: { name: 'security', page: 'emergencyEvent' },
  s5: { name: 'face', page: 'overview' },
  s6: { name: 'vehicle', page: 'dashboard' },
  s7: { name: 'cockpit', page: 'logistics' },
  s8: { name: 'carbon', page: 'dashboard' },
  s9: { name: 'carbon', page: 'energy' },
  s10: { name: 'carbon', page: 'monitor' },
  s11: { name: 'carbon', page: 'monitor' },
  s12: { name: 'carbon', page: 'energy' },
  s13: { name: 'carbon', page: 'monitor' },
  s14: { name: 'smartPass', module: 'elevator', page: 'dashboard' },
  s15: { name: 'carbon', page: 'lighting' },
  s16: { name: 'carbon', page: 'env' },
  s17: { name: 'serviceSimple', module: 'conference' },
  s18: { name: 'smartCanteen', page: 'dashboard' },
  s19: { name: 'carbon', page: 'facility' },
  a1: { name: 'hardware', page: 'dashboard' },
  a2: { name: 'cockpit', page: 'training/l' },
  a3: { name: 'hardware', page: 'english' },
  a4: { name: 'workorder', page: 'typeManagement' },
  a5: { name: 'pda' },
  b1: { name: 'attendance', page: 'dashboard' },
  b2: { name: 'spaceManage', page: 'dashboard' },
  b3: { name: 'environment', page: 'dashboard' },
  b4: { name: 'vehicle', page: 'dashboard' },
  b5: { name: 'spaceManage', page: 'test' },
  c1: { name: 'smartCanteen', page: 'dashboard' },
  c2: { name: 'dorm', page: 'dashboard' },
  c3: { name: 'serviceSimple', module: 'conference' },
  c4: { name: 'media', page: 'dashboard' },
  c5: { name: 'serviceSimple', module: 'broadcast' },
  c6: { name: 'serviceSimple', module: 'toilet' },
  c7: { name: 'charging', page: 'dashboard' },
  d1: { name: 'security', page: 'dashboard' },
  d2: { name: 'security', page: 'patrol' },
  d3: { name: 'security', page: 'fire' },
  d4: { name: 'security', page: 'emergencyEvent' },
  d5: { name: 'security', page: 'rfid' },
  d6: { name: 'security', page: 'personRecognition' },
  e1: { name: 'carbon', page: 'dashboard' },
  e2: { name: 'carbon', page: 'energy' },
  e3: { name: 'carbon', page: 'env' },
  e4: { name: 'carbon', page: 'monitor' },
  e5: { name: 'carbon', page: 'lighting' },
  e6: { name: 'carbon', page: 'facility' },
  f1: { name: 'entranceGuard' },
  f2: { name: 'smartPass', module: 'visitor', page: 'dashboard' },
  f3: { name: 'smartPass', module: 'parking', page: 'dashboard' },
  f4: { name: 'smartPass', module: 'elevator', page: 'dashboard' },
  h1: { name: 'face', page: 'overview' },
  h2: { name: 'face', page: 'recordInternal' },
  h3: { name: 'face', page: 'attendance' },
  h4: { name: 'face', page: 'personInternal' },
  h5: { name: 'face', page: 'deviceList' },
  h6: { name: 'face', page: 'accessAuth' },
  h7: { name: 'face', page: 'visitorList' },
  i1: { name: 'iot', page: 'workplace' },
  i2: { name: 'iot', page: 'deviceInstance' },
  i3: { name: 'iot', page: 'networkDashboard' },
  i4: { name: 'iot', page: 'eventConfig' },
  i5: { name: 'iot', page: 'dataChannel' },
  i6: { name: 'iot', page: 'noticeConfig' },
  i7: { name: 'iot', page: 'gatewayConfig' },
  i8: { name: 'iot', page: 'logApi' },
  i9: { name: 'iot', page: 'dataSource' },
  i10: { name: 'iot', page: 'profile' }
}

const buildSelection = (): Selection => {
  const map: Selection = {}
  appCategories.forEach((c) => {
    map[c.id] = c.pages.flatMap((p) => p.groups.flatMap((g) => g.apps.map((a) => a.id)))
  })
  return map
}

const heroes = [
  {
    kicker: '12 月 01 日 星期二',
    hello: '欢迎使用',
    brand: '智慧园区综合管理平台',
    desc: '一站式园区运营 · 管理与服务'
  },
  {
    kicker: '运营中心',
    hello: '一屏统览',
    brand: '实时运营态势',
    desc: '指标看板 · 异常预警 · 闭环处置'
  },
  {
    kicker: '绿色低碳',
    hello: '碳能双控',
    brand: '可视化节能管理',
    desc: '能耗实时监测 · 精准预警 · 优化建议'
  }
]

const frequent = [
  { key: 'cockpit', name: '领导驾驶舱', icon: Monitor, tone: 'blue' },
  { key: 'workorder', name: '智能工单', icon: ClipboardList, tone: 'teal' },
  { key: 'energy', name: '能耗管理', icon: Zap, tone: 'gold' },
  { key: 'security', name: '智慧安防', icon: ShieldCheck, tone: 'blue' },
  { key: 'entrance', name: '智慧门禁', icon: DoorOpen, tone: 'blue' },
  { key: 'attendance', name: '考勤管理', icon: Landmark, tone: 'orange' },
  { key: 'meeting', name: '智慧会议室', icon: Presentation, tone: 'teal' },
  { key: 'inspect', name: '智能巡检', icon: MonitorCog, tone: 'green' },
  { key: 'visitor', name: '智慧访客', icon: Users, tone: 'teal' },
  { key: 'device', name: '设备管理', icon: Server, tone: 'green' }
]

const deptPeriods = ['本周', '本月', '全年']

const deptData: Record<string, { title: string; total: number; bars: [string, number, string, string][] }[]> = {
  本周: [
    {
      title: '告警',
      total: 100,
      bars: [
        ['无需闭环', 33, '30%', '#00a65a'],
        ['未闭环', 33, '30%', '#f5a623'],
        ['已闭环', 33, '30%', '#8ab4f8']
      ]
    },
    {
      title: '工单',
      total: 100,
      bars: [
        ['待处理', 33, '30%', '#f5a623'],
        ['已处理', 33, '30%', '#00a65a'],
        ['待督办', 33, '30%', '#2f6df2']
      ]
    },
    {
      title: '审批',
      total: 100,
      bars: [
        ['待审批', 50, '50%', '#2f6df2'],
        ['已审批', 50, '50%', '#8ab4f8']
      ]
    }
  ],
  本月: [
    {
      title: '告警',
      total: 428,
      bars: [
        ['无需闭环', 142, '33%', '#00a65a'],
        ['未闭环', 156, '36%', '#f5a623'],
        ['已闭环', 130, '31%', '#8ab4f8']
      ]
    },
    {
      title: '工单',
      total: 356,
      bars: [
        ['待处理', 96, '27%', '#f5a623'],
        ['已处理', 214, '60%', '#00a65a'],
        ['待督办', 46, '13%', '#2f6df2']
      ]
    },
    {
      title: '审批',
      total: 286,
      bars: [
        ['待审批', 118, '41%', '#2f6df2'],
        ['已审批', 168, '59%', '#8ab4f8']
      ]
    }
  ],
  全年: [
    {
      title: '告警',
      total: 5120,
      bars: [
        ['无需闭环', 1832, '36%', '#00a65a'],
        ['未闭环', 1716, '33%', '#f5a623'],
        ['已闭环', 1572, '31%', '#8ab4f8']
      ]
    },
    {
      title: '工单',
      total: 4386,
      bars: [
        ['待处理', 986, '22%', '#f5a623'],
        ['已处理', 2964, '68%', '#00a65a'],
        ['待督办', 436, '10%', '#2f6df2']
      ]
    },
    {
      title: '审批',
      total: 3268,
      bars: [
        ['待审批', 1206, '37%', '#2f6df2'],
        ['已审批', 2062, '63%', '#8ab4f8']
      ]
    }
  ]
}

const fmt = (sec: number) => {
  if (sec <= 0) return '已超时'
  const h = Math.floor(sec / 3600)
  const m = Math.floor((sec % 3600) / 60)
  const s = sec % 60
  return h > 0 ? `${h}小时${m}分` : `${m}分${s}秒`
}

/* ---------------- 环形进度 ---------------- */
const CIRC = 2 * Math.PI * 41

function Ring({ value, index }: { value: number; index: number }) {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    const t = window.setTimeout(() => setProgress(value), 120 + index * 140)
    return () => window.clearTimeout(t)
  }, [value, index])
  return (
    <div className="ring">
      <svg viewBox="0 0 100 100">
        <defs>
          <linearGradient id={`home17-ring-${index}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4aa3ff" />
            <stop offset="1" stopColor="#22d3ee" />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="41" fill="none" stroke="#5fb5ea" strokeWidth="9" />
        <g transform="translate(100,0) scale(-1,1)">
          <circle
            cx="50"
            cy="50"
            r="41"
            fill="none"
            stroke={`url(#home17-ring-${index})`}
            strokeWidth="9"
            strokeDasharray={CIRC}
            strokeDashoffset={CIRC * (1 - progress / 100)}
            transform="rotate(-90 50 50)"
          />
        </g>
      </svg>
      <div className="ring__text">
        <span>完成率</span>
        <b>{progress}%</b>
      </div>
    </div>
  )
}

export default function Home17() {
  const { notify, navigate } = useUi()
  const { todos } = useData()

  const [cat, setCat] = useState('biz')
  const [hero, setHero] = useState(1)
  const [freqPage, setFreqPage] = useState(0)
  const [park, setPark] = useState('总部智慧园区')
  const [parkOpen, setParkOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [parksOpen, setParksOpen] = useState(false)
  const [alertOpen, setAlertOpen] = useState(false)
  const [configOpen, setConfigOpen] = useState(false)
  const [selection, setSelection] = useState<Selection>(buildSelection)
  const [todoTab, setTodoTab] = useState<'all' | 'alert' | 'workorder' | 'audit'>('all')
  const [deptPeriod, setDeptPeriod] = useState('本周')
  const [newsDetail, setNewsDetail] = useState<{ title: string; time: string; summary: string } | null>(null)
  const [newsListOpen, setNewsListOpen] = useState(false)
  const [keyword, setKeyword] = useState('')
  const [query, setQuery] = useState('')
  const [, setTick] = useState(0)
  const startRef = useRef(Date.now())
  const topRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const timer = window.setInterval(() => setTick((t) => t + 1), 1000)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const timer = window.setInterval(() => setHero((h) => (h + 1) % heroes.length), 5200)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (topRef.current && !topRef.current.contains(e.target as Node)) {
        setParkOpen(false)
        setUserOpen(false)
      }
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const category = appCategories.find((c) => c.id === cat) ?? appCategories[1]

  const groups = useMemo(() => {
    const picked = selection[category.id] ?? []
    return category.pages
      .flatMap((p) => p.groups)
      .map((g) => ({ ...g, apps: g.apps.filter((a) => picked.includes(a.id)) }))
      .filter((g) => g.apps.length > 0)
  }, [category, selection])

  const switchCat = (id: string) => {
    setCat(id)
    setFreqPage(0)
  }

  const openApp = (app: AppItem) => {
    const target = appRoutes[app.id]
    if (target) {
      navigate(target)
      return
    }
    notify(`正在打开「${app.name}」…`)
  }

  const openFrequent = (key: string) => {
    if (key === 'cockpit') {
      navigate({ name: 'cockpit', page: 'training/l' })
      return
    }
    if (key === 'attendance') {
      navigate({ name: 'attendance', page: 'dashboard' })
      return
    }
    if (key === 'meeting') {
      navigate({ name: 'serviceSimple', module: 'conference' })
      return
    }
    if (key === 'inspect') {
      navigate({ name: 'pda' })
      return
    }
    if (key === 'workorder') {
      navigate({ name: 'workorder', page: 'typeManagement' })
      return
    }
    if (key === 'energy') {
      navigate({ name: 'carbon', page: 'energy' })
      return
    }
    if (key === 'security') {
      navigate({ name: 'security', page: 'dashboard' })
      return
    }
    if (key === 'entrance') {
      navigate({ name: 'entranceGuard' })
      return
    }
    if (key === 'visitor') {
      navigate({ name: 'smartPass', module: 'visitor', page: 'dashboard' })
      return
    }
    if (key === 'device') {
      navigate({ name: 'security', page: 'device' })
    }
  }

  const freqItems = frequent.slice(freqPage * 7, freqPage * 7 + 7)
  const freqPages = Math.ceil(frequent.length / 7)

  const todoList = todoTab === 'all' ? todos : todos.filter((t) => t.type === todoTab)
  const elapsed = Math.floor((Date.now() - startRef.current) / 1000)

  const openTodo = (id: string, type: string) => {
    if (type === 'workorder') {
      navigate({ name: 'todoList', tab: 'workorder' })
      return
    }
    navigate({ name: 'todoDetail', id })
  }

  const newsEntries = [
    { title: newsData.featured.title, time: newsData.featured.time, summary: newsData.featured.summary },
    ...[0, 1, 2].flatMap(() =>
      newsData.list.map((n) => ({
        title: n.title,
        time: `${n.month.replace('.', '-')}-${n.day} 09:30`,
        summary: n.summary
      }))
    )
  ]
  const shownNews = newsEntries.filter((n) => !query || n.title.includes(query) || n.summary.includes(query))

  return (
    <div className="home17">
      <header className="topbar" ref={topRef}>
        <div className="brand" onClick={() => notify('已返回首页')}>
          <img className="brand__logo" src="logo-home17.png" alt="SUNWODA 欣旺达" />
          <i className="brand__divide" />
          <h1 className="brand__title">智慧园区综合管理平台</h1>
        </div>

        <button className="home-btn" title="首页" onClick={() => notify('已返回首页')}>
          <House size={19} strokeWidth={2} />
        </button>

        <nav className="nav">
          {appCategories.map((c) => (
            <button
              key={c.id}
              className={`nav__item${c.id === 'biz' ? ' is-active' : ''}`}
              onClick={() => {
                const hash =
                  c.id === 'biz'
                    ? '#/hardware/dashboard'
                    : c.id === 'iot'
                      ? '#/iot/workplace'
                      : c.id === 'screen'
                        ? '#/screen'
                        : '#/asset'
                window.open(`${window.location.origin}${window.location.pathname}${hash}`, '_blank', 'noopener')
              }}
            >
              {c.name}
            </button>
          ))}
        </nav>

        <div className="topbar__right">
          <div className="park-wrap">
            <span className="park-select__label">当前园区：</span>
            <div className="park-select" onClick={() => setParkOpen((v) => !v)}>
              <span>{park}</span>
              <ChevronDown size={13} />
              {parkOpen && (
                <div className="tb-menu" onClick={(e) => e.stopPropagation()}>
                  {['总部智慧园区', '石龙仔园区', '龙华园区', '惠州博罗园区', '南京溧水园区'].map((p) => (
                    <button
                      key={p}
                      onClick={() => {
                        setPark(p)
                        setParkOpen(false)
                        notify(`已切换到「${p}」`)
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
          <span className="tb-date">2026年11月27日</span>
          <span className="tb-week">星期五</span>
          <span className="tb-lunar">农历十九</span>
          <button className="tb-alert" title="预警信息" onClick={() => setAlertOpen(true)}>
            <img className="tb-alert__ico" src="alert-icon.png" alt="预警信息" />
          </button>
          <div className="user" onClick={() => setUserOpen((v) => !v)}>
            <span className="avatar">管</span>
            <span className="user__name">管理员</span>
            <ChevronDown size={13} />
            {userOpen && (
              <div className="tb-menu tb-menu--user" onClick={(e) => e.stopPropagation()}>
                <div className="tb-menu__role">超级管理员</div>
                <button
                  onClick={() => {
                    setUserOpen(false)
                    setProfileOpen(true)
                  }}
                >
                  个人基本信息
                </button>
                <button
                  onClick={() => {
                    setUserOpen(false)
                    setParksOpen(true)
                  }}
                >
                  我的园区信息
                </button>
                <button
                  onClick={() => {
                    setUserOpen(false)
                    navigate({ name: 'parkAdmin' })
                  }}
                >
                  园区管理入口
                </button>
                <button
                  onClick={() => {
                    setUserOpen(false)
                    navigate({ name: 'login' })
                  }}
                >
                  退出登录
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="layout">
        <section className="home-banner" data-v174="1">
          <svg
            className="hb-art"
            viewBox="0 0 300 128"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: heroArtInner }}
          />
          {heroes.map((s, i) => (
            <div className={`hb-slide${i === hero ? ' is-active' : ''}`} data-i={i} key={s.brand}>
              <span className="hb-slide__kicker">{s.kicker}</span>
              <span className="hb-slide__hello">{s.hello}</span>
              <span className="hb-slide__brand">{s.brand}</span>
              <span className="hb-slide__desc">{s.desc}</span>
            </div>
          ))}
          <div className="hb-dots">
            {heroes.map((s, i) => (
              <button
                key={s.brand}
                className={`hb-dot${i === hero ? ' is-active' : ''}`}
                aria-label={`第${i + 1}屏`}
                onClick={() => setHero(i)}
              />
            ))}
          </div>
          <button className="hb-nav hb-nav--prev" aria-label="上一屏" onClick={() => setHero((h) => (h + heroes.length - 1) % heroes.length)}>
            <ChevronLeft size={18} />
          </button>
          <button className="hb-nav hb-nav--next" aria-label="下一屏" onClick={() => setHero((h) => (h + 1) % heroes.length)}>
            <ChevronRight size={18} />
          </button>
        </section>

        <section className="panel frequent-panel has-freq-nav" data-freq-nav="1">
          <header className="panel-head">
            <h2 className="panel-title">常用应用</h2>
          </header>
          <div className="frequent-grid">
            {freqItems.map((f) => {
              const Icon = f.icon
              return (
                <button className="frequent-item" title={f.name} key={f.key} onClick={() => openFrequent(f.key)}>
                  <span className={`frequent-item__ico ico-${f.tone}`}>
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <span className="frequent-item__name">{f.name}</span>
                </button>
              )
            })}
          </div>
          <button
            className="freq-nav freq-nav--prev"
            aria-label="向左查看更多应用"
            disabled={freqPage === 0}
            onClick={() => setFreqPage((p) => Math.max(0, p - 1))}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            className="freq-nav freq-nav--next"
            aria-label="向右查看更多应用"
            disabled={freqPage >= freqPages - 1}
            onClick={() => setFreqPage((p) => Math.min(freqPages - 1, p + 1))}
          >
            <ChevronRight size={18} />
          </button>
        </section>

        <section className="panel apps-panel">
          <header className="panel-head">
            <h2 className="panel-title">我的应用</h2>
            <div className="panel-extra">
              <button className="apps-add" title="管理我的应用" onClick={() => setConfigOpen(true)}>
                <Settings2 size={14} strokeWidth={1.9} />
                <span>管理</span>
              </button>
            </div>
          </header>
          <div className="apps-body">
            <div className="cat-tabs">
              {appCategories.map((c) => (
                <button
                  key={c.id}
                  className={`cat-tab${cat === c.id ? ' is-active' : ''}`}
                  onClick={() => switchCat(c.id)}
                >
                  <span>{c.name}</span>
                </button>
              ))}
            </div>
            <div className="apps-stage">
              <div className="apps-viewport">
                <div className="apps-track">
                  <div className="apps-page apps-page--grid">
                    {groups.map((g) => (
                      <AppGroupView key={g.id} group={g} onOpen={openApp} />
                    ))}
                    {groups.length === 0 && <div className="todo-empty">暂未选择应用，点击右上角「管理」添加</div>}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="panel news-panel">
          <header className="panel-head">
            <h2 className="panel-title">动态信息</h2>
            <div className="panel-extra">
              <span className="news-new">NEW</span>
              <button className="panel-more" onClick={() => setNewsListOpen(true)}>
                更多
              </button>
            </div>
          </header>
          <div className="news-body">
            <article className="news-feature" onClick={() => setNewsDetail(newsEntries[0])}>
              <img className="news-feature__bg" src="news-building.jpg" alt={newsEntries[0].title} />
              <span className="news-feature__shade" />
              <div className="news-feature__overlay">
                <span className="news-feature__tag">园区要闻</span>
                <h3>{newsEntries[0].title}</h3>
                <p>{newsEntries[0].summary}</p>
                <span className="news-feature__time">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  {newsEntries[0].time}
                </span>
              </div>
            </article>
            <div className="news-list">
              {newsEntries.slice(1, 4).map((n, i) => (
                <button className="news-item" key={i} onClick={() => setNewsDetail(n)}>
                  <span className="news-item__date">
                    <b>{newsData.list[i % 3].day}</b>
                    <i>{newsData.list[i % 3].month}</i>
                  </span>
                  <span className="news-item__main">
                    <h4>{n.title}</h4>
                    <p>{n.summary}</p>
                  </span>
                  <ChevronRight className="news-item__arrow" size={16} />
                </button>
              ))}
            </div>
          </div>
        </section>

        <section className="panel stats-panel">
          <header className="panel-head">
            <h2 className="panel-title">今日个人待办事项统计</h2>
          </header>
          <div className="stats-body">
            {[
              { id: 'alert', label: '告警待办', total: 6, done: 2, pct: 30 },
              { id: 'workorder', label: '工单待办', total: 8, done: 3, pct: 31 },
              { id: 'audit', label: '审核待办', total: 4, done: 1, pct: 35 }
            ].map((s, i) => (
              <div className="stat-cell" key={s.id}>
                <Ring value={s.pct} index={i} />
                <div
                  className="stat-cell__nums"
                  title="查看对应待办列表"
                  onClick={() => navigate({ name: 'todoList', tab: s.id as 'alert' | 'workorder' | 'audit' })}
                >
                  <span>{s.label}</span>
                  <b className="is-blue">{s.total}</b>
                  <i>已办</i>
                  <b className="is-green">{s.done}</b>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="panel dept-panel">
          <header className="panel-head">
            <h2 className="panel-title">部门工作情况分析</h2>
            <div className="panel-extra">
              <div className="da-periods" role="tablist" aria-label="统计周期">
                {deptPeriods.map((p) => (
                  <button
                    key={p}
                    role="tab"
                    aria-selected={deptPeriod === p}
                    className={`da-periods__item${deptPeriod === p ? ' is-active' : ''}`}
                    onClick={() => setDeptPeriod(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </header>
          <div className="da-body">
            {deptData[deptPeriod].map((group) => (
              <div className="da-group" key={group.title}>
                <div className="da-group__head">
                  <span className="da-group__title">{group.title}</span>
                  <b className="da-group__total">{group.total}</b>
                </div>
                <ul className="da-bars">
                  {group.bars.map(([label, value, pct, color]) => (
                    <li className="da-bar" key={label}>
                      <div className="da-bar__top">
                        <span className="da-bar__label">{label}</span>
                        <span className="da-bar__value">
                          <b>{value}</b>
                          <i>（{pct}）</i>
                        </span>
                      </div>
                      <span className="da-bar__track">
                        <i className="da-bar__fill" style={{ width: pct, background: color }} />
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section className="panel todo-panel">
          <header className="panel-head">
            <h2 className="panel-title">我的待办</h2>
            <div className="panel-extra">
              <button className="panel-more" onClick={() => navigate({ name: 'todoList', tab: 'all' })}>
                更多
              </button>
            </div>
          </header>
          <div className="tabs">
            {todoTabs.map((t) => (
              <button
                key={t.id}
                className={`tabs__item${todoTab === t.id ? ' is-active' : ''}`}
                onClick={() => setTodoTab(t.id)}
              >
                {t.label}
                <span className="tabs__count">({t.count})</span>
              </button>
            ))}
          </div>
          <div className="todo-list scroll-y">
            {todoList.length === 0 && <div className="todo-empty">暂无待办事项</div>}
            {todoList.map((t) => {
              const remain = (t.remainSeconds ?? 0) - elapsed
              return (
                <button className="todo-item" key={t.id} onClick={() => openTodo(t.id, t.type)}>
                  <span className="todo-item__row">
                    <em className={`pill ${t.level === '紧急' ? 'pill--red' : t.level === '重要' ? 'pill--warn' : 'pill--gray'}`}>
                      {t.level}
                    </em>
                    <h4>{t.title}</h4>
                    <i className="pill pill--blue">{t.status}</i>
                  </span>
                  <span className="todo-item__meta">
                    <span>
                      {t.timeLabel} {t.time}
                    </span>
                    <span>处置时限 {t.limit}</span>
                    <span className={remain > 0 ? 'is-danger' : 'is-over'}>还剩 {fmt(remain)}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </section>
      </main>

      {configOpen && (
        <AppsConfig
          selection={selection}
          onClose={() => setConfigOpen(false)}
          onConfirm={(next) => {
            setSelection(next)
            setConfigOpen(false)
            notify('应用配置已更新，已同步至首页')
          }}
        />
      )}
      {alertOpen && <AlertView open onClose={() => setAlertOpen(false)} />}
      {profileOpen && <ProfileModal onClose={() => setProfileOpen(false)} />}
      {parksOpen && <ParkInfoModal onClose={() => setParksOpen(false)} />}

      {newsDetail &&
        createPortal(
          <div className="home17 home17-portal">
            <div className="hv-mask" onClick={() => setNewsDetail(null)}>
              <div className="hv-dialog" onClick={(e) => e.stopPropagation()}>
                <header className="hv-dialog__head">
                  <h3>详情</h3>
                  <button onClick={() => setNewsDetail(null)}>关闭</button>
                </header>
                <div className="hv-dialog__body">
                  <h2>{newsDetail.title}</h2>
                  <p className="hv-dialog__time">时间：{newsDetail.time}</p>
                  <p>{newsDetail.summary}</p>
                  <p>
                    近年来，园区持续围绕安全运营、能源低碳、通行服务等场景推进数字化建设，通过统一数据底座与智能分析能力，实现事件快速发现、联动处置与闭环追踪。
                  </p>
                  <p>
                    后续平台将进一步整合物联感知设备与业务系统，完善运营指标体系，为园区管理者提供更及时、更全面的决策依据。
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}

      {newsListOpen &&
        createPortal(
          <div className="home17 home17-portal">
            <div className="hv-mask" onClick={() => setNewsListOpen(false)}>
              <div className="hv-dialog" onClick={(e) => e.stopPropagation()}>
                <header className="hv-dialog__head">
                  <h3>园区资讯动态</h3>
                  <button onClick={() => setNewsListOpen(false)}>关闭</button>
                </header>
                <div className="hv-dialog__body">
                  <div className="hv-search">
                    <input
                      value={keyword}
                      placeholder="请输入关键字"
                      onChange={(e) => setKeyword(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && setQuery(keyword.trim())}
                    />
                    <button className="panel-more" onClick={() => setQuery(keyword.trim())}>
                      查询
                    </button>
                    <button
                      className="panel-more"
                      onClick={() => {
                        setKeyword('')
                        setQuery('')
                      }}
                    >
                      重置
                    </button>
                  </div>
                  <div className="hv-news-list">
                    {shownNews.map((n, i) => (
                      <button
                        className="hv-news-row"
                        key={i}
                        onClick={() => {
                          setNewsDetail(n)
                          setNewsListOpen(false)
                        }}
                      >
                        <img src="news-building.jpg" alt={n.title} />
                        <span>
                          <b>{n.title}</b>
                          <p>{n.summary}</p>
                        </span>
                        <em>{n.time}</em>
                      </button>
                    ))}
                    {shownNews.length === 0 && <div className="todo-empty">未找到相关资讯</div>}
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}

function AppGroupView({ group, onOpen }: { group: AppGroup; onOpen: (a: AppItem) => void }) {
  return (
    <div className="app-group">
      <span className={`app-group__label tone-${group.tone}`}>{group.title}</span>
      <div className="app-group__grid">
        {group.apps.map((app) => {
          const Icon = iconMap[app.icon] ?? LayoutGrid
          return (
            <button className="app-item" title={app.name} key={app.id} onClick={() => onOpen(app)}>
              {app.flat ? (
                <span className="app-item__flat">
                  <Icon size={30} strokeWidth={1.7} />
                </span>
              ) : (
                <span className={`app-item__ico ico-${app.tone ?? 'blue'}`}>
                  <Icon size={25} strokeWidth={1.9} />
                </span>
              )}
              <span className="app-item__name">{app.name}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

