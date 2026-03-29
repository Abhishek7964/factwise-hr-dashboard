import { useState, useMemo } from "react";
import { employeesData } from "../data/employees";
import {
  computeDashboardStats,
  computeDepartmentStats,
} from "../utils/dashboard";

export const useDashboard = () => {
  const [selectedDepartment, setSelectedDepartment] = useState("All");
  const [quickSearch, setQuickSearch] = useState("");

  const filteredEmployees = useMemo(() => {
    if (selectedDepartment === "All") return employeesData;
    return employeesData.filter((e) => e.department === selectedDepartment);
  }, [selectedDepartment]);

  const stats = useMemo(() => computeDashboardStats(employeesData), []);
  const departmentStats = useMemo(
    () => computeDepartmentStats(employeesData),
    [],
  );
  const departments = [
    "All",
    "Engineering",
    "Marketing",
    "Sales",
    "HR",
    "Finance",
  ];

  return {
    employees: filteredEmployees,
    stats,
    departmentStats,
    departments,
    selectedDepartment,
    setSelectedDepartment,
    quickSearch,
    setQuickSearch,
  };
};
