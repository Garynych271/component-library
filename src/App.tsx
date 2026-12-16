import { useEffect, useState, type FormEvent, type ReactNode } from 'react'
import { Badge, Button, Card, Input, Modal, Select } from './components'
import type { SelectOption } from './components'

type IconName = 'grid' | 'spark' | 'moon' | 'sun' | 'arrow' | 'check' | 'layers' | 'bolt' | 'chevron' | 'close'

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    spark: <path d="m12 2 1.8 6.2L20 10l-6.2 1.8L12 18l-1.8-6.2L4 10l6.2-1.8L12 2Z" />,
    moon: <path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5 8.5 8.5 0 1 0 20.5 14.5Z" />,
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></>,
    arrow: <path d="M4 12h16m-6-6 6 6-6 6" />,
    check: <path d="m5 12 4 4L19 6" />,
    layers: <><path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5" /></>,
    bolt: <path d="m13 2-9 12h7l-1 8 10-12h-7l1-8Z" />,
    chevron: <path d="m9 6 6 6-6 6" />,
    close: <path d="M5 5 19 19M19 5 5 19" />,
  }
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

const roles = [
  { value: 'designer', label: 'Product designer' },
  { value: 'developer', label: 'Frontend developer' },
  { value: 'manager', label: 'Product manager' },
] as const satisfies readonly SelectOption<'designer' | 'developer' | 'manager'>[]
type Role = (typeof roles)[number]['value']

const sections = [
  { id: 'buttons', label: 'Button', icon: 'bolt' },
  { id: 'inputs', label: 'Input', icon: 'grid' },
  { id: 'select', label: 'Select', icon: 'grid' },
  { id: 'badges', label: 'Badge', icon: 'spark' },
  { id: 'cards', label: 'Card', icon: 'layers' },
  { id: 'modal', label: 'Modal', icon: 'grid' },
] as const

function Heading({ id, eyebrow, title, description }: { id: string; eyebrow: string; title: string; description: string }) {
  return <div className="section-heading"><span>{eyebrow}</span><h2 id={id}>{title}</h2><p>{description}</p></div>
}

function Panel({ id, index, category, children, wide = false }: { id: string; index: string; category: string; children: ReactNode; wide?: boolean }) {
  return <section className={`component-panel ${wide ? 'component-panel--wide' : ''}`} aria-labelledby={id}><div className="panel-top"><span>{index} / 06</span><Badge>{category}</Badge></div>{children}</section>
}

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => localStorage.getItem('forma-theme') === 'dark' ? 'dark' : 'light')
  const [modalOpen, setModalOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [role, setRole] = useState<Role | ''>('')
  const [submitted, setSubmitted] = useState(false)
  const [saved, setSaved] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('forma-theme', theme)
  }, [theme])

  function simulateLoading() {
    setLoading(true)
    window.setTimeout(() => setLoading(false), 1500)
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
    setSaved(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && role !== '')
  }

  const emailError = submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'Enter a valid email address.' : undefined
  const roleError = submitted && !role ? 'Please choose a role.' : undefined

  return <div className="app-shell">
    <aside className="sidebar" aria-label="Sidebar">
      <a className="brand" href="#overview" aria-label="Forma UI home"><span className="brand__mark"><span /></span><span>forma<span className="brand__dot">.</span><small>UI LIBRARY</small></span></a>
      <nav aria-label="Components" className="sidebar__nav"><span className="sidebar__label">GETTING STARTED</span><a className="sidebar__link sidebar__link--active" href="#overview"><Icon name="grid" size={16} /> Overview</a><span className="sidebar__label sidebar__label--components">COMPONENTS <span>06</span></span>{sections.map((item) => <a className="sidebar__link" href={`#${item.id}`} key={item.id}><Icon name={item.icon} size={16} /> {item.label}<span className="sidebar__chevron"><Icon name="chevron" size={14} /></span></a>)}</nav>
      <div className="sidebar__bottom"><div className="sidebar__bottom-icon"><Icon name="spark" size={18} /></div><strong>Crafted for clarity</strong><p>Six thoughtful primitives for beautiful interfaces.</p><a href="#buttons">Explore components <Icon name="arrow" size={14} /></a></div>
      <div className="sidebar__version"><i /> Version 1.0.0 <span>React + TS</span></div>
    </aside>

    <div className="main-column"><header className="topbar"><div className="topbar__breadcrumb"><span>Library</span><Icon name="chevron" size={14} /><strong>Overview</strong></div><div className="topbar__actions"><span className="topbar__status"><i /> All systems ready</span><button className="theme-toggle" type="button" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')} aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}><Icon name={theme === 'light' ? 'moon' : 'sun'} size={18} /></button><span className="topbar__avatar" aria-hidden="true">F</span></div></header>

    <main className="content" id="overview">
      <div className="page-intro"><div className="page-intro__text"><div className="page-intro__crumb">DESIGN SYSTEM <span>/</span> COMPONENT LIBRARY</div><h1>Build with <em>intention.</em></h1><p>A refined collection of accessible React components. Designed to make the small details feel effortless.</p><div className="page-intro__actions"><a className="intro-link intro-link--primary" href="#buttons">Explore components <Icon name="arrow" size={16} /></a><a className="intro-link intro-link--secondary" href="#principles">Our approach <Icon name="arrow" size={15} /></a></div></div><div className="hero-art" aria-hidden="true"><div className="hero-art__orb hero-art__orb--back" /><div className="hero-art__orb hero-art__orb--front" /><div className="hero-art__card hero-art__card--top"><span className="hero-art__icon"><Icon name="spark" size={16} /></span><span><i /><i /></span></div><div className="hero-art__card hero-art__card--bottom"><i /><i /><i /><i /></div><div className="hero-art__cross">✳</div></div></div>

      <div className="metric-row" id="principles"><div className="metric"><span className="metric__icon metric__icon--purple"><Icon name="grid" size={19} /></span><div><strong>06</strong><small>Components</small></div></div><div className="metric"><span className="metric__icon metric__icon--green"><Icon name="check" size={19} /></span><div><strong>100%</strong><small>TypeScript typed</small></div></div><div className="metric"><span className="metric__icon metric__icon--blue"><Icon name="bolt" size={19} /></span><div><strong>AA</strong><small>Accessibility minded</small></div></div><div className="metric"><span className="metric__icon metric__icon--orange"><Icon name="layers" size={19} /></span><div><strong>02</strong><small>Color themes</small></div></div></div>

      <div className="catalog-heading"><div><span>THE COLLECTION</span><h2>Components, composed.</h2><p>Practical building blocks, consistent in every state.</p></div><Badge variant="primary" dot>v1.0 release</Badge></div>

      <div className="component-grid">
        <Panel id="buttons" index="01" category="ACTION" wide><Heading id="buttons" eyebrow="INTERACTION" title="Button" description="Clear calls to action at every level of emphasis." /><div className="panel-content"><div className="showcase"><span className="showcase__label">VARIANTS</span><div className="button-row"><Button>Primary action</Button><Button variant="secondary">Secondary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button><Button variant="danger">Delete</Button></div></div><div className="showcase-pair"><div className="showcase"><span className="showcase__label">SIZES</span><div className="button-row"><Button size="sm">Small</Button><Button size="md">Medium</Button><Button size="lg">Large</Button></div></div><div className="showcase"><span className="showcase__label">STATES</span><div className="button-row"><Button onClick={simulateLoading} loading={loading}>{loading ? 'Working...' : 'Try loading'}</Button><Button disabled>Disabled</Button></div></div></div></div><div className="panel-footer"><code>&lt;Button variant="primary" size="md"&gt;</code><span>5 variants · 3 sizes</span></div></Panel>

        <Panel id="inputs" index="02-03" category="FORMS" wide><Heading id="inputs" eyebrow="DATA ENTRY" title="Input & Select" description="Helpful form controls with clear feedback built in." /><div className="panel-content"><form className="form-demo" onSubmit={submitForm} noValidate><div className="form-demo__grid"><Input label="Email address" type="email" placeholder="you@company.com" value={email} onChange={(event) => { setEmail(event.target.value); setSaved(false) }} error={emailError} hint={submitted ? undefined : 'We’ll only use this for product updates.'} /><Select<Role> id="select" label="Your role" options={roles} value={role} onValueChange={(value) => { setRole(value); setSaved(false) }} placeholder="Select a role" error={roleError} hint={submitted ? undefined : 'Choose what best describes you.'} /></div><div className="form-demo__bottom"><Input label="Disabled field" placeholder="Not available right now" disabled /><div className="form-demo__submit"><Button type="submit">Validate form <Icon name="arrow" size={15} /></Button>{saved && <span role="status" className="form-demo__success"><Icon name="check" size={15} /> Looks good!</span>}</div></div></form></div><div className="panel-footer"><code>&lt;Input label="Email" error={"..."} /&gt;</code><span>Validation ready</span></div></Panel>

        <Panel id="badges" index="04" category="STATUS"><Heading id="badges" eyebrow="COMMUNICATION" title="Badge" description="Small signals with a lot to say." /><div className="panel-content"><div className="showcase"><span className="showcase__label">SEMANTIC COLORS</span><div className="badge-grid"><Badge dot>Neutral</Badge><Badge variant="primary" dot>Primary</Badge><Badge variant="success" dot>Success</Badge><Badge variant="warning" dot>Warning</Badge><Badge variant="danger" dot>Error</Badge><Badge variant="info" dot>Info</Badge></div></div><p className="panel-note">Add a dot for extra emphasis or use badges as simple labels.</p></div><div className="panel-footer"><code>&lt;Badge variant="success" dot&gt;</code></div></Panel>

        <Panel id="cards" index="05" category="LAYOUT"><Heading id="cards" eyebrow="COMPOSITION" title="Card" description="A flexible home for grouped content." /><div className="panel-content"><Card className="example-card" title="Project overview" description="Your workspace at a glance" action={<Badge variant="success" dot>Active</Badge>} footer={<div className="example-card__footer"><span>Last updated just now</span><Button variant="ghost" size="sm" onClick={() => setModalOpen(true)}>View details <Icon name="arrow" size={14} /></Button></div>}><div className="example-card__stat"><span className="example-card__stat-icon"><Icon name="layers" size={20} /></span><div><strong>12 projects</strong><small>Across 3 workspaces</small></div></div></Card></div><div className="panel-footer"><code>&lt;Card title="Project overview"&gt;</code></div></Panel>

        <Panel id="modal" index="06" category="OVERLAY" wide><div className="modal-demo-layout"><div><Heading id="modal" eyebrow="FOCUSED MOMENTS" title="Modal" description="Keep the conversation on one important task, without losing context." /><div className="modal-demo-actions"><Button onClick={() => setModalOpen(true)} leadingIcon={<Icon name="layers" size={15} />}>Open modal</Button><span>Try Escape, Tab, or click outside to close.</span></div></div><div className="modal-illustration" aria-hidden="true"><div className="modal-illustration__window"><div className="modal-illustration__top"><i /><i /></div><div className="modal-illustration__line modal-illustration__line--short" /><div className="modal-illustration__line" /><div className="modal-illustration__line modal-illustration__line--middle" /><div className="modal-illustration__actions"><i /><i /></div></div></div></div><div className="panel-footer"><code>&lt;Modal open={"{open}"} onClose={"{close}"}&gt;</code><span>Focus managed · Escape enabled</span></div></Panel>
      </div>

      <footer className="page-footer"><span className="footer-brand"><span className="brand__mark"><span /></span> forma<span className="brand__dot">.</span></span><span>Thoughtful components for the interfaces that matter.</span><span>Made with React + TypeScript</span></footer>
    </main></div>

    <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Create something great" description="A small example of a focused, accessible dialog." footer={<><Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button><Button onClick={() => setModalOpen(false)}>Sounds good <Icon name="arrow" size={15} /></Button></>}><div className="modal-demo-message"><span><Icon name="spark" size={22} /></span><div><strong>Built with intention</strong><p>Focus moves into the dialog, stays here while it is open, and returns to the trigger when you close it.</p></div></div></Modal>
  </div>
}
