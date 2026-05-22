import '../assets/style/employe.css'

const summaryCards = [
  { label: 'Active employees', value: '248', detail: '+12 this month', accent: true },
  { label: 'Open requests', value: '19', detail: '7 awaiting approval' },
  { label: 'New hires', value: '08', detail: 'Across 4 departments' },
]

const filters = ['All Departments', 'All Positions', 'All Statuses', 'All Employment Type']

const employees = [
  {
    id: 'HII-2025-124214',
    company: 'Rahyo Logistics',
    name: 'Master Padwa Jr.',
    initials: 'MP',
    status: 'Probationary',
    pay: 'PHP 18,000',
    position: 'HR Manager',
    department: 'HR',
    location: 'Makati',
  },
  {
    id: 'HII-2025-002',
    company: 'Rahyo Logistics',
    name: 'Arp Pansantos Villares',
    initials: 'AV',
    status: 'Regular',
    pay: 'PHP 200,000',
    position: 'Administrative Assistant',
    department: 'AD',
    location: 'Pasig',
  },
  {
    id: 'HII-2025-001',
    company: 'Hyacinth Industries LLC',
    name: 'Ronson Agudon Delena Jr.',
    initials: 'RD',
    status: 'Intern',
    pay: 'PHP 12,314',
    position: 'Software Engineer',
    department: 'IT',
    location: 'Quezon City',
  },
]

function Employees() {
  return (
    <section className="employees-page">
      <header className="topbar">
        <div>
          <div className="greeting">Employee Directory</div>
          <div className="page-sub">A cleaner people management space aligned with your current dashboard system.</div>
        </div>
        <div className="topbar-actions">
          <div className="search">
            <span className="search-icon">SR</span>
            <input placeholder="Search employee, company, or position" />
          </div>
          <button className="ghost-btn" type="button">Export</button>
          <button className="primary-btn" type="button">+ Add Employee</button>
        </div>
      </header>

      <section className="employees-hero-grid">
        <article className="employees-hero-card employees-hero-accent">
          <span className="employees-hero-label">Directory health</span>
          <strong>People Operations</strong>
          <p>Everything from headcount tracking to workforce filters now follows the same visual language as the dashboard.</p>
        </article>

        {summaryCards.map((card) => (
          <article key={card.label} className={`employees-hero-card ${card.accent ? 'employees-hero-highlight' : ''}`}>
            <span className="employees-hero-label">{card.label}</span>
            <strong>{card.value}</strong>
            <p>{card.detail}</p>
          </article>
        ))}
      </section>

      <section className="employees-toolbar panel">
        <div className="employees-toolbar-row">
          <div className="search employees-search-wide">
            <span className="search-icon">SR</span>
            <input placeholder="Search employees by name" />
          </div>

          {filters.map((filter) => (
            <select key={filter} defaultValue={filter}>
              <option>{filter}</option>
            </select>
          ))}

          <button className="ghost-btn employees-columns-btn" type="button">Columns</button>
        </div>

        <div className="employees-toolbar-meta">
          <span>Showing 3 active records</span>
          <span>Last sync: Mar 13, 2026</span>
        </div>
      </section>

      <section className="employees-table-wrap panel">
        <div className="employees-table-head">
          <div>
            <div className="panel-title">Team members</div>
            <div className="panel-sub">Modernized employee list with clearer hierarchy and spacing.</div>
          </div>
          <button className="ghost-btn small" type="button">Manage View</button>
        </div>

        <div className="employees-table-scroll">
          <table className="employees-table">
            <thead>
              <tr>
                <th>Employee ID</th>
                <th>Company</th>
                <th>Name</th>
                <th>Status</th>
                <th>Compensation</th>
                <th>Position</th>
                <th>Department</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((employee) => (
                <tr key={employee.id}>
                  <td className="employees-id">{employee.id}</td>
                  <td>{employee.company}</td>
                  <td>
                    <div className="employee-name-cell">
                      <div className="employee-avatar">{employee.initials}</div>
                      <div>
                        <div className="employee-name">{employee.name}</div>
                        <div className="employee-inline-meta">{employee.position}</div>
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`employee-status status-${employee.status.toLowerCase()}`}>{employee.status}</span>
                  </td>
                  <td>{employee.pay}</td>
                  <td>{employee.position}</td>
                  <td>
                    <span className="employee-department-pill">{employee.department}</span>
                  </td>
                  <td>{employee.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="employee-table-footer">
          <span>Showing 1 to 3 of 3 results</span>
          <div className="employee-pagination">
            <button type="button">Previous</button>
            <button className="active" type="button">1</button>
            <button type="button">Next</button>
          </div>
          <div className="employee-page-size">
            <span>Show</span>
            <span>10</span>
          </div>
        </div>
      </section>
    </section>
  )
}

export default Employees
