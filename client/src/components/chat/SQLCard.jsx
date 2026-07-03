import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { format } from "sql-formatter";
import toast from "react-hot-toast";

import {
  HiOutlineClipboard,
  HiOutlineArrowDownTray,
  HiOutlineBookmark,
  HiOutlineCodeBracket,
  HiCheck,
  HiPlay,
  HiSparkles,
} from "react-icons/hi2";

import EditableSQL from "./EditableSQL";
import ResultTable from "./ResultTable";

export default function SQLCard({ sql }) {
  const [copied, setCopied] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [editorSQL, setEditorSQL] = useState(sql);

  useEffect(() => {
    setEditorSQL(sql);
  }, [sql]);

  const demoRows = [
    { ID: 1, Name: "John", Salary: 50000, Department: "IT" },
    { ID: 2, Name: "Alice", Salary: 62000, Department: "HR" },
    { ID: 3, Name: "David", Salary: 72000, Department: "Finance" },
  ];

  const copySQL = async () => {
    try {
      await navigator.clipboard.writeText(editorSQL);
      setCopied(true);
      toast.success("SQL copied");

      setTimeout(() => setCopied(false), 1500);
    } catch {
      toast.error("Failed to copy SQL");
    }
  };

  const downloadSQL = () => {
    const blob = new Blob([editorSQL], { type: "text/sql" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "query.sql";
    a.click();

    URL.revokeObjectURL(url);
    toast.success("SQL downloaded");
  };

  const formatSQL = () => {
    try {
      const formatted = format(editorSQL);
      setEditorSQL(formatted);
      toast.success("SQL formatted");
    } catch {
      toast.error("Invalid SQL");
    }
  };

  const runQuery = () => {
    toast.success("Query executed");
    setShowResult(true);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="w-full overflow-hidden rounded-2xl border border-white/10 bg-[#141414] shadow-2xl"
    >
      <div className="sticky top-0 z-10 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#181818]/95 px-5 py-3 backdrop-blur">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15">
            <HiOutlineCodeBracket className="text-xl text-primary" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white">Generated SQL</h3>
            <p className="text-xs text-zinc-500">Editable SQL Workspace</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={copySQL}
            className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            {copied ? (
              <HiCheck size={18} className="text-green-400" />
            ) : (
              <HiOutlineClipboard size={18} />
            )}
          </button>

          <button
            onClick={downloadSQL}
            className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <HiOutlineArrowDownTray size={18} />
          </button>

          <button
            onClick={formatSQL}
            className="flex items-center gap-2 rounded-lg bg-white/5 px-3 py-2 text-sm text-zinc-300 transition hover:bg-primary/20 hover:text-primary"
          >
            <HiSparkles size={16} />
            Format
          </button>

          <button
            onClick={() => toast("⭐ Save feature coming soon")}
            className="rounded-lg p-2 text-zinc-400 transition hover:bg-white/5 hover:text-white"
          >
            <HiOutlineBookmark size={18} />
          </button>

          <button
            onClick={runQuery}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white transition hover:brightness-110"
          >
            <HiPlay size={16} />
            Run
          </button>
        </div>
      </div>

      <div className="p-5">
        <EditableSQL value={editorSQL} onChange={setEditorSQL} />
      </div>

      {showResult && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="border-t border-white/10 p-5"
        >
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-lg font-semibold text-white">Query Results</h3>
              <p className="text-sm text-zinc-500">3 rows returned successfully</p>
            </div>

            <div className="rounded-lg bg-green-500/10 px-3 py-1 text-xs font-medium text-green-400">
              Success
            </div>
          </div>

          <ResultTable rows={demoRows} />
        </motion.div>
      )}

      <div className="border-t border-white/10 bg-[#181818] px-5 py-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs text-zinc-500">
            SQL Copilot AI • Editable Workspace
          </p>

          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
            <span className="text-xs text-zinc-500">Ready</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}