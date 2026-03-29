# FactWise HR Dashboard

A responsive, dark-themed Employee HR Dashboard built with **React** and **AG Grid** (client-side rendering). Designed as part of a frontend assessment to demonstrate scalable table handling, custom renderers, and clean UI architecture.

![Dashboard Preview](./preview.png)

---

## Features

### AG Grid
- Client-side rendering with full 20-record employee dataset
- Per-column filters — text, number, set, and date filters
- Global quick search across all columns
- Column sorting, resizing, and reordering
- Pagination with 10 / 15 / 20 rows per page
- Animated row transitions
- One-click CSV export

### Custom Cell Renderers
| Column | Renderer |
|---|---|
| Employee | Avatar initials + name + email |
| Department | Color-coded badge with dot |
| Salary | Green formatted currency |
| Performance | Star rating with color thresholds |
| Status | Active / Inactive pill with glowing indicator |
| Skills | Tag pills with overflow count (+N) |
| Reports To | Manager name or "— C-Suite" for top-level |

### Stats Bar
- Total Employees (with active count)
- Average Salary
- Average Performance Rating
- Total Projects Delivered
- Number of Active Departments

### Sidebar
- Department filter (All / Engineering / Marketing / Sales / HR / Finance)
- Per-department breakdown — avg salary, avg performance, total projects, headcount bar

---

## Tech Stack

- **React** (Vite)
- **AG Grid Community** v33
- **CSS Variables** for theming
- **Google Fonts** — Sora + DM Sans

---

## Project Structure

```
src/
├── components/
│   ├── Dashboard/       # Main layout
│   ├── Grid/            # AG Grid + column definitions + cell renderers
│   ├── Sidebar/         # Department filter + breakdown
│   └── Stats/           # KPI stat cards
├── data/
│   └── employees.js     # Static dataset (20 records)
├── hooks/
│   └── useDashboard.js  # Centralized state & computed data
├── utils/
│   └── dashboard.utils.js  # Formatters, stat computations, dept colors
├── styles/
│   └── global.css       # CSS variables, fonts, reset
├── App.jsx
└── main.jsx
```

---

## Getting Started

### Prerequisites
- Node.js v20.19+ or v22.12+

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/factwise-dashboard.git
cd factwise-dashboard

# Install dependencies
npm install

# Start dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

---

## Design Decisions

- **Flat component structure** — kept components close to where they're used for easy navigation
- **Custom cell renderers as plain functions** — no extra abstraction, easy to read and modify
- **CSS variables throughout** — single source of truth for the dark theme, easy to swap to light mode
- **`useDashboard` hook** — isolates all state and computed stats from the UI layer
- **`defaultColDef` overflow hidden** — prevents cell content from bleeding into adjacent columns

---

## Author

**Abhishek Pal**  
Frontend Developer  
[GitHub](https://github.com/your-username) · [LinkedIn](https://linkedin.com/in/your-profile)

---

*Built as part of the FactWise Frontend Assessment.*
