import '../assets/style/dashboard.css'

const stats = [
  { label: 'Total Employees', value: 248, trend: '+12 this month', trendUp: true, points: [18, 22, 19, 28, 26, 32, 30], color: '#c0212b' },
  { label: 'Regular', value: 182, trend: 'Stable', trendUp: null, points: [30, 28, 29, 31, 30, 29, 30], color: '#1a2a3c' },
  { label: 'Probationary', value: 38, trend: '+4 new', trendUp: true, points: [6, 7, 8, 9, 8, 10, 12], color: '#8a9bb2' },
  { label: 'Intern', value: 28, trend: 'Ends in 3 weeks', trendUp: false, points: [10, 12, 11, 13, 12, 14, 13], color: '#d4353f' },
]

const companies = [
  { name: 'Hyacinth Industries LLC', members: 84, growth: '+5%' },
  { name: 'Rahyo Logistics', members: 42, growth: '+2%' },
  { name: 'Sunridge Foods', members: 63, growth: '+8%' },
]

const departments = [
  { name: 'Administration & Managers', members: 18, color: '#c0212b' },
  { name: 'APEX', members: 12, color: '#1a2a3c' },
  { name: 'Carrier Connection', members: 24, color: '#d4353f' },
  { name: 'Dawn Love Publications', members: 9, color: '#8a9bb2' },
  { name: "Designer's Team", members: 16, color: '#961a22' },
  { name: 'Healthcare', members: 28, color: '#2a3f57' },
  { name: 'IT & Technical', members: 22, color: '#c0212b' },
  { name: 'Law Firm', members: 11, color: '#5a6e83' },
]

const applicantTrends = [
  { month: 'Sep', value: 18 },
  { month: 'Oct', value: 24 },
  { month: 'Nov', value: 20 },
  { month: 'Dec', value: 28 },
  { month: 'Jan', value: 34 },
  { month: 'Feb', value: 30 },
]

const recentHires = [
  { name: 'Sarah Chen', role: 'UI Designer', dept: "Designer's Team", date: 'Mar 10', avatar: 'SC' },
  { name: 'James Wilson', role: 'Backend Dev', dept: 'IT & Technical', date: 'Mar 8', avatar: 'JW' },
  { name: 'Maria Lopez', role: 'Nurse', dept: 'Healthcare', date: 'Mar 5', avatar: 'ML' },
]

const leaveRequests = [
  { name: 'Alex Turner', type: 'Vacation', days: 5, status: 'pending' },
  { name: 'Priya Sharma', type: 'Sick Leave', days: 2, status: 'approved' },
  { name: 'Tom Bradley', type: 'Personal', days: 1, status: 'pending' },
]

const upcomingEvents = [
  { title: 'Quarterly Review', date: 'Mar 15', type: 'meeting' },
  { title: 'Payroll Processing', date: 'Mar 20', type: 'payroll' },
  { title: 'Team Building Event', date: 'Mar 25', type: 'event' },
]

const attendanceToday = { present: 218, absent: 12, late: 8, onLeave: 10 }

function Dashboard() {
  return (
    <>
      <header className="topbar">
        <div>
          <div className="greeting">Good morning, Admin</div>
          <div className="page-sub">Here&apos;s what&apos;s happening with your team today.</div>
        </div>
        <div className="topbar-actions">
          <div className="search">
            <span className="search-icon">SR</span>
            <input placeholder="Search employees, teams..." />
          </div>
          <button className="icon-btn" title="Notifications" type="button">
            <span>N</span>
            <span className="notif-badge">3</span>
          </button>
          <div className="avatar-group">
            <div className="avatar">TM</div>
            <div className="avatar-info">
              <span className="avatar-name">Tom Morris</span>
              <span className="avatar-role">HR Admin</span>
            </div>
          </div>
        </div>
      </header>

      <section className="attendance-strip">
        {[
          ['present', attendanceToday.present, 'Present'],
          ['absent', attendanceToday.absent, 'Absent'],
          ['late', attendanceToday.late, 'Late'],
          ['on-leave', attendanceToday.onLeave, 'On Leave'],
        ].map(([tone, value, label]) => (
          <div className="attendance-item" key={label}>
            <div className={`attendance-dot ${tone}`} />
            <div className="attendance-detail">
              <span className="attendance-count">{value}</span>
              <span className="attendance-label">{label}</span>
            </div>
          </div>
        ))}
      </section>

      <section className="stats-grid">
        {stats.map((item) => (
          <article className="stat-card" key={item.label}>
            <div className="stat-icon-wrap" style={{ background: `${item.color}18` }}>
              <span className="stat-card-mark">{item.label.slice(0, 2).toUpperCase()}</span>
            </div>
            <div className="stat-head">
              <div>
                <div className="stat-label">{item.label}</div>
                <div className="stat-value">{item.value}</div>
              </div>
              <div className="spark">
                <div className="bar-chart" aria-hidden="true">
                  {item.points.map((point, index) => {
                    const max = Math.max(...item.points)
                    const height = Math.max(15, (point / max) * 100)
                    return (
                      <span
                        className="bar"
                        style={{ height: `${height}%`, background: item.color, animationDelay: `${index * 0.05}s` }}
                        key={index}
                      />
                    )
                  })}
                </div>
              </div>
            </div>
            <div className={`stat-meta ${item.trendUp === true ? 'up' : item.trendUp === false ? 'down' : 'neutral'}`}>
              {item.trend}
            </div>
          </article>
        ))}
      </section>

      <section className="grid-2">
        <article className="panel">
          <div className="panel-head">
            <div>
              <div className="panel-title">Companies</div>
              <div className="panel-sub">Active legal entities</div>
            </div>
            <button className="ghost-btn small" type="button">+ New Company</button>
          </div>
          <div className="card-list">
            {companies.map((item) => (
              <div className="list-card" key={item.name}>
                <div className="list-icon">{item.name.slice(0, 2)}</div>
                <div className="list-info">
                  <div className="list-title">{item.name}</div>
                  <div className="list-meta">{item.members} members</div>
                </div>
                <span className="growth-badge">{item.growth}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel accent">
          <div className="panel-head">
            <div>
              <div className="panel-title">Applicants</div>
              <div className="panel-sub">Monthly applications trend</div>
            </div>
            <button className="ghost-btn small" type="button">View All</button>
          </div>
          <div className="applicant-chart">
            {applicantTrends.map((item) => {
              const max = Math.max(...applicantTrends.map((entry) => entry.value))
              const height = Math.max(20, (item.value / max) * 100)
              return (
                <div className="applicant-bar" key={item.month}>
                  <div className="bar-fill" style={{ height: `${height}%` }} />
                  <div className="bar-value">{item.value}</div>
                  <div className="bar-label">{item.month}</div>
                </div>
              )
            })}
          </div>
        </article>
      </section>

      <section className="grid-3">
        <article className="panel">
          <div className="panel-head">
            <div>
              <div className="panel-title">Recent Hires</div>
              <div className="panel-sub">New team members</div>
            </div>
          </div>
          <div className="card-list">
            {recentHires.map((hire) => (
              <div className="list-card" key={hire.name}>
                <div className="hire-avatar">{hire.avatar}</div>
                <div className="list-info">
                  <div className="list-title">{hire.name}</div>
                  <div className="list-meta">{hire.role} | {hire.dept}</div>
                </div>
                <span className="date-badge">{hire.date}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <div>
              <div className="panel-title">Leave Requests</div>
              <div className="panel-sub">Pending approvals</div>
            </div>
          </div>
          <div className="card-list">
            {leaveRequests.map((req) => (
              <div className="list-card" key={req.name}>
                <div className="list-info">
                  <div className="list-title">{req.name}</div>
                  <div className="list-meta">{req.type} | {req.days} day{req.days > 1 ? 's' : ''}</div>
                </div>
                <span className={`status-badge ${req.status}`}>{req.status}</span>
              </div>
            ))}
          </div>
        </article>

        <article className="panel">
          <div className="panel-head">
            <div>
              <div className="panel-title">Upcoming</div>
              <div className="panel-sub">Events and deadlines</div>
            </div>
          </div>
          <div className="event-list">
            {upcomingEvents.map((evt) => (
              <div className="event-item" key={evt.title}>
                <div className={`event-dot ${evt.type}`} />
                <div className="list-info">
                  <div className="list-title">{evt.title}</div>
                  <div className="list-meta">{evt.date}</div>
                </div>
              </div>
            ))}
          </div>
        </article>
      </section>

      <section className="panel">
        <div className="panel-head">
          <div>
            <div className="panel-title">Departments</div>
            <div className="panel-sub">Team distribution overview</div>
          </div>
          <button className="ghost-btn small" type="button">+ Add Department</button>
        </div>
        <div className="dept-grid">
          {departments.map((item) => (
            <div className="dept-card" key={item.name}>
              <div className="dept-color" style={{ background: item.color }} />
              <div className="dept-title">{item.name}</div>
              <div className="dept-bar-wrap">
                <div className="dept-bar-fill" style={{ width: `${(item.members / 30) * 100}%`, background: item.color }} />
              </div>
              <div className="dept-meta">{item.members} members</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Dashboard
