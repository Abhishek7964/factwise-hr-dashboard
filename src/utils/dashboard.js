export const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

export const formatDate = (dateStr) => {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

export const computeDashboardStats = (employees) => {
  const active = employees.filter((e) => e.isActive);
  const avgSalary =
    employees.reduce((sum, e) => sum + e.salary, 0) / employees.length;
  const avgPerformance =
    employees.reduce((sum, e) => sum + e.performanceRating, 0) /
    employees.length;
  const totalProjects = employees.reduce(
    (sum, e) => sum + e.projectsCompleted,
    0,
  );
  const departments = new Set(employees.map((e) => e.department)).size;

  return {
    totalEmployees: employees.length,
    activeEmployees: active.length,
    avgSalary: Math.round(avgSalary),
    avgPerformance: parseFloat(avgPerformance.toFixed(2)),
    totalProjects,
    departments,
  };
};

export const computeDepartmentStats = (employees) => {
  const deptMap = new Map();

  employees.forEach((emp) => {
    if (!deptMap.has(emp.department)) deptMap.set(emp.department, []);
    deptMap.get(emp.department).push(emp);
  });

  return Array.from(deptMap.entries()).map(([department, emps]) => ({
    department,
    count: emps.length,
    avgSalary: Math.round(emps.reduce((s, e) => s + e.salary, 0) / emps.length),
    avgPerformance: parseFloat(
      (emps.reduce((s, e) => s + e.performanceRating, 0) / emps.length).toFixed(
        2,
      ),
    ),
    totalProjects: emps.reduce((s, e) => s + e.projectsCompleted, 0),
  }));
};

export const DEPARTMENT_COLORS = {
  Engineering: "#6366f1",
  Marketing: "#f59e0b",
  Sales: "#10b981",
  HR: "#ec4899",
  Finance: "#3b82f6",
};
