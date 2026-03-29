import { DEPARTMENT_COLORS, formatCurrency } from "../utils/dashboard";
import "../styles/Sidebar.css";

const Sidebar = ({
  departmentStats,
  selectedDepartment,
  onSelectDepartment,
}) => {
  const maxCount = Math.max(...departmentStats.map((d) => d.count));

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <div className="logo-mark">F</div>
          <div className="logo-text">
            <span className="logo-name">FactWise</span>
            <span className="logo-sub">HR Dashboard</span>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <span className="nav-section-label">Filter by Department</span>

        <button
          className={`dept-btn ${selectedDepartment === "All" ? "active" : ""}`}
          onClick={() => onSelectDepartment("All")}
          style={{ "--dept-color": "#8b8fa8" }}
        >
          <span className="dept-dot" />
          <span className="dept-name">All Departments</span>
          <span className="dept-count">
            {departmentStats.reduce((s, d) => s + d.count, 0)}
          </span>
        </button>

        {departmentStats.map((dept) => (
          <button
            key={dept.department}
            className={`dept-btn ${selectedDepartment === dept.department ? "active" : ""}`}
            onClick={() => onSelectDepartment(dept.department)}
            style={{ "--dept-color": DEPARTMENT_COLORS[dept.department] }}
          >
            <span className="dept-dot" />
            <span className="dept-name">{dept.department}</span>
            <span className="dept-count">{dept.count}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-dept-breakdown">
        <span className="nav-section-label">Department Breakdown</span>
        {departmentStats.map((dept) => (
          <div className="dept-bar-row" key={dept.department}>
            <div className="dept-bar-header">
              <span className="dept-bar-name">{dept.department}</span>
              <span className="dept-bar-avg">
                {formatCurrency(dept.avgSalary)}
              </span>
            </div>
            <div className="dept-bar-track">
              <div
                className="dept-bar-fill"
                style={{
                  width: `${(dept.count / maxCount) * 100}%`,
                  background: DEPARTMENT_COLORS[dept.department],
                }}
              />
            </div>
            <div className="dept-bar-meta">
              <span>⭐ {dept.avgPerformance}</span>
              <span>{dept.totalProjects} projects</span>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
