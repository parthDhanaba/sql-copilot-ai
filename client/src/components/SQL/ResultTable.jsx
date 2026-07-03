export default function ResultTable({ rows = [] }) {
  if (!rows.length) return null;

  const columns = Object.keys(rows[0]);

  return (
    <div className="mt-6 overflow-hidden rounded-xl border border-white/10">

      <table className="w-full text-sm">

        <thead className="bg-[#1B1B1B]">

          <tr>

            {columns.map((col) => (

              <th
                key={col}
                className="border-b border-white/10 px-4 py-3 text-left text-zinc-300"
              >
                {col}
              </th>

            ))}

          </tr>

        </thead>

        <tbody>

          {rows.map((row, index) => (

            <tr
              key={index}
              className="border-b border-white/5 hover:bg-white/5"
            >

              {columns.map((col) => (

                <td
                  key={col}
                  className="px-4 py-3 text-zinc-200"
                >
                  {String(row[col])}
                </td>

              ))}

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}