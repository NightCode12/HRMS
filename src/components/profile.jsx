import '../assets/style/profile.css'

const accountDetails = [
  { label: 'Account created', value: 'March 16, 2026', note: 'Provisioned by HRMS admin' },
  { label: 'Last login', value: 'Mar 16, 2026, 12:40 PM', note: 'Recognized desktop device' },
]

const securityStatus = [
  { label: 'Email verified', value: 'Not verified', tone: 'warning' },
  { label: 'Account status', value: 'Active', tone: 'good' },
]

const quickStats = [
  { label: 'Role', value: 'Administrator', detail: 'Full workspace control', tag: 'Admin' },
  { label: 'Department', value: 'Operations', detail: 'Primary HR owner', tag: 'Core Team' },
  { label: 'Permissions', value: '1', detail: 'Global access enabled', tag: 'Active' },
]

const infoCards = [
  { label: 'Email', value: 'jdaguidandelena@gmail.com' },
  { label: 'Location', value: 'Makati City, Philippines' },
  { label: 'Team', value: 'Core HR Operations' },
  { label: 'Availability', value: 'Online now' },
]

function Profile() {
  return (
    <section className="profile-page">
      <header className="topbar">
        <div>
          <div className="greeting">HRMS - User Profile</div>
          <div className="page-sub">A modern account overview designed to match the dashboard and employee directory.</div>
        </div>
        <div className="topbar-actions profile-topbar-actions">
          <button className="ghost-btn" type="button">Change Email</button>
          <button className="primary-btn" type="button">Change Password</button>
          <button className="icon-btn profile-alert-btn" title="Notifications" type="button">
            <span>!</span>
          </button>
        </div>
      </header>

      <section className="profile-hero-grid">
        <article className="profile-hero-card profile-hero-feature">
          <div className="profile-hero-head">
            <span className="profile-kicker">User Information</span>
            <span className="profile-admin-badge">Administrator</span>
          </div>

          <div className="profile-user-main">
            <div className="profile-avatar-wrap">
              <div className="profile-avatar">U</div>
              <span className="profile-online-indicator" aria-hidden="true" />
            </div>

            <div className="profile-user-copy">
              <h2>User</h2>
              <p>Primary administrator account for managing workforce records, access control, and system updates.</p>
              <div className="profile-inline-meta">
                <span>Joined March 16, 2026</span>
                <span>Active for 1 day</span>
              </div>
            </div>
          </div>

          <div className="profile-info-grid">
            {infoCards.map((item) => (
              <div className="profile-info-card" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </article>

        <div className="profile-stat-grid">
          {quickStats.map((item) => (
            <article className="profile-hero-card profile-stat-card" key={item.label}>
              <div className="profile-stat-top">
                <span className="profile-kicker">{item.label}</span>
                <span className="profile-stat-tag">{item.tag}</span>
              </div>
              <strong>{item.value}</strong>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="profile-sections-grid">
        <article className="panel profile-panel">
          <div className="panel-head profile-section-head">
            <div>
              <div className="panel-title">Account Details</div>
              <div className="panel-sub">Recent lifecycle activity for this account.</div>
            </div>
          </div>

          <div className="profile-detail-grid">
            {accountDetails.map((item) => (
              <div className="profile-detail-card" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                <p>{item.note}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="panel profile-panel">
          <div className="panel-head profile-section-head">
            <div>
              <div className="panel-title">Security Status</div>
              <div className="panel-sub">A quick read on verification and account health.</div>
            </div>
          </div>

          <div className="profile-detail-grid">
            {securityStatus.map((item) => (
              <div className="profile-detail-card" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
                <div className={`profile-status-chip ${item.tone}`}>{item.tone === 'good' ? 'Healthy' : 'Action needed'}</div>
              </div>
            ))}
          </div>
        </article>

        <article className="panel profile-panel profile-wide">
          <div className="panel-head profile-section-head">
            <div>
              <div className="panel-title">System Permissions</div>
              <div className="panel-sub">Assigned access that controls what this account can manage.</div>
            </div>
            <span className="profile-permission-badge">1 active permission</span>
          </div>

          <div className="profile-permission-card">
            <div className="profile-permission-item">
              <div className="profile-permission-check" aria-hidden="true">+</div>
              <div>
                <strong>all_access</strong>
                <p>Includes visibility across employees, payroll, attendance, and system administration.</p>
              </div>
            </div>
          </div>
        </article>
      </section>
    </section>
  )
}

export default Profile
