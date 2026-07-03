import { motion } from "framer-motion";

export default function ResultTable({ rows = [] }) {
  if (!rows.length) {
    return (
      <div className="rounded-xl border border-dashed border-white/10 p-6 text-center">
        <p className="text-zinc-400">No results available.</p>
      </div>
    );
  }

  const columns = Object.keys(rows[0]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full overflow-hidden rounded-xl border border-white/10"
    >
      <div className="flex items-center justify-between border-b border-white/10 bg-[#181818] px-4 py-3">
        <h3 className="text-sm font-semibold text-white">
          Query Results
        </h3>

        <span className="rounded-full bg-primary/20 px-3 py-1 text-xs font-medium text-primary">
          {rows.length} Rows
        </span>
      </div>

      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse">
          <thead className="bg-[#1E1E1E]">
            <tr>
              {columns.map((column) => (
                <th
                  key={column}
                  className="border-b border-white/10 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-zinc-300"
                >
                  {column}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {rows.map((row, index) => (
              <tr
                key={index}
                className="transition hover:bg-white/5"
              >
                {columns.map((column) => (
                  <td
                    key={column}
                    className="border-b border-white/5 px-4 py-3 text-sm text-zinc-200 whitespace-nowrap"
                  >
                    {String(row[column])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}