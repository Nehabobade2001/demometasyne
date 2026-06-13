/* eslint-disable react/prop-types */
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as XLSX from "xlsx";
import Pagination from "./Pagination";
import { extractText } from "../../../utils/helper";
import { Search, FileDown, Filter, ChevronDown } from "lucide-react";

const MS = {
  card: "linear-gradient(145deg, #061325 0%, #020B1E 100%)",
  border: "rgba(212,175,55,.2)",
  gold: "#D4AF37",
  goldBright: "#F4C542",
  cyan: "#00BFFF",
  text: "#F0EAD8",
  muted: "rgba(240,234,216,.5)",
  hairline: "linear-gradient(90deg, transparent, #D4AF37 40%, #00BFFF 60%, transparent)",
};

const DataTable = ({ title, columns, data, pageSize = 10, dropdownFilters = [] }) => {
  const [filters, setFilters] = useState({});
  const [filter, setFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredData = useMemo(() => {
    let filtered = data;
    if (filter) {
      const lc = filter.toLowerCase();
      filtered = filtered?.filter((row) =>
        columns?.some((col) => {
          const content = col.searchValue ? col.searchValue(row) : row[col.accessor]?.toString();
          return content?.toLowerCase().includes(lc);
        })
      );
    }
    Object.entries(filters).forEach(([accessor, selected]) => {
      if (selected === "all") return;
      filtered = filtered.filter((row) => {
        const col = columns.find((c) => c.accessor === accessor);
        const content = col?.searchValue ? col.searchValue(row) : row[accessor]?.toString().toLowerCase();
        return content === selected;
      });
    });
    return filtered;
  }, [data, filter, filters, columns]);

  const totalPages = Math.ceil(filteredData?.length / pageSize);
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData?.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  const exportToExcel = (rows) => {
    const formatted = rows.map((row, i) => {
      const obj = {};
      columns.forEach((col) => {
        if (col.exportable === false) return;
        let val;
        try { val = col.cell ? col.cell(row, i) : row[col.accessor]; } catch { val = row[col.accessor]; }
        obj[col.header] = extractText(val);
      });
      return obj;
    });
    const ws = XLSX.utils.json_to_sheet(formatted);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
    XLSX.writeFile(wb, `${title || "data"}.xlsx`);
  };

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="rounded-xl overflow-hidden"
        style={{ background: MS.card, border: `1px solid ${MS.border}`, boxShadow: "0 4px 24px rgba(0,8,20,.5)" }}>

        {/* Top hairline */}
        <span style={{ display: "block", height: "2px", background: MS.hairline }} />

        {/* Header */}
        <div className="p-4 sm:p-5 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3"
          style={{ borderBottom: `1px solid rgba(212,175,55,.12)` }}>

          <div className="flex items-center gap-3">
            <span className="w-1 h-7 rounded-full" style={{ background: `linear-gradient(180deg, ${MS.gold}, ${MS.cyan})` }} />
            <h2 className="text-lg sm:text-xl font-bold uppercase tracking-wide" style={{ color: MS.text }}>
              {title}
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full lg:w-auto">
            {/* Search */}
            <div className="relative">
              <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "rgba(212,175,55,.5)" }} />
              <input
                type="text"
                placeholder="Search..."
                value={filter}
                onChange={(e) => { setFilter(e.target.value); setCurrentPage(1); }}
                className="w-full sm:w-56 pl-9 pr-3 py-2 rounded-lg text-sm outline-none transition-all"
                style={{
                  background: "rgba(212,175,55,.05)",
                  border: "1px solid rgba(212,175,55,.2)",
                  color: MS.text,
                }}
                onFocus={e => e.target.style.borderColor = "rgba(212,175,55,.5)"}
                onBlur={e => e.target.style.borderColor = "rgba(212,175,55,.2)"}
              />
            </div>

            {/* Filter toggle */}
            {dropdownFilters.length > 0 && (
              <button
                onClick={() => setIsFilterOpen(!isFilterOpen)}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all"
                style={{ background: "rgba(212,175,55,.08)", border: "1px solid rgba(212,175,55,.2)", color: MS.gold }}
              >
                <Filter size={14} />
                <span>Filters</span>
                <ChevronDown size={14} style={{ transform: isFilterOpen ? "rotate(180deg)" : "none", transition: "transform .2s" }} />
              </button>
            )}

            {/* Export */}
            <button
              onClick={() => exportToExcel(filteredData)}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-semibold transition-all"
              style={{ background: "rgba(212,175,55,.1)", border: "1px solid rgba(212,175,55,.28)", color: MS.gold }}
              onMouseEnter={e => e.currentTarget.style.background = "rgba(212,175,55,.18)"}
              onMouseLeave={e => e.currentTarget.style.background = "rgba(212,175,55,.1)"}
            >
              <FileDown size={14} />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Dropdown filters */}
        <AnimatePresence>
          {isFilterOpen && dropdownFilters.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap gap-3 px-5 py-3"
              style={{ borderBottom: "1px solid rgba(212,175,55,.1)", background: "rgba(212,175,55,.03)" }}
            >
              {dropdownFilters.map((f) => (
                <div key={f.accessor} className="flex flex-col gap-1">
                  <label className="text-xs font-semibold uppercase tracking-wider" style={{ color: "rgba(212,175,55,.6)" }}>{f.label}</label>
                  <select
                    value={filters[f.accessor] || "all"}
                    onChange={(e) => setFilters((p) => ({ ...p, [f.accessor]: e.target.value }))}
                    className="px-3 py-1.5 rounded-lg text-sm outline-none"
                    style={{ background: "#061325", border: "1px solid rgba(212,175,55,.25)", color: MS.text }}
                  >
                    <option value="all">All</option>
                    {f.options.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full" style={{ minWidth: "900px" }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(212,175,55,.15)", background: "rgba(212,175,55,.04)" }}>
                {columns?.map((col) => (
                  <th key={col.accessor}
                    className="px-4 py-3 text-left text-xs font-bold uppercase tracking-wider whitespace-nowrap"
                    style={{ color: "rgba(212,175,55,.8)" }}>
                    {col.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {paginatedData?.map((row, rowIndex) => (
                  <motion.tr
                    key={rowIndex}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: rowIndex * 0.03 }}
                    className="group transition-all duration-200"
                    style={{ borderBottom: "1px solid rgba(212,175,55,.07)" }}
                    onMouseEnter={e => e.currentTarget.style.background = "rgba(212,175,55,.04)"}
                    onMouseLeave={e => e.currentTarget.style.background = "transparent"}
                  >
                    {columns?.map((col) => (
                      <td key={col.accessor}
                        className="px-4 py-3 text-sm whitespace-nowrap"
                        style={{ color: MS.text }}>
                        {col.cell ? col.cell(row, rowIndex) : row[col.accessor]}
                      </td>
                    ))}
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>

          {/* Empty state */}
          {paginatedData?.length === 0 && (
            <div className="text-center py-14">
              <Search size={40} className="mx-auto mb-3" style={{ color: "rgba(212,175,55,.25)" }} />
              <p className="text-base font-semibold" style={{ color: "rgba(212,175,55,.5)" }}>No records found</p>
              <p className="text-sm mt-1" style={{ color: "rgba(240,234,216,.3)" }}>Try adjusting your search or filters</p>
            </div>
          )}
        </div>

        {/* Footer */}
        {(totalPages > 1 || filteredData?.length > 0) && (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 px-5 py-3"
            style={{ borderTop: "1px solid rgba(212,175,55,.1)", background: "rgba(212,175,55,.03)" }}>
            <span className="text-xs" style={{ color: "rgba(212,175,55,.55)" }}>
              {filteredData?.length} record{filteredData?.length !== 1 ? "s" : ""}
            </span>
            {totalPages > 1 && (
              <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default DataTable;
