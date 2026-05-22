import { useMemo, useState } from 'react'
import './App.css'
import Dashboard from './components/dashboard'
import Employees from './components/employe'
import Profile from './components/profile'

const navItems = [
  { key: 'dashboard', label: 'Dashboard', shortLabel: 'DB' },
  { key: 'employees', label: 'Employees', shortLabel: 'EM' },
  { key: 'attendance', label: 'Attendance', shortLabel: 'AT' },
  { key: 'payroll', label: 'Payroll', shortLabel: 'PY' },
  { key: 'recruitment', label: 'Recruitment', shortLabel: 'RC' },
  { key: 'reports', label: 'Reports', shortLabel: 'RP' },
  { key: 'profile', label: 'Profile', shortLabel: 'PR' },
  { key: 'settings', label: 'Settings', shortLabel: 'ST' },
]

const moduleContent = {
  attendance: {
    title: 'Attendance',
    description: 'Track daily time logs, late arrivals, and leave movement in one consistent workspace.',
    stats: [
      { label: 'Present Today', value: '218', detail: '87% attendance rate' },
      { label: 'Late Logs', value: '8', detail: '2 fewer than yesterday' },
      { label: 'Pending Corrections', value: '12', detail: 'Needs manager review' },
    ],
  },
  payroll: {
    title: 'Payroll',
    description: 'Review salary cycles, deductions, and upcoming payouts with a cleaner finance overview.',
    stats: [
      { label: 'Next Run', value: 'Mar 20', detail: 'Semi-monthly payroll batch' },
      { label: 'Ready Slips', value: '231', detail: '17 still pending' },
      { label: 'Net Payout', value: 'PHP 4.2M', detail: 'Across all entities' },
    ],
  },
  recruitment: {
    title: 'Recruitment',
    description: 'Keep open roles, applications, and interview activity visible without leaving the main shell.',
    stats: [
      { label: 'Open Roles', value: '14', detail: 'Across 6 departments' },
      { label: 'New Applicants', value: '32', detail: 'This week' },
      { label: 'Interviews', value: '11', detail: 'Scheduled for Friday' },
    ],
  },
  reports: {
    title: 'Reports',
    description: 'Generate workforce, payroll, and attendance summaries from the same management interface.',
    stats: [
      { label: 'Saved Reports', value: '28', detail: 'Shared with leadership' },
      { label: 'Exports', value: '9', detail: 'Generated this month' },
      { label: 'Scheduled Jobs', value: '4', detail: 'Weekly automated delivery' },
    ],
  },
  settings: {
    title: 'Settings',
    description: 'Manage HR policies, user access, and organization defaults with a simpler control center.',
    stats: [
      { label: 'Admin Users', value: '7', detail: '2 super admins' },
      { label: 'Active Policies', value: '18', detail: 'Last updated Mar 11' },
      { label: 'Integrations', value: '5', detail: 'Payroll and messaging connected' },
    ],
  },
}

function ModulePlaceholder({ title, description, stats }) {
  return (
    <section className="module-panel">
      <div className="module-copy">
        <span className="module-eyebrow">Workspace</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>

      <div className="module-grid">
        {stats.map((item) => (
          <article key={item.label} className="module-card">
            <span>{item.label}</span>
            <strong>{item.value}</strong>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

function App() {
  const [activePage, setActivePage] = useState('dashboard')
  const [navOpen, setNavOpen] = useState(false)

  const activeNav = useMemo(
    () => navItems.find((item) => item.key === activePage) ?? navItems[0],
    [activePage],
  )

  const handleNavigate = (page) => {
    setActivePage(page)
    setNavOpen(false)
  }

  const renderedPage = (() => {
    if (activePage === 'dashboard') return <Dashboard />
    if (activePage === 'employees') return <Employees />
    if (activePage === 'profile') return <Profile />
    return <ModulePlaceholder {...moduleContent[activePage]} />
  })()

  return (
    <div className={`hrms-shell ${navOpen ? 'nav-open' : ''}`}>
      <div className="mobile-header bottom">
        <div className="mobile-pill icon-only">
          {navItems.slice(0, 5).map((item, index) => (
            <button
              key={item.key}
              className={`pill-item ${activePage === item.key ? 'active' : ''} ${index === 2 ? 'add' : ''}`}
              type="button"
              onClick={() => (index === 2 ? setNavOpen((value) => !value) : handleNavigate(item.key))}
              aria-label={index === 2 ? 'Toggle navigation' : `Go to ${item.label}`}
            >
              <span className="icon">{index === 2 ? '+' : item.shortLabel}</span>
            </button>
          ))}
        </div>
      </div>

      <aside className="hrms-sidebar">
        <div className="brand">
          <div className="brand-mark">H</div>
          <div>
            <div className="brand-title">Hyacinth</div>
            <div className="brand-sub">HR Management</div>
          </div>
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <button
              key={item.key}
              className={`nav-item ${activePage === item.key ? 'active' : ''}`}
              onClick={() => handleNavigate(item.key)}
              type="button"
            >
              <span className="nav-icon">{item.shortLabel}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-card">
          <div className="sidebar-card-kicker">Current View</div>
          <div className="sidebar-card-title">{activeNav.label}</div>
          <div className="sidebar-card-body">
            Switch between core HR modules from one layout and keep the experience consistent across pages.
          </div>
          <button className="primary-btn" type="button" onClick={() => handleNavigate('employees')}>
            Open Employees
          </button>
        </div>
      </aside>

      <main className="hrms-main">{renderedPage}</main>
    </div>
  )
}

export default App
