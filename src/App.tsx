import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent, ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Headset,
  Maximize2,
  Moon,
  Sun,
  Scissors,
  Send,
  ShieldCheck,
  Sparkles,
  X as XIcon,
} from 'lucide-react'
import { aiVideo, clips, links, proofs } from './data'
import type { Category } from './data'

/* ---------- Ambient background with pointer parallax ---------- */
function Ambient() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const root = document.documentElement
    const onMove = (e: PointerEvent) => {
      root.style.setProperty('--px', ((e.clientX / window.innerWidth) * 2 - 1).toFixed(3))
      root.style.setProperty('--py', ((e.clientY / window.innerHeight) * 2 - 1).toFixed(3))
    }
    const onSheen = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.('.glass') as HTMLElement | null
      if (!el) return
      const r = el.getBoundingClientRect()
      el.style.setProperty('--mx', `${e.clientX - r.left}px`)
      el.style.setProperty('--my', `${e.clientY - r.top}px`)
      el.style.setProperty('--sheen', '1')
    }
    const onOut = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.('.glass') as HTMLElement | null
      const to = e.relatedTarget as Node | null
      if (el && (!to || !el.contains(to))) el.style.setProperty('--sheen', '0')
    }
    if (fine) {
      if (!reduce) window.addEventListener('pointermove', onMove, { passive: true })
      window.addEventListener('pointermove', onSheen, { passive: true })
      window.addEventListener('pointerout', onOut, { passive: true })
    }
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointermove', onSheen)
      window.removeEventListener('pointerout', onOut)
    }
  }, [])
  return (
    <div className="ambient" aria-hidden="true">
      <div className="orb orb-rose"><i /></div>
      <div className="orb orb-ivory"><i /></div>
      <div className="orb orb-slate"><i /></div>
      <div className="orb orb-sky"><i /></div>
      <div className="orb orb-blush"><i /></div>
    </div>
  )
}

/* ---------- Discord copy with toast ---------- */
function useCopyDiscord() {
  const [toast, setToast] = useState<string | null>(null)
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  const copy = useCallback(async () => {
    let ok = false
    try {
      await navigator.clipboard.writeText(links.discord)
      ok = true
    } catch {
      const ta = document.createElement('textarea')
      ta.value = links.discord
      ta.style.position = 'fixed'
      ta.style.opacity = '0'
      document.body.appendChild(ta)
      ta.select()
      try { ok = document.execCommand('copy') } catch { ok = false }
      ta.remove()
    }
    setCopied(ok)
    setToast(ok ? `Discord username copied: ${links.discord}` : `Copy failed. Discord: ${links.discord}`)
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => { setToast(null); setCopied(false) }, 2600)
  }, [])
  return { copy, copied, toast }
}

function BrandName() {
  return <>MASH <span className="bar">|</span> Studio</>
}

/* ---------- Navigation ---------- */
const sections = [
  { id: 'overview', label: 'Overview' },
  { id: 'services', label: 'Services' },
  { id: 'proof', label: 'Proof of Work' },
  { id: 'connect', label: 'Connect' },
] as const

function useActiveSection() {
  const [active, setActive] = useState<string>('overview')
  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter(Boolean) as HTMLElement[]
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35
      let current = els[0]?.id ?? 'overview'
      for (const el of els) if (el.offsetTop <= y) current = el.id
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = 'connect'
      setActive(current)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
  return active
}

function NavLinks({ active, group }: { active: string; group: string }) {
  return (
    <>
      {sections.map((s) => (
        <a key={s.id} href={`#${s.id}`} className="nav-link" aria-current={active === s.id ? 'true' : undefined}>
          {active === s.id && (
            <motion.span
              layoutId={`nav-indicator-${group}`}
              className="nav-indicator"
              transition={{ type: 'spring', duration: 0.4, bounce: 0 }}
            />
          )}
          <span>{s.label}</span>
        </a>
      ))}
    </>
  )
}

/* ---------- Theme toggle (persisted in localStorage as "mash-theme") ---------- */
type Theme = 'dark' | 'light'

function applyTheme(t: Theme) {
  const d = document.documentElement
  d.setAttribute('data-theme', t)
  d.style.colorScheme = t
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', t === 'light' ? '#f4f5f8' : '#06080d')
  try { localStorage.setItem('mash-theme', t) } catch { /* storage unavailable */ }
}

function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== 'undefined' && document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
  )
  const next: Theme = theme === 'light' ? 'dark' : 'light'
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => { applyTheme(next); setTheme(next) }}
      aria-label={next === 'light' ? 'Switch to light mode' : 'Switch to dark mode'}
      title={next === 'light' ? 'Light mode' : 'Dark mode'}
    >
      <span className="theme-icons" aria-hidden="true">
        <Sun className="theme-sun" size={15} strokeWidth={1.8} />
        <Moon className="theme-moon" size={15} strokeWidth={1.8} />
      </span>
    </button>
  )
}

function Nav({ active }: { active: string }) {
  return (
    <>
      <nav className="nav-top glass glass-heavy" aria-label="Primary">
        <a className="nav-brand" href="#overview">
          <img src="/assets/pfp.png" alt="" width={32} height={32} />
          <span><BrandName /></span>
        </a>
        <div className="nav-links"><NavLinks active={active} group="top" /></div>
        <a className="btn btn-primary nav-cta" href="#connect">Work with MASH</a>
        <ThemeToggle />
      </nav>
      <nav className="nav-bottom glass glass-heavy" aria-label="Sections">
        <NavLinks active={active} group="bottom" />
      </nav>
    </>
  )
}

/* ---------- Hero ---------- */
function Hero({ onCopy, copied }: { onCopy: () => void; copied: boolean }) {
  return (
    <section id="overview" className="hero" aria-labelledby="hero-title">
      <div className="wrap">
        <div className="studio-card glass glass-heavy enter" style={{ ['--d' as string]: '0ms' }}>
          <div className="studio-banner">
            <picture>
              <source srcSet="/assets/banner.webp" type="image/webp" />
              <img
                src="/assets/banner.jpg"
                alt="MASH | Studio banner: Mash from Mashle, with a scar under his eye, throwing a huge punch"
                width={1500}
                height={500}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
          <div className="studio-body">
            <div className="studio-avatar">
              <div className="portrait-glow" aria-hidden="true" />
              <div className="portrait-bezel glass glass-heavy">
                <img src="/assets/pfp.png" alt="MASH | Studio profile picture, a cartoon character with black hair on a cream background" width={400} height={400} />
              </div>
            </div>
            <div className="studio-copy">
              <div className="studio-title-row">
                <h1 id="hero-title"><BrandName /></h1>
                <div className="status-pill glass">
                  <span className="dot" aria-hidden="true" />
                  Open for new clients
                </div>
              </div>
              <p className="hero-role">AI Video Creation &amp; Clipping</p>
              <p className="hero-lines">
                <span>Ideas <span className="arrow">→</span> cinematic videos.</span>
                <span>Long content <span className="arrow">→</span> viral clips.</span>
              </p>
              <p className="hero-support">
                Backed by 3+ years of customer support experience. Every client message is answered by MASH directly.
              </p>
            </div>
            <div className="hero-actions">
              <a className="btn btn-primary" href={links.x} target="_blank" rel="noopener noreferrer">
                <XLogo /> DM on X
              </a>
              <a className="btn btn-glass glass" href={links.telegram} target="_blank" rel="noopener noreferrer">
                <Send size={17} strokeWidth={1.8} aria-hidden="true" /> Telegram
              </a>
              <button type="button" className="btn btn-glass glass" onClick={onCopy} aria-label={'Copy Discord username ' + links.discord}>
                <CopyIcon copied={copied} /> Discord
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}


function XLogo() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}
function DiscordLogo({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.54 4.34A18.3 18.3 0 0 0 14.98 3l-.57 1.16a16.9 16.9 0 0 0-4.82 0L9.02 3a18.2 18.2 0 0 0-4.57 1.35C1.56 8.6.78 12.75 1.17 16.84a18.4 18.4 0 0 0 5.6 2.8l1.14-1.83c-.62-.23-1.22-.51-1.78-.84l.44-.34a13.1 13.1 0 0 0 10.86 0l.44.34c-.57.33-1.16.61-1.79.84l1.14 1.83a18.3 18.3 0 0 0 5.6-2.8c.46-4.74-.78-8.85-3.28-12.5ZM8.68 14.4c-1.07 0-1.95-.97-1.95-2.16s.86-2.16 1.95-2.16c1.1 0 1.97.98 1.95 2.16 0 1.19-.86 2.16-1.95 2.16Zm6.64 0c-1.07 0-1.95-.97-1.95-2.16s.86-2.16 1.95-2.16c1.1 0 1.97.98 1.95 2.16 0 1.19-.85 2.16-1.95 2.16Z" />
    </svg>
  )
}

function CopyIcon({ copied }: { copied: boolean }) {
  return (
    <span className="icon-swap" aria-hidden="true">
      <Copy size={17} strokeWidth={1.8} className={copied ? 'off-state' : ''} />
      <Check size={17} strokeWidth={2} className={copied ? '' : 'off-state'} />
    </span>
  )
}

/* ---------- Overview strip ---------- */
function Strip() {
  const items = [
    { k: 'AI Video Creation', v: 'Ideas → cinematic videos', p: 'Concepts and scripts turned into finished videos and creative angles.' },
    { k: 'Clipping', v: 'Long content → viral clips', p: 'Episodes and long videos cut for TikTok, Instagram Reels, YouTube Shorts and X.' },
    { k: 'Customer Support', v: '3+ years of experience', p: 'Inquiries, complaints and product questions across Discord, Telegram and email.' },
  ]
  return (
    <div className="wrap">
      <div className="strip">
        {items.map((it) => (
          <div key={it.k} className="strip-item glass">
            <div className="k">{it.k}</div>
            <div className="v">{it.v}</div>
            <p>{it.p}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ---------- Services ---------- */
interface Service {
  id: string
  num: string
  name: string
  short: string
  icon: ReactNode
  desc: string
  deliverLabel: string
  deliver: string[]
  stepsLabel: string
  steps: string[]
  price?: { big: string; rest: string }
}

const services: Service[] = [
  {
    id: 'ai-video',
    num: '01',
    name: 'AI Video Creation',
    short: 'Ideas → cinematic videos',
    icon: <Sparkles size={24} strokeWidth={1.8} aria-hidden="true" />,
    desc: 'Concepts and scripts turned into cinematic videos and creative angles for brands, creators and launches.',
    deliverLabel: 'What you get',
    deliver: ['Cinematic AI videos', 'Creative angles to test', 'Videos for brands, creators and launches'],
    stepsLabel: 'Good for',
    steps: ['Brands', 'Creators', 'Launches'],
  },
  {
    id: 'clipping',
    num: '02',
    name: 'Podcast & Content Clipping',
    short: 'Long content → viral clips',
    icon: <Scissors size={24} strokeWidth={1.8} aria-hidden="true" />,
    desc: 'Long-form episodes and videos cut into short-form clips for TikTok, Instagram Reels, YouTube Shorts and X.',
    deliverLabel: 'Platforms',
    deliver: ['TikTok', 'Instagram Reels', 'YouTube Shorts', 'X'],
    stepsLabel: 'How a podcast project starts',
    steps: ['Ask for clips from your episodes.', 'Review editing samples and pick a style.', 'Start with one episode.'],
    price: { big: '$25', rest: 'per episode with 5 clips' },
  },
  {
    id: 'support',
    num: '03',
    name: 'Customer Support',
    short: '3+ years of experience',
    icon: <Headset size={24} strokeWidth={1.8} aria-hidden="true" />,
    desc: '3+ years of hands-on support across Discord, Telegram and email.',
    deliverLabel: 'What MASH handles',
    deliver: ['Managing incoming inquiries', 'Basic complaints', 'Product information', 'Escalations to your team'],
    stepsLabel: 'With an angry customer',
    steps: ['Acknowledge their frustration and listen.', 'Stay calm and work toward a practical resolution.', 'Escalate for approval instead of promising what cannot be kept.'],
  },
]

function Services() {
  const [sel, setSel] = useState(0)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: React.KeyboardEvent) => {
    let next = sel
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') next = (sel + 1) % services.length
    else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') next = (sel - 1 + services.length) % services.length
    else if (e.key === 'Home') next = 0
    else if (e.key === 'End') next = services.length - 1
    else return
    e.preventDefault()
    setSel(next)
    tabs.current[next]?.focus()
  }
  const s = services[sel]
  return (
    <section id="services" className="section" aria-labelledby="services-title">
      <div className="wrap">
        <span className="eyebrow">Services</span>
        <h2 id="services-title" className="h2">Three ways to work with MASH</h2>
        <p className="lead">Pick a service to see what it covers and how a project starts.</p>
        <div className="services">
          <div className="svc-list" role="tablist" aria-label="Services" aria-orientation="vertical" onKeyDown={onKey}>
            {services.map((sv, i) => (
              <button
                key={sv.id}
                ref={(el) => { tabs.current[i] = el }}
                role="tab"
                type="button"
                id={`tab-${sv.id}`}
                aria-selected={sel === i}
                aria-controls="service-panel"
                tabIndex={sel === i ? 0 : -1}
                className="svc-tab glass"
                onClick={() => setSel(i)}
              >
                {sel === i && (
                  <motion.span layoutId="svc-active" className="svc-active" transition={{ type: 'spring', duration: 0.4, bounce: 0 }} />
                )}
                <span className="num">{sv.num}</span>
                <span>
                  <span className="t">{sv.name}</span>
                  <span className="s">{sv.short}</span>
                </span>
                <ChevronRight className="chev" size={18} strokeWidth={1.8} aria-hidden="true" />
              </button>
            ))}
          </div>
          <div id="service-panel" role="tabpanel" aria-labelledby={`tab-${s.id}`} className="svc-panel glass" tabIndex={0}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
              >
                <div className="svc-icon">{s.icon}</div>
                <h3>{s.name}</h3>
                <p className="desc">{s.desc}</p>
                <div className="svc-sub">{s.deliverLabel}</div>
                <ul className="chips">{s.deliver.map((d) => <li key={d} className="chip">{d}</li>)}</ul>
                <div className="svc-sub">{s.stepsLabel}</div>
                {s.stepsLabel === 'Good for' ? (
                  <ul className="chips">{s.steps.map((st) => <li key={st} className="chip">{st}</li>)}</ul>
                ) : (
                  <ol className="steps">{s.steps.map((st) => <li key={st}>{st}</li>)}</ol>
                )}
                {s.price && (
                  <div className="price"><b>{s.price.big}</b><span>{s.price.rest}</span></div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- Proof of work ---------- */
type Filter = 'all' | Category
const filters: { id: Filter; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'clipping', label: 'Podcast Clipping' },
  { id: 'support', label: 'Customer Support' },
]

/* Pause every other video on the page when one starts playing */
function useSinglePlayback() {
  useEffect(() => {
    const onPlay = (e: Event) => {
      const target = e.target
      if (!(target instanceof HTMLVideoElement)) return
      document.querySelectorAll('video').forEach((v) => {
        if (v !== target && !v.paused) v.pause()
      })
    }
    document.addEventListener('play', onPlay, true)
    return () => document.removeEventListener('play', onPlay, true)
  }, [])
}

/* ---------- AI Video showcase ---------- */
function AiVideoShowcase() {
  return (
    <div className="ai-video" aria-labelledby="ai-video-title">
      <div className="sub-head">
        <h3 id="ai-video-title" className="h3">AI Video</h3>
        <span className="sub-rule" aria-hidden="true" />
      </div>
      <motion.article
        className="cinema glass"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.5, ease: [0.2, 0, 0, 1] }}
      >
        <div className="cinema-glow" aria-hidden="true" />
        <div className="cinema-frame">
          <video
            controls
            playsInline
            preload="metadata"
            poster={aiVideo.poster}
            width={1280}
            height={548}
            aria-label={'AI video: ' + aiVideo.title}
          >
            <source src={aiVideo.src} type="video/mp4" />
          </video>
          <span className="clip-duration" aria-hidden="true">{aiVideo.duration}</span>
        </div>
        <div className="cinema-meta">
          <div className="cinema-text">
            <span className="badge badge-ai">{aiVideo.badge}</span>
            <h4>{aiVideo.title}</h4>
          </div>
          <p>{aiVideo.summary}</p>
        </div>
      </motion.article>
    </div>
  )
}

/* ---------- Client clips ---------- */
function ClientClips() {
  const refs = useRef<(HTMLVideoElement | null)[]>([])
  const onPlay = (i: number) => {
    refs.current.forEach((v, j) => {
      if (v && j !== i && !v.paused) v.pause()
    })
  }
  return (
    <div className="clips" aria-labelledby="clips-title">
      <div className="sub-head">
        <h3 id="clips-title" className="h3">Client clips</h3>
        <span className="sub-rule" aria-hidden="true" />
      </div>
      <p className="clips-lead">A few of the clips MASH made for a client, posted on X.</p>
      <div className="clip-grid">
        {clips.map((c, i) => (
          <motion.article
            key={c.id}
            className="clip-card glass"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: i * 0.08, ease: [0.2, 0, 0, 1] }}
          >
            <div className="clip-frame">
              <video
                ref={(el) => {
                  refs.current[i] = el
                }}
                controls
                playsInline
                preload="metadata"
                poster={c.poster}
                width={1280}
                height={720}
                aria-label={'Client clip: ' + c.title}
                onPlay={() => onPlay(i)}
              >
                <source src={c.src} type="video/mp4" />
              </video>
              <span className="clip-duration" aria-hidden="true">{c.duration}</span>
            </div>
            <div className="clip-meta">
              <div className="clip-text">
                <span className="badge badge-clip">{c.badge}</span>
                <h4>{c.title}</h4>
                <p>{c.summary}</p>
              </div>
              <a className="clip-x glass" href={c.post} target="_blank" rel="noopener noreferrer" aria-label={'View "' + c.title + '" on X (opens in a new tab)'}>
                <XLogo /> View on X <ArrowUpRight size={14} strokeWidth={1.9} aria-hidden="true" />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  )
}

function ProofSection({ onOpen }: { onOpen: (index: number, list: number[], trigger: HTMLElement) => void }) {
  const [filter, setFilter] = useState<Filter>('all')
  const visible = proofs.map((p, i) => ({ p, i })).filter(({ p }) => filter === 'all' || p.category === filter)
  const list = visible.map(({ i }) => i)
  const count = (f: Filter) => proofs.filter((p) => f === 'all' || p.category === f).length
  return (
    <section id="proof" className="section" aria-labelledby="proof-title">
      <div className="wrap">
        <span className="eyebrow">Proof of Work</span>
        <h2 id="proof-title" className="h2">Work made for clients</h2>
        <AiVideoShowcase />
        <ClientClips />
        <div className="proof-divider" aria-hidden="true" />
        <div className="sub-head">
        <h3 id="conversations-title" className="h3">Real conversations with clients</h3>
        <span className="sub-rule" aria-hidden="true" />
      </div>
        <p className="lead">Screenshots of client chats, from the first inquiry to a check-in after a month. Open any one to read every message.</p>
        <div className="proof-tools">
          <p className="disclaimer glass"><ShieldCheck size={16} strokeWidth={1.9} aria-hidden="true" /> Real client conversations. Names are changed for privacy.</p>
          <div className="seg glass" role="group" aria-label="Filter conversations">
            {filters.map((f) => (
              <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}>
                {filter === f.id && (
                  <motion.span layoutId="seg-active" className="nav-indicator" transition={{ type: 'spring', duration: 0.4, bounce: 0 }} />
                )}
                <span style={{ position: 'relative' }}>{f.label} <span className="count">({count(f.id)})</span></span>
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" role="status">{visible.length} conversations shown</p>
        <div className="proof-grid">
          <AnimatePresence mode="popLayout" initial={false}>
            {visible.map(({ p, i }) => (
              <motion.button
                layout
                key={p.id}
                type="button"
                className="proof-card glass lift"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22, ease: [0.2, 0, 0, 1] }}
                onClick={(e: React.MouseEvent<HTMLButtonElement>) => onOpen(i, list, e.currentTarget)}
                aria-label={`Open conversation: ${p.title}`}
              >
                <div className="proof-thumb">
                  <img src={p.src} alt={p.alt} width={p.width} height={p.height} decoding="async" />
                  <span className="proof-open" aria-hidden="true"><Maximize2 size={12} strokeWidth={2} /> View full chat</span>
                </div>
                <div className="proof-meta">
                  <span className={`badge ${p.category === 'clipping' ? 'badge-clip' : 'badge-support'}`}>{p.badge}</span>
                  <h3>{p.title}</h3>
                  <p>{p.summary}</p>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ---------- Lightbox ---------- */
interface LightboxState { index: number; list: number[] }

function Lightbox({ state, onClose, onNav }: { state: LightboxState | null; onClose: () => void; onNav: (dir: 1 | -1) => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const touchX = useRef<number | null>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (state && !d.open) {
      d.showModal()
      document.documentElement.style.overflow = 'hidden'
    } else if (!state && d.open) {
      d.close()
    }
  }, [state])

  useEffect(() => {
    if (stage.current) stage.current.scrollTop = 0
  }, [state?.index])

  if (!state && !ref.current?.open) {
    // keep dialog mounted so close events work
  }
  const pos = state ? state.list.indexOf(state.index) : -1
  const p = state ? proofs[state.index] : null

  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-labelledby="lb-heading"
      onClose={() => { document.documentElement.style.overflow = ''; onClose() }}
      onCancel={(e) => { e.preventDefault(); ref.current?.close() }}
      onClick={(e) => { if (e.target === ref.current) ref.current?.close() }}
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); onNav(1) }
        if (e.key === 'ArrowLeft') { e.preventDefault(); onNav(-1) }
      }}
    >
      {p && state && (
        <div className="lb-shell glass glass-heavy">
          <div className="lb-bar">
            <div className="lb-title">
              <h2 id="lb-heading">{p.title}</h2>
              <p>{p.summary}</p>
            </div>
            <span className="lb-count" aria-live="polite">{pos + 1} / {state.list.length}</span>
            <button type="button" className="icon-btn" onClick={() => ref.current?.close()} aria-label="Close conversation">
              <XIcon size={19} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
          <p className="lb-disclaimer"><ShieldCheck size={14} strokeWidth={1.9} aria-hidden="true" /> Real client conversations. Names are changed for privacy.</p>
          <div
            className="lb-stage"
            ref={stage}
            onTouchStart={(e: ReactPointerEvent<HTMLDivElement> | React.TouchEvent) => { touchX.current = (e as React.TouchEvent).touches[0].clientX }}
            onTouchEnd={(e: React.TouchEvent) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              touchX.current = null
              if (Math.abs(dx) > 60) onNav(dx < 0 ? 1 : -1)
            }}
          >
            <button type="button" className="icon-btn lb-nav prev" onClick={() => onNav(-1)} aria-label="Previous conversation">
              <ChevronLeft size={22} strokeWidth={1.9} aria-hidden="true" />
            </button>
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={p.id}
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18, ease: [0.2, 0, 0, 1] }}
              />
            </AnimatePresence>
            <button type="button" className="icon-btn lb-nav next" onClick={() => onNav(1)} aria-label="Next conversation">
              <ChevronRight size={22} strokeWidth={1.9} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}

/* ---------- Connect ---------- */
function Connect({ onCopy, copied }: { onCopy: () => void; copied: boolean }) {
  return (
    <section id="connect" className="section" aria-labelledby="connect-title">
      <div className="wrap">
        <div className="connect-card glass glass-heavy">
          <div>
            <span className="eyebrow">Connect</span>
            <h2 id="connect-title" className="h2">Work with MASH</h2>
            <p className="lead">Send a DM on X or Telegram, or add MASH on Discord. Tell MASH what you need: AI videos, clips from your long content, or customer support.</p>
            <div className="hero-actions">
              <a className="btn btn-primary" href={links.x} target="_blank" rel="noopener noreferrer"><XLogo /> DM on X</a>
            </div>
          </div>
          <div className="contact-list">
            <a className="contact glass lift" href={links.x} target="_blank" rel="noopener noreferrer">
              <span className="ci"><XLogo /></span>
              <span><span className="cl">X</span><span className="cv">@mashmuscles</span></span>
              <span className="ca">Open <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" /></span>
            </a>
            <a className="contact glass lift" href={links.telegram} target="_blank" rel="noopener noreferrer">
              <span className="ci"><Send size={18} strokeWidth={1.8} aria-hidden="true" /></span>
              <span><span className="cl">Telegram</span><span className="cv">t.me/mashmuscles</span></span>
              <span className="ca">Open <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" /></span>
            </a>
            <button type="button" className="contact glass lift" onClick={onCopy} aria-label={`Copy Discord username ${links.discord}`}>
              <span className="ci"><DiscordLogo /></span>
              <span><span className="cl">Discord</span><span className="cv">{links.discord}</span></span>
              <span className="ca">{copied ? 'Copied' : 'Copy'} <CopyIcon copied={copied} /></span>
            </button>
          </div>
        </div>
        <footer className="footer">
          <span>© {new Date().getFullYear()} MASH | Studio</span>
          <a href={links.x} target="_blank" rel="noopener noreferrer">@mashmuscles</a>
        </footer>
      </div>
    </section>
  )
}

/* ---------- App ---------- */
export default function App() {
  useSinglePlayback()
  const active = useActiveSection()
  const { copy, copied, toast } = useCopyDiscord()
  const [lb, setLb] = useState<LightboxState | null>(null)
  const trigger = useRef<HTMLElement | null>(null)

  const open = (index: number, list: number[], t: HTMLElement) => {
    trigger.current = t
    setLb({ index, list })
  }
  const close = () => {
    setLb(null)
    trigger.current?.focus({ preventScroll: true })
  }
  const nav = (dir: 1 | -1) =>
    setLb((s) => {
      if (!s) return s
      const pos = s.list.indexOf(s.index)
      const next = (pos + dir + s.list.length) % s.list.length
      return { ...s, index: s.list[next] }
    })

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Ambient />
      <Nav active={active} />
      <main id="main">
        <Hero onCopy={copy} copied={copied} />
        <Strip />
        <Services />
        <ProofSection onOpen={open} />
        <Connect onCopy={copy} copied={copied} />
      </main>
      <Lightbox state={lb} onClose={close} onNav={nav} />
      <div className="sr-only" role="status">{toast ?? ''}</div>
      <AnimatePresence>
        {toast && (
          <motion.div
            className="toast glass glass-heavy"
            aria-hidden="true"
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.99 }}
            transition={{ duration: 0.25, ease: [0.2, 0, 0, 1] }}
          >
            <span className="ok"><Check size={18} strokeWidth={2.2} /></span>
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
