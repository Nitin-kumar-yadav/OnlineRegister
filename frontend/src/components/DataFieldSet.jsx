import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaBook, FaTrash, FaPlus, FaHashtag } from "react-icons/fa";
import { HiOutlineArrowLeft, HiOutlineTableCells, HiOutlineSparkles } from "react-icons/hi2";
import toast from "react-hot-toast";
import { useRegisterStore } from "../store/useRegisterStore";
import { useTheme } from "../context/ThemeContext";

const fieldTypes = ["String", "Number", "Date", "Boolean"];

const DataFieldSet = () => {
  const navigate = useNavigate();
  const { CreateRegister, FieldSet } = useRegisterStore();
  const { theme } = useTheme();
  const nextIdRef = useRef(2);

  const [fields, setFields] = useState([{ id: 1, name: "", type: "String" }]);
  const [registerName, setRegisterName] = useState("");
  const [startLetterNumber, setStartLetterNumber] = useState("1");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addField = (e) => {
    e.preventDefault();
    const id = nextIdRef.current++;
    setFields((prev) => [...prev, { id, name: "", type: "String" }]);
  };

  const removeField = (id) => {
    setFields((prev) => prev.filter((field) => field.id !== id));
  };

  const handleNameChange = (id, newName) => {
    setFields((prev) =>
      prev.map((field) => (field.id === id ? { ...field, name: newName } : field))
    );
  };

  const handleTypeChange = (id, newType) => {
    setFields((prev) =>
      prev.map((field) => (field.id === id ? { ...field, type: newType } : field))
    );
  };

  const handleCreateRegister = async (e) => {
    e.preventDefault();

    const trimmedName = registerName.trim();
    if (!trimmedName) {
      toast.error("Please enter a register name");
      return;
    }

    const parsedLetterNo = startLetterNumber === "" ? 1 : Number(startLetterNumber);
    if (!Number.isInteger(parsedLetterNo) || parsedLetterNo < 0) {
      toast.error("Starting letter number must be a non-negative whole number");
      return;
    }

    const validFields = fields
      .map((f) => ({ ...f, name: f.name.trim() }))
      .filter((f) => f.name !== "");

    if (validFields.length === 0) {
      toast.error("Please add at least one field name");
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await CreateRegister(trimmedName, parsedLetterNo);
      if (result) {
        toast.success("Register created successfully");
      }
      const fieldsResponse = await FieldSet(result?._id, validFields);
      if (fieldsResponse) {
        toast.success("Fields configured successfully");
      }
      setRegisterName("");
      setStartLetterNumber("1");
      const resetId = nextIdRef.current++;
      setFields([{ id: resetId, name: "", type: "String" }]);
      navigate("/dashboard");
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || "Failed to create register");
    } finally {
      setIsSubmitting(false);
    }
  };

  const previewFields = fields.filter((f) => f.name.trim() !== "");
  const previewStart =
    startLetterNumber !== "" &&
    Number.isInteger(Number(startLetterNumber)) &&
    Number(startLetterNumber) >= 0
      ? Number(startLetterNumber)
      : 1;

  return (
    <div className="min-h-screen w-full pt-28 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Back Breadcrumb */}
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--accent)] mb-6"
        >
          <HiOutlineArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Main Schema Builder Form */}
          <form
            onSubmit={handleCreateRegister}
            className="lg:col-span-7 glass-panel rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center border"
                style={{
                  backgroundColor: "var(--accent-dim)",
                  borderColor: "var(--accent-glow)",
                  color: "var(--accent)",
                }}
              >
                <HiOutlineTableCells className="w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  Create New Register
                </h1>
                <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                  Define the register title, starting letter number, and custom columns.
                </p>
              </div>
            </div>

            {/* Register Name & Starting Letter Number */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mb-6">
              <div className="sm:col-span-7">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                  Register Name
                </label>
                <div className="relative">
                  <FaBook className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                  <input
                    type="text"
                    placeholder="e.g., Flight Maintenance Log"
                    value={registerName}
                    onChange={(e) => setRegisterName(e.target.value)}
                    className="ui-input pl-10 pr-4 py-2.5 text-sm"
                  />
                </div>
              </div>

              <div className="sm:col-span-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)] mb-2">
                  Start Letter No.
                </label>
                <div className="relative">
                  <FaHashtag className="w-3.5 h-3.5 absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                  <input
                    type="number"
                    min="0"
                    step="1"
                    placeholder="1"
                    value={startLetterNumber}
                    onChange={(e) => setStartLetterNumber(e.target.value)}
                    className="ui-input pl-9 pr-3 py-2.5 text-sm font-mono tabular-nums"
                  />
                </div>
              </div>
            </div>

            <p className="text-xs text-[var(--text-muted)] -mt-3 mb-6">
              Entries will automatically increment starting from{" "}
              <span className="font-mono font-semibold" style={{ color: "var(--accent)" }}>
                #{previewStart}
              </span>{" "}
              (#{previewStart}, #{previewStart + 1}, #{previewStart + 2}…).
            </p>

            {/* Dynamic Fields */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2.5">
                <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  Data Fields ({fields.length})
                </label>
                <span className="text-[11px] text-[var(--text-muted)]">
                  Name &amp; Data Type
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {fields.map((field, index) => (
                  <div
                    key={field.id}
                    className="flex items-center gap-2.5 p-2 rounded-xl border"
                    style={{
                      backgroundColor: "var(--bg-surface)",
                      borderColor: "var(--border-color)",
                    }}
                  >
                    <span
                      className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold shrink-0 tabular-nums"
                      style={{
                        backgroundColor: "var(--accent-dim)",
                        color: "var(--accent)",
                      }}
                    >
                      {index + 1}
                    </span>

                    <input
                      type="text"
                      placeholder={`Field ${index + 1} name`}
                      value={field.name}
                      onChange={(e) => handleNameChange(field.id, e.target.value)}
                      className="ui-input px-3 py-2 text-sm flex-1"
                    />

                    <select
                      value={field.type}
                      onChange={(e) => handleTypeChange(field.id, e.target.value)}
                      className="px-3 py-2 rounded-xl text-xs font-semibold border outline-none cursor-pointer"
                      style={{
                        backgroundColor: "var(--bg-input)",
                        color: "var(--text-primary)",
                        borderColor: "var(--border-color)",
                        minWidth: "96px",
                      }}
                    >
                      {fieldTypes.map((t) => (
                        <option
                          key={t}
                          value={t}
                          style={{
                            backgroundColor: theme === "dark" ? "#0f1726" : "#ffffff",
                            color: theme === "dark" ? "#f1f5f9" : "#0f172a",
                          }}
                        >
                          {t}
                        </option>
                      ))}
                    </select>

                    {fields.length > 1 && (
                      <button
                        type="button"
                        onClick={() => removeField(field.id)}
                        title="Remove field"
                        className="p-2 rounded-lg text-[var(--text-muted)] hover:text-[var(--danger)] hover:bg-[var(--danger-dim)] cursor-pointer shrink-0"
                      >
                        <FaTrash size={12} />
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={addField}
                className="mt-3 w-full py-2.5 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 border border-dashed cursor-pointer hover:border-[var(--border-hover)]"
                style={{
                  borderColor: "var(--border-color)",
                  color: "var(--accent)",
                  backgroundColor: "var(--bg-surface)",
                }}
              >
                <FaPlus size={10} />
                Add Another Field
              </button>
            </div>

            {/* Form Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t" style={{ borderColor: "var(--border-subtle)" }}>
              <Link
                to="/dashboard"
                className="px-5 py-2.5 rounded-xl text-sm font-medium border hover:bg-[var(--bg-surface-hover)]"
                style={{
                  borderColor: "var(--border-color)",
                  color: "var(--text-secondary)",
                }}
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                style={{
                  backgroundColor: "var(--accent)",
                  color: "var(--accent-contrast)",
                  boxShadow: "var(--shadow-glow)",
                }}
              >
                {isSubmitting ? "Creating..." : "Create Register"}
              </button>
            </div>
          </form>

          {/* Live Schema Preview Panel */}
          <aside className="lg:col-span-5 glass-panel rounded-2xl p-6">
            <div className="flex items-center gap-2 mb-4">
              <HiOutlineSparkles className="w-4 h-4" style={{ color: "var(--accent)" }} />
              <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                Live Table Preview
              </h2>
            </div>

            <div
              className="rounded-xl p-4 border mb-4 flex items-center justify-between gap-3"
              style={{
                backgroundColor: "var(--bg-surface)",
                borderColor: "var(--border-color)",
              }}
            >
              <div className="min-w-0">
                <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Register Title
                </p>
                <p className="mt-1 text-base font-bold text-[var(--text-primary)] truncate">
                  {registerName.trim() || "Untitled Register"}
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-[11px] uppercase tracking-wider text-[var(--text-muted)]">
                  Start Letter No.
                </p>
                <p className="mt-1 text-base font-mono font-bold" style={{ color: "var(--accent)" }}>
                  #{previewStart}
                </p>
              </div>
            </div>

            <p className="text-xs font-semibold text-[var(--text-muted)] mb-2.5">
              Resulting Columns
            </p>
            <div className="flex flex-wrap gap-2">
              <span
                className="px-2.5 py-1 rounded-lg text-xs font-mono border"
                style={{
                  backgroundColor: "var(--accent-dim)",
                  borderColor: "var(--accent-glow)",
                  color: "var(--accent)",
                }}
              >
                Letter No. (#{previewStart}, #{previewStart + 1}…)
              </span>

              {previewFields.length === 0 ? (
                <span className="text-xs italic text-[var(--text-muted)] py-1">
                  Add field names to preview columns...
                </span>
              ) : (
                previewFields.map((f) => (
                  <span
                    key={f.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border"
                    style={{
                      backgroundColor: "var(--accent-dim)",
                      borderColor: "var(--accent-glow)",
                      color: "var(--text-primary)",
                    }}
                  >
                    <span>{f.name}</span>
                    <span
                      className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                      style={{
                        backgroundColor: "var(--bg-card-solid)",
                        color: "var(--accent)",
                      }}
                    >
                      {f.type}
                    </span>
                  </span>
                ))
              )}

              <span
                className="px-2.5 py-1 rounded-lg text-xs font-mono border"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-muted)",
                }}
              >
                IP Address
              </span>
              <span
                className="px-2.5 py-1 rounded-lg text-xs font-mono border"
                style={{
                  backgroundColor: "var(--bg-surface)",
                  borderColor: "var(--border-color)",
                  color: "var(--text-muted)",
                }}
              >
                Created
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

export default DataFieldSet;
