import { formatCurrency } from "../utils/dashboard";
import "../styles/Statsbar.css";

const StatsBar = ({ stats }) => {
  const items = [
    {
      label: "Total Employees",
      value: stats.totalEmployees,
      sub: `${stats.activeEmployees} active`,
      accent: "#6366f1",
    },
    {
      label: "Avg. Salary",
      value: formatCurrency(stats.avgSalary),
      sub: "across all depts",
      accent: "#10b981",
    },
    {
      label: "Avg. Performance",
      value: `${stats.avgPerformance} / 5`,
      sub: "company-wide",
      accent: "#f59e0b",
    },
    {
      label: "Projects Delivered",
      value: stats.totalProjects,
      sub: "total completed",
      accent: "#ec4899",
    },
    {
      label: "Departments",
      value: stats.departments,
      sub: "active units",
      accent: "#3b82f6",
    },
  ];

  return (
    <div className="stats-bar">
      {items.map((item) => (
        <div
          className="stat-card"
          key={item.label}
          style={{ "--accent": item.accent }}
        >
          <div className="stat-accent-bar" />
          <div className="stat-content">
            <span className="stat-value">{item.value}</span>
            <span className="stat-label">{item.label}</span>
            {item.sub && <span className="stat-sub">{item.sub}</span>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
