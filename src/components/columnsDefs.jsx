import {
  formatCurrency,
  formatDate,
  DEPARTMENT_COLORS,
} from "../utils/dashboard";

// ── Cell Renderers ────────────────────────────────────────────────────────────

const NameRenderer = ({ data }) => {
  if (!data) return null;
  const initials = `${data.firstName[0]}${data.lastName[0]}`;
  const color = DEPARTMENT_COLORS[data.department] ?? "#8b8fa8";
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: 10, height: "100%" }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "50%",
          background: `${color}22`,
          border: `2px solid ${color}55`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "0.7rem",
          fontWeight: 700,
          color,
          flexShrink: 0,
        }}
      >
        {initials}
      </div>
      <div
        style={{ display: "flex", flexDirection: "column", lineHeight: 1.3 }}
      >
        <span
          style={{
            fontWeight: 600,
            fontSize: "0.85rem",
            color: "var(--text-primary)",
          }}
        >
          {data.firstName} {data.lastName}
        </span>
        <span style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>
          {data.email}
        </span>
      </div>
    </div>
  );
};

const DepartmentRenderer = ({ value }) => {
  const color = DEPARTMENT_COLORS[value] ?? "#8b8fa8";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "3px 10px",
        borderRadius: 20,
        fontSize: "0.75rem",
        fontWeight: 600,
        background: `${color}18`,
        color,
        border: `1px solid ${color}30`,
      }}
    >
      <span
        style={{
          width: 5,
          height: 5,
          borderRadius: "50%",
          background: color,
          flexShrink: 0,
        }}
      />
      {value}
    </span>
  );
};

const SalaryRenderer = ({ value }) => (
  <span
    style={{
      fontFamily: "'Sora', sans-serif",
      fontWeight: 700,
      fontSize: "0.88rem",
      color: "#10b981",
    }}
  >
    {formatCurrency(value)}
  </span>
);

const RatingRenderer = ({ value }) => {
  const color =
    value >= 4.5
      ? "#10b981"
      : value >= 4.0
        ? "#6366f1"
        : value >= 3.5
          ? "#f59e0b"
          : "#ef4444";
  const filled = Math.round(value);
  return (
    <div
      style={{ display: "flex", alignItems: "center", gap: 6, height: "100%" }}
    >
      <div style={{ display: "flex", gap: 2 }}>
        {[1, 2, 3, 4, 5].map((i) => (
          <span
            key={i}
            style={{
              fontSize: "0.65rem",
              color: i <= filled ? color : "var(--border)",
            }}
          >
            ★
          </span>
        ))}
      </div>
      <span style={{ fontSize: "0.78rem", fontWeight: 700, color }}>
        {value}
      </span>
    </div>
  );
};

const StatusRenderer = ({ value }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 5,
      padding: "3px 10px",
      borderRadius: 20,
      fontSize: "0.72rem",
      fontWeight: 600,
      background: value ? "#10b98118" : "#ef444418",
      color: value ? "#10b981" : "#ef4444",
      border: `1px solid ${value ? "#10b98130" : "#ef444430"}`,
    }}
  >
    <span
      style={{
        width: 5,
        height: 5,
        borderRadius: "50%",
        background: value ? "#10b981" : "#ef4444",
        boxShadow: value ? "0 0 4px #10b981" : "none",
      }}
    />
    {value ? "Active" : "Inactive"}
  </span>
);

const SkillsRenderer = ({ value }) => (
  <div
    style={{
      display: "flex",
      gap: 4,
      alignItems: "center",
      height: "100%",
      flexWrap: "nowrap",
      overflow: "hidden",
      maxWidth: "100%",
    }}
  >
    {value.slice(0, 2).map((skill) => (
      <span
        key={skill}
        style={{
          padding: "2px 8px",
          borderRadius: 4,
          fontSize: "0.68rem",
          fontWeight: 600,
          background: "var(--tag-bg)",
          color: "var(--text-muted)",
          border: "1px solid var(--border)",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
          maxWidth: "90px",
        }}
      >
        {skill}
      </span>
    ))}
    {value.length > 2 && (
      <span
        style={{
          fontSize: "0.68rem",
          color: "var(--text-muted)",
          fontWeight: 600,
          flexShrink: 0,
        }}
      >
        +{value.length - 2}
      </span>
    )}
  </div>
);

const ManagerRenderer = ({ value }) => (
  <span
    style={{
      fontSize: "0.82rem",
      color: value ? "var(--text-secondary)" : "var(--text-muted)",
      fontStyle: value ? "normal" : "italic",
    }}
  >
    {value ?? "— C-Suite"}
  </span>
);

// ── Column Definitions ────────────────────────────────────────────────────────

export const getColumnDefs = () => [
  {
    field: "id",
    headerName: "#",
    width: 60,
    sortable: true,
    pinned: "left",
    cellStyle: {
      color: "var(--text-muted)",
      fontSize: "0.78rem",
      fontWeight: 600,
    },
  },
  {
    headerName: "Employee",
    field: "firstName",
    cellRenderer: NameRenderer,
    sortable: true,
    filter: "agTextColumnFilter",
    minWidth: 220,
    pinned: "left",
    valueGetter: (p) => `${p.data?.firstName} ${p.data?.lastName}`,
  },
  {
    field: "department",
    headerName: "Department",
    cellRenderer: DepartmentRenderer,
    sortable: true,
    filter: "agSetColumnFilter",
    minWidth: 150,
  },
  {
    field: "position",
    headerName: "Position",
    sortable: true,
    filter: "agTextColumnFilter",
    minWidth: 170,
    cellStyle: { fontSize: "0.83rem", color: "var(--text-secondary)" },
  },
  {
    field: "salary",
    headerName: "Salary",
    cellRenderer: SalaryRenderer,
    sortable: true,
    filter: "agNumberColumnFilter",
    minWidth: 130,
    sort: "desc",
  },
  {
    field: "performanceRating",
    headerName: "Performance",
    cellRenderer: RatingRenderer,
    sortable: true,
    filter: "agNumberColumnFilter",
    minWidth: 160,
  },
  {
    field: "isActive",
    headerName: "Status",
    cellRenderer: StatusRenderer,
    sortable: true,
    filter: "agSetColumnFilter",
    minWidth: 120,
  },
  {
    field: "location",
    headerName: "Location",
    sortable: true,
    filter: "agSetColumnFilter",
    minWidth: 130,
    cellStyle: { fontSize: "0.83rem", color: "var(--text-secondary)" },
  },
  {
    field: "age",
    headerName: "Age",
    sortable: true,
    filter: "agNumberColumnFilter",
    width: 80,
    cellStyle: {
      fontSize: "0.83rem",
      textAlign: "center",
      color: "var(--text-secondary)",
    },
  },
  {
    field: "hireDate",
    headerName: "Hire Date",
    sortable: true,
    filter: "agDateColumnFilter",
    minWidth: 130,
    valueFormatter: (p) => formatDate(p.value),
    cellStyle: { fontSize: "0.82rem", color: "var(--text-secondary)" },
  },
  {
    field: "projectsCompleted",
    headerName: "Projects",
    sortable: true,
    filter: "agNumberColumnFilter",
    width: 100,
    cellStyle: {
      fontWeight: 700,
      textAlign: "center",
      color: "var(--text-primary)",
      fontSize: "0.9rem",
    },
  },
  {
    field: "skills",
    headerName: "Skills",
    cellRenderer: SkillsRenderer,
    sortable: false,
    filter: false,
    minWidth: 190,
  },
  {
    field: "manager",
    headerName: "Reports To",
    cellRenderer: ManagerRenderer,
    sortable: true,
    filter: "agTextColumnFilter",
    minWidth: 150,
  },
];

export const defaultColDef = {
  resizable: true,
  suppressMovable: false,
  cellStyle: { display: "flex", alignItems: "center", overflow: "hidden" },
};
