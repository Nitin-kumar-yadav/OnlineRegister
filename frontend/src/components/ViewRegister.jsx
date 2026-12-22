import { useEffect, useState, useCallback } from "react";
import { Link, useParams } from "react-router-dom";
import { useRegisterStore } from "../store/useRegisterStore";
import { useTheme } from "../context/ThemeContext";
import Loader from "./Loader";
import toast from "react-hot-toast";
import {
  FaTrash,
  FaFileExcel,
  FaChevronLeft,
  FaChevronRight,
  FaCalendarAlt,
  FaTimes,
  FaPlus,
  FaHashtag,
  FaGlobe,
  FaClock,
} from "react-icons/fa";
import { HiOutlineArrowLeft, HiOutlinePencilSquare, HiOutlineCheck } from "react-icons/hi2";
import * as XLSX from "xlsx";

const ENTRIES_PER_PAGE = 20;
const WORD_LIMIT = 10;

const truncateText = (text, limit = WORD_LIMIT) => {
  if (text == null || text === "") return "—";
  const str = String(text);
  const words = str.split(/\s+/);
  if (words.length <= limit) return str;
  return words.slice(0, limit).join(" ") + "…";
};

const ViewRegister = () => {
  const { id } = useParams();
  const {
    fields,
    entries,
    totalEntries,
    totalPages,
    currentPage,
    getFields,
    updateLetterNumber,
    getEntries,
    getEntriesForExport,
    addEntry,
    deleteEntry,
  } = useRegisterStore();

  const [formData, setFormData] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [filterDate, setFilterDate] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [showAddRow, setShowAddRow] = useState(false);
  const [editingLetterNo, setEditingLetterNo] = useState(false);
  const [letterNoInput, setLetterNoInput] = useState("");
  const [isSavingLetterNo, setIsSavingLetterNo] = useState(false);

  const { theme } = useTheme();

  const fetchEntries = useCallback(
    async (page = 1, date = filterDate) => {
      setIsLoading(true);
      try {
        await getEntries(id, { page, limit: ENTRIES_PER_PAGE, date });
      } finally {
        setIsLoading(false);
      }
    },
    [id, getEntries, filterDate]
  );

  useEffect(() => {
    getFields(id);
  }, [id, getFields]);

  useEffect(() => {
    let active = true;
    const loadEntries = async () => {
      await Promise.resolve();
      if (!active) return;
      await fetchEntries(1, filterDate);
    };
    loadEntries();
    return () => {
      active = false;
    };
  }, [id, filterDate, fetchEntries]);

  const handlePageChange = (page) => {
    fetchEntries(page, filterDate);
  };

  if (!fields || entries === null) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <Loader />
      </div>
    );
  }

  const fieldList = fields.fields || [];
  const registerName = fields.registerName || "Register";
  const startLetterNumber = fields.startLetterNumber ?? fields.startSerialNumber ?? 1;
  const nextLetterNumber =
    fields.nextLetterNumber ??
    fields.nextSerialNumber ??
    fields.startLetterNumber ??
    fields.startSerialNumber ??
    totalEntries + 1;

  const handleSaveLetterNumber = async () => {
    const parsed = Number(letterNoInput);
    if (letterNoInput === "" || !Number.isInteger(parsed) || parsed < 0) {
      toast.error("Enter a valid non-negative whole number");
      return;
    }
    setIsSavingLetterNo(true);
    try {
      await updateLetterNumber(id, parsed);
      toast.success(`Next letter number set to #${parsed}`);
      setEditingLetterNo(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update letter number");
    } finally {
      setIsSavingLetterNo(false);
    }
  };

  const handleInputChange = (fieldName, value) => {
    setFormData((prev) => ({ ...prev, [fieldName]: value }));
  };

  const resetForm = () => {
    const reset = {};
    fieldList.forEach((f) => {
      reset[f.name] = "";
    });
    setFormData(reset);
  };

  const handleSubmit = async () => {
    const hasValue = Object.values(formData).some((v) => String(v).trim() !== "");
    if (!hasValue) {
      toast.error("Please fill in at least one field");
      return;
    }

    setIsSubmitting(true);
    try {
      const data = {};
      Object.entries(formData).forEach(([key, val]) => {
        const strVal = String(val).trim();
        if (strVal !== "") data[key] = strVal;
      });
      await addEntry(id, data, filterDate);
      toast.success("Entry added successfully");
      resetForm();
      setShowAddRow(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to add entry");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSubmit();
    if (e.key === "Escape") {
      setShowAddRow(false);
      resetForm();
    }
  };

  const getInputType = (fieldType) => {
    switch (fieldType) {
      case "Number":
        return "number";
      case "Date":
        return "date";
      default:
        return "text";
    }
  };

  const handleExportExcel = async () => {
    try {
      const allEntries = await getEntriesForExport(id, filterDate);
      if (!allEntries || allEntries.length === 0) {
        toast.error("No entries to export");
        return;
      }

      const rows = allEntries.map((entry, index) => {
        const row = {
          "Letter No.":
            entry.letterNumber ?? entry.serialNumber ?? allEntries.length - index,
        };
        fieldList.forEach((field) => {
          row[field.name] = entry.data?.[field.name] ?? "";
        });
        row["IP"] = entry.systemIP || "";
        row["Created"] = entry.createdAt
          ? new Date(entry.createdAt).toLocaleString()
          : "";
        return row;
      });

      const worksheet = XLSX.utils.json_to_sheet(rows);
      const workbook = XLSX.utils.book_new();

      let sheetName = registerName.replace(/[\\/*?:[\]]/g, "").substring(0, 31);
      if (!sheetName.trim()) sheetName = "Export";

      let fileName = registerName.replace(/[\\/*?:"<>|]/g, "") || "Export";

      XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
      XLSX.writeFile(workbook, `${fileName}.xlsx`);
      toast.success("Exported to Excel");
    } catch {
      toast.error("Failed to export");
    }
  };

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage + 1 < maxVisible) {
      startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }
    return pages;
  };

  const startEntry = totalEntries === 0 ? 0 : (currentPage - 1) * ENTRIES_PER_PAGE + 1;
  const endEntry = Math.min(currentPage * ENTRIES_PER_PAGE, totalEntries);

  return (
    <div className="min-h-screen w-full pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent)] mb-5"
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          Back to Registers
        </Link>

        {/* Header Card */}
        <div className="glass-panel rounded-2xl p-5 sm:p-6 mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div
                className="w-13 h-13 rounded-2xl flex items-center justify-center text-xl font-extrabold shrink-0 border"
                style={{
                  backgroundColor: "var(--accent-dim)",
                  borderColor: "var(--accent-glow)",
                  color: "var(--accent)",
                }}
              >
                {registerName.charAt(0).toUpperCase()}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {registerName}
                  </h1>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold border"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-color)",
                      color: "var(--text-secondary)",
                    }}
                  >
                    Start Letter No. #{startLetterNumber}
                  </span>
                  <span
                    className="px-2.5 py-0.5 rounded-full text-xs font-mono font-semibold border"
                    style={{
                      backgroundColor: "var(--accent-dim)",
                      borderColor: "var(--accent-glow)",
                      color: "var(--accent)",
                    }}
                  >
                    Next Letter No. #{nextLetterNumber}
                  </span>
                  {editingLetterNo ? (
                    <div className="inline-flex items-center gap-1.5">
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={letterNoInput}
                        onChange={(e) => setLetterNoInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter") handleSaveLetterNumber();
                          if (e.key === "Escape") setEditingLetterNo(false);
                        }}
                        placeholder={String(nextLetterNumber)}
                        className="ui-input w-24 px-2.5 py-1 text-xs font-mono tabular-nums"
                        autoFocus
                      />
                      <button
                        type="button"
                        onClick={handleSaveLetterNumber}
                        disabled={isSavingLetterNo}
                        title="Save starting/next letter number"
                        className="p-1.5 rounded-lg cursor-pointer disabled:opacity-50"
                        style={{
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-contrast)",
                        }}
                      >
                        <HiOutlineCheck className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingLetterNo(false)}
                        className="p-1.5 rounded-lg border cursor-pointer text-[var(--text-muted)]"
                        style={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-color)",
                        }}
                      >
                        <FaTimes size={10} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setLetterNoInput(String(nextLetterNumber));
                        setEditingLetterNo(true);
                      }}
                      title="Change starting / next letter number"
                      className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border cursor-pointer hover:border-[var(--border-hover)] text-[var(--text-muted)] hover:text-[var(--accent)]"
                      style={{
                        backgroundColor: "var(--bg-surface)",
                        borderColor: "var(--border-color)",
                      }}
                    >
                      <HiOutlinePencilSquare className="w-3.5 h-3.5" />
                      <span>Set Letter No.</span>
                    </button>
                  )}
                </div>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  {filterDate ? (
                    <>
                      <span className="font-semibold" style={{ color: "var(--accent)" }}>
                        {totalEntries}
                      </span>{" "}
                      {totalEntries === 1 ? "entry" : "entries"} on{" "}
                      {new Date(filterDate + "T00:00:00").toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </>
                  ) : (
                    <>
                      <span className="font-semibold" style={{ color: "var(--accent)" }}>
                        {totalEntries}
                      </span>{" "}
                      total {totalEntries === 1 ? "entry" : "entries"} · {fieldList.length}{" "}
                      {fieldList.length === 1 ? "column" : "columns"}
                    </>
                  )}
                </p>
              </div>
            </div>

            {/* Toolbar Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              {(totalEntries > 0 || filterDate) && (
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl border"
                  style={{
                    backgroundColor: "var(--bg-surface)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  <FaCalendarAlt size={13} style={{ color: "var(--accent)" }} />
                  <input
                    type="date"
                    value={filterDate}
                    onChange={(e) => setFilterDate(e.target.value)}
                    className="bg-transparent text-xs sm:text-sm outline-none text-[var(--text-primary)]"
                    style={{ colorScheme: theme === "dark" ? "dark" : "light" }}
                  />
                  {filterDate && (
                    <button
                      type="button"
                      onClick={() => setFilterDate("")}
                      className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold rounded-md cursor-pointer"
                      style={{
                        color: "var(--danger)",
                        backgroundColor: "var(--danger-dim)",
                      }}
                    >
                      <FaTimes size={9} />
                      Clear
                    </button>
                  )}
                </div>
              )}

              {totalEntries > 0 && (
                <button
                  type="button"
                  onClick={handleExportExcel}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl border cursor-pointer hover:opacity-90"
                  style={{
                    color: "var(--success)",
                    backgroundColor: "var(--success-dim)",
                    borderColor: "color-mix(in srgb, var(--success) 30%, transparent)",
                  }}
                >
                  <FaFileExcel size={14} />
                  Export Excel
                </button>
              )}

              {fieldList.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowAddRow((prev) => !prev)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold rounded-xl cursor-pointer transition-all"
                  style={
                    showAddRow
                      ? {
                          backgroundColor: "var(--bg-surface-hover)",
                          color: "var(--text-primary)",
                          border: "1px solid var(--border-color)",
                        }
                      : {
                          backgroundColor: "var(--accent)",
                          color: "var(--accent-contrast)",
                          boxShadow: "var(--shadow-glow)",
                        }
                  }
                >
                  <FaPlus
                    size={12}
                    className={`transition-transform duration-200 ${showAddRow ? "rotate-45" : ""}`}
                  />
                  {showAddRow ? "Close" : "Add Entry"}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Empty Schema Notice */}
        {fieldList.length === 0 ? (
          <div className="glass-panel rounded-2xl py-20 px-6 flex flex-col items-center justify-center text-center">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 border"
              style={{
                backgroundColor: "var(--accent-dim)",
                borderColor: "var(--accent-glow)",
                color: "var(--accent)",
              }}
            >
              <FaHashtag size={22} />
            </div>
            <p className="text-base font-semibold text-[var(--text-primary)]">
              No fields configured for this register
            </p>
            <p className="text-sm mt-1 text-[var(--text-muted)]">
              Set up field headers to start adding entries.
            </p>
          </div>
        ) : (
          <>
            {/* Add Entry Form Panel */}
            {showAddRow && (
              <div
                className="glass-panel rounded-2xl p-5 sm:p-6 mb-6 border"
                style={{
                  borderColor: "var(--accent-glow)",
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center"
                      style={{
                        backgroundColor: "var(--accent-dim)",
                        color: "var(--accent)",
                      }}
                    >
                      <FaPlus size={11} />
                    </span>
                    <span
                      className="text-xs font-bold tracking-wider uppercase"
                      style={{ color: "var(--accent)" }}
                    >
                      New Entry · Assigned Letter No. #{nextLetterNumber}
                    </span>
                  </div>
                  <span className="text-xs text-[var(--text-muted)] hidden sm:inline">
                    Press{" "}
                    <kbd
                      className="px-1.5 py-0.5 text-[10px] font-mono rounded border"
                      style={{
                        borderColor: "var(--border-color)",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    >
                      Enter
                    </kbd>{" "}
                    to submit ·{" "}
                    <kbd
                      className="px-1.5 py-0.5 text-[10px] font-mono rounded border"
                      style={{
                        borderColor: "var(--border-color)",
                        backgroundColor: "var(--bg-surface)",
                      }}
                    >
                      Esc
                    </kbd>{" "}
                    to cancel
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 items-end">
                  {fieldList.map((field) => (
                    <div key={field._id}>
                      <label className="block text-xs font-semibold uppercase tracking-wide text-[var(--text-secondary)] mb-1.5">
                        {field.name}
                        <span className="ml-1.5 text-[10px] font-mono text-[var(--text-muted)]">
                          ({field.type})
                        </span>
                      </label>
                      {field.type === "Boolean" ? (
                        <select
                          value={formData[field.name] || ""}
                          onChange={(e) => handleInputChange(field.name, e.target.value)}
                          onKeyDown={handleKeyDown}
                          className="ui-input px-3.5 py-2.5 text-sm cursor-pointer"
                        >
                          <option
                            value=""
                            style={{
                              backgroundColor: theme === "dark" ? "#0f1726" : "#ffffff",
                              color: theme === "dark" ? "#f1f5f9" : "#0f172a",
                            }}
                          >
                            Select value...
                          </option>
                          <option
                            value="true"
                            style={{
                              backgroundColor: theme === "dark" ? "#0f1726" : "#ffffff",
                              color: theme === "dark" ? "#f1f5f9" : "#0f172a",
                            }}
                          >
                            True
                          </option>
                          <option
                            value="false"
                            style={{
                              backgroundColor: theme === "dark" ? "#0f1726" : "#ffffff",
                              color: theme === "dark" ? "#f1f5f9" : "#0f172a",
                            }}
                          >
                            False
                          </option>
                        </select>
                      ) : (
                        <input
                          type={getInputType(field.type)}
                          value={formData[field.name] || ""}
                          onChange={(e) => handleInputChange(field.name, e.target.value)}
                          onKeyDown={handleKeyDown}
                          placeholder={`Enter ${field.name.toLowerCase()}`}
                          className="ui-input px-3.5 py-2.5 text-sm"
                          style={{
                            colorScheme: theme === "dark" ? "dark" : "light",
                          }}
                        />
                      )}
                    </div>
                  ))}

                  <div className="flex items-center gap-2 sm:col-span-2 lg:col-span-1">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="w-full sm:w-auto px-6 py-2.5 text-sm font-semibold rounded-xl cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed whitespace-nowrap"
                      style={{
                        backgroundColor: "var(--accent)",
                        color: "var(--accent-contrast)",
                        boxShadow: "var(--shadow-glow)",
                      }}
                    >
                      {isSubmitting ? "Saving..." : "Save Entry"}
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Data Table */}
            <div className="relative glass-panel rounded-2xl overflow-hidden">
              {isLoading && entries?.length > 0 && (
                <div
                  className="absolute inset-0 backdrop-blur-[2px] z-20 flex items-center justify-center"
                  style={{ backgroundColor: "rgba(0,0,0,0.14)" }}
                >
                  <div
                    className="w-7 h-7 rounded-full animate-spin"
                    style={{
                      border: "2.5px solid var(--accent-dim)",
                      borderTopColor: "var(--accent)",
                    }}
                  />
                </div>
              )}

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr
                      className="border-b"
                      style={{
                        backgroundColor: "var(--bg-table-head)",
                        borderColor: "var(--border-color)",
                      }}
                    >
                      <th
                        className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap"
                        style={{ color: "var(--accent)" }}
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <FaHashtag size={10} />
                          Letter No.
                        </span>
                      </th>
                      {fieldList.map((field) => (
                        <th
                          key={field._id}
                          className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap text-[var(--text-secondary)]"
                        >
                          {field.name}
                        </th>
                      ))}
                      <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <FaGlobe size={10} />
                          IP Address
                        </span>
                      </th>
                      <th className="px-5 py-4 text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap text-[var(--text-secondary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <FaClock size={10} />
                          Created
                        </span>
                      </th>
                      <th className="px-5 py-4 w-12" />
                    </tr>
                  </thead>

                  <tbody className="divide-y" style={{ borderColor: "var(--border-subtle)" }}>
                    {isLoading && (!entries || entries.length === 0) ? (
                      <tr>
                        <td colSpan={fieldList.length + 4} className="py-20">
                          <Loader />
                        </td>
                      </tr>
                    ) : entries.length === 0 ? (
                      <tr>
                        <td colSpan={fieldList.length + 4} className="px-5 py-20 text-center">
                          <div className="flex flex-col items-center gap-3">
                            <div
                              className="w-12 h-12 rounded-xl flex items-center justify-center border"
                              style={{
                                backgroundColor: "var(--bg-surface)",
                                borderColor: "var(--border-color)",
                                color: "var(--text-muted)",
                              }}
                            >
                              <FaPlus size={15} />
                            </div>
                            <p className="text-sm font-medium text-[var(--text-secondary)]">
                              {filterDate ? "No entries found for this date" : "No entries yet"}
                            </p>
                            {!filterDate && (
                              <button
                                type="button"
                                onClick={() => setShowAddRow(true)}
                                className="text-xs font-semibold cursor-pointer hover:underline"
                                style={{ color: "var(--accent)" }}
                              >
                                Add your first entry →
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ) : (
                      entries.map((entry, index) => {
                        const letterNoDisplay =
                          entry.letterNumber ??
                          entry.serialNumber ??
                          totalEntries - ((currentPage - 1) * ENTRIES_PER_PAGE + index);

                        return (
                          <tr
                            key={entry._id}
                            className="group/row relative transition-colors hover:bg-[var(--bg-table-row-hover)]"
                            style={{ borderColor: "var(--border-subtle)" }}
                          >
                            <td className="relative px-5 py-3.5">
                              <div
                                className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-0 rounded-r-full transition-all duration-200 group-hover/row:h-6 opacity-0 group-hover/row:opacity-100"
                                style={{ backgroundColor: "var(--accent)" }}
                              />
                              <span
                                className="text-xs font-mono font-semibold tabular-nums"
                                style={{ color: "var(--accent)" }}
                              >
                                #{letterNoDisplay}
                              </span>
                            </td>

                            {fieldList.map((field) => {
                              const rawValue = entry.data?.[field.name];
                              const fullText = rawValue != null ? String(rawValue) : "";
                              const displayText = truncateText(rawValue);
                              const isTruncated = displayText !== fullText && displayText !== "—";

                              return (
                                <td
                                  key={field._id}
                                  className="px-5 py-3.5 text-sm text-[var(--text-primary)] max-w-[260px]"
                                  title={isTruncated ? fullText : undefined}
                                >
                                  <span
                                    className={
                                      isTruncated
                                        ? "cursor-help border-b border-dotted border-[var(--text-muted)]"
                                        : ""
                                    }
                                  >
                                    {displayText}
                                  </span>
                                </td>
                              );
                            })}

                            <td className="px-5 py-3.5">
                              <span
                                className="inline-flex items-center px-2.5 py-1 text-xs font-mono rounded-lg border"
                                style={{
                                  backgroundColor: "var(--bg-surface)",
                                  borderColor: "var(--border-color)",
                                  color: "var(--text-secondary)",
                                }}
                              >
                                {entry.systemIP || "—"}
                              </span>
                            </td>

                            <td className="px-5 py-3.5 text-xs whitespace-nowrap text-[var(--text-muted)]">
                              {entry.createdAt
                                ? new Date(entry.createdAt).toLocaleString("en-US", {
                                    month: "short",
                                    day: "numeric",
                                    year: "numeric",
                                    hour: "2-digit",
                                    minute: "2-digit",
                                  })
                                : "—"}
                            </td>

                            <td className="px-5 py-3.5 text-right">
                              <button
                                type="button"
                                onClick={async () => {
                                  setDeletingId(entry._id);
                                  try {
                                    await deleteEntry(entry._id, id);
                                    toast.success("Entry deleted");
                                  } catch (err) {
                                    toast.error(err.response?.data?.message || "Failed to delete");
                                  } finally {
                                    setDeletingId(null);
                                  }
                                }}
                                disabled={deletingId === entry._id}
                                aria-label="Delete entry"
                                className="p-2 rounded-lg text-[var(--text-muted)] sm:opacity-0 sm:group-hover/row:opacity-100 hover:text-[var(--danger)] hover:bg-[var(--danger-dim)] transition-all cursor-pointer disabled:opacity-40"
                              >
                                {deletingId === entry._id ? (
                                  <span
                                    className="w-3.5 h-3.5 rounded-full animate-spin block"
                                    style={{
                                      border: "2px solid var(--danger-dim)",
                                      borderTopColor: "var(--danger)",
                                    }}
                                  />
                                ) : (
                                  <FaTrash size={12} />
                                )}
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4 px-1">
                <p className="text-sm text-[var(--text-muted)]">
                  Showing <span className="font-semibold text-[var(--text-primary)]">{startEntry}</span>
                  {" – "}
                  <span className="font-semibold text-[var(--text-primary)]">{endEntry}</span> of{" "}
                  <span className="font-semibold" style={{ color: "var(--accent)" }}>
                    {totalEntries}
                  </span>
                </p>

                <div
                  className="flex items-center gap-1 p-1 rounded-xl border"
                  style={{
                    backgroundColor: "var(--bg-card)",
                    borderColor: "var(--border-color)",
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                    disabled={currentPage === 1}
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <FaChevronLeft size={10} />
                  </button>

                  {getPageNumbers()[0] > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() => handlePageChange(1)}
                        className="flex items-center justify-center w-8 h-8 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] cursor-pointer"
                      >
                        1
                      </button>
                      {getPageNumbers()[0] > 2 && (
                        <span className="px-1 text-xs text-[var(--text-muted)]">···</span>
                      )}
                    </>
                  )}

                  {getPageNumbers().map((page) => (
                    <button
                      key={page}
                      type="button"
                      onClick={() => handlePageChange(page)}
                      className="flex items-center justify-center w-8 h-8 rounded-lg text-xs font-semibold cursor-pointer"
                      style={
                        currentPage === page
                          ? {
                              backgroundColor: "var(--accent)",
                              color: "var(--accent-contrast)",
                              boxShadow: "var(--shadow-glow)",
                            }
                          : {
                              color: "var(--text-muted)",
                            }
                      }
                    >
                      {page}
                    </button>
                  ))}

                  {getPageNumbers()[getPageNumbers().length - 1] < totalPages && (
                    <>
                      {getPageNumbers()[getPageNumbers().length - 1] < totalPages - 1 && (
                        <span className="px-1 text-xs text-[var(--text-muted)]">···</span>
                      )}
                      <button
                        type="button"
                        onClick={() => handlePageChange(totalPages)}
                        className="flex items-center justify-center w-8 h-8 rounded-lg text-xs font-medium text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] cursor-pointer"
                      >
                        {totalPages}
                      </button>
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                    disabled={currentPage === totalPages}
                    className="flex items-center justify-center w-8 h-8 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-surface-hover)] disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <FaChevronRight size={10} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ViewRegister;
