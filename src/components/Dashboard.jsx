import Sidebar from "../components/Sidebar";
import StatsBar from "../components/Statsbar";
import EmployeeGrid from "../components/EmployeeGrid";
import { useDashboard } from "../hooks/useDashboard";
import "../styles/Dashboard.css";

const Dashboard = () => {
  const {
    employees,
    stats,
    departmentStats,
    departments,
    selectedDepartment,
    setSelectedDepartment,
    quickSearch,
    setQuickSearch,
  } = useDashboard();

  const displayLabel =
    selectedDepartment === "All" ? "All Departments" : selectedDepartment;

  return (
    <div className="dashboard-shell">
      <Sidebar
        departmentStats={departmentStats}
        selectedDepartment={selectedDepartment}
        onSelectDepartment={setSelectedDepartment}
      />

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div className="header-left">
            <h1 className="page-title">Employee Directory</h1>
            <span className="page-subtitle">
              {displayLabel} · {employees.length} employees
            </span>
          </div>
          <div className="header-right">
            <div className="dept-filter-pills">
              {departments.map((dept) => (
                <button
                  key={dept}
                  className={`pill ${selectedDepartment === dept ? "pill-active" : ""}`}
                  onClick={() => setSelectedDepartment(dept)}
                >
                  {dept}
                </button>
              ))}
            </div>
          </div>
        </header>

        <StatsBar stats={stats} />
        <EmployeeGrid
          employees={employees}
          quickSearch={quickSearch}
          onSearchChange={setQuickSearch}
        />
      </main>
    </div>
  );
};

export default Dashboard;
