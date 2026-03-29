import { useRef, useCallback, useState } from "react";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { getColumnDefs, defaultColDef } from "../components/columnsDefs";
import "../styles/EmployeeGrid.css";

ModuleRegistry.registerModules([AllCommunityModule]);

const EmployeeGrid = ({ employees, quickSearch, onSearchChange }) => {
  const gridRef = useRef(null);
  const [rowCount, setRowCount] = useState(employees.length);

  const onGridReady = useCallback((event) => {
    event.api.sizeColumnsToFit();
  }, []);

  const onFilterChanged = useCallback(() => {
    if (gridRef.current?.api) {
      setRowCount(gridRef.current.api.getDisplayedRowCount());
    }
  }, []);

  const handleExport = useCallback(() => {
    gridRef.current?.api?.exportDataAsCsv({
      fileName: "factwise-employees.csv",
    });
  }, []);

  return (
    <div className="grid-wrapper">
      <div className="grid-toolbar">
        <div className="grid-toolbar-left">
          <div className="search-box">
            <span className="search-icon">⌕</span>
            <input
              type="text"
              placeholder="Quick search employees…"
              value={quickSearch}
              onChange={(e) => onSearchChange(e.target.value)}
              className="search-input"
            />
            {quickSearch && (
              <button
                className="search-clear"
                onClick={() => onSearchChange("")}
              >
                ✕
              </button>
            )}
          </div>
          <span className="row-count">{rowCount} records</span>
        </div>
        <div className="grid-toolbar-right">
          <button className="toolbar-btn" onClick={handleExport}>
            ↓ Export CSV
          </button>
        </div>
      </div>

      <div className="ag-grid-container ag-theme-quartz-dark">
        <AgGridReact
          ref={gridRef}
          rowData={employees}
          columnDefs={getColumnDefs()}
          defaultColDef={defaultColDef}
          quickFilterText={quickSearch}
          onGridReady={onGridReady}
          onFilterChanged={onFilterChanged}
          rowHeight={56}
          headerHeight={44}
          animateRows={true}
          pagination={true}
          paginationPageSize={10}
          paginationPageSizeSelector={[10, 15, 20]}
          suppressCellFocus={false}
          enableCellTextSelection={true}
        />
      </div>
    </div>
  );
};

export default EmployeeGrid;
