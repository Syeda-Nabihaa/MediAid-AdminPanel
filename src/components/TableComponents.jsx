import React from "react";

export default function Table({
  columns,
  data,
  renderActions,
  emptyMessage = "No data found.",
}) {
  return (
    <div className="rounded-xl bg-white shadow">
      <div className="overflow-x-auto">
        <table className="min-w-full whitespace-nowrap">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-3 py-3 text-xs font-semibold uppercase text-gray-700 sm:px-6 sm:py-4 sm:text-sm"
                >
                  {column.label}
                </th>
              ))}

              {renderActions && (
                <th className="px-3 py-3 text-center text-xs font-semibold uppercase text-gray-700 sm:px-6 sm:py-4 sm:text-sm">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((row, index) => (
                <tr
                  key={index}
                  className="border-b border-gray-200 hover:bg-gray-50 transition"
                >
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="max-w-[180px] truncate px-3 py-3 text-sm sm:px-6 sm:py-4"
                    >
                      {column.render
                        ? column.render(row)
                        : row[column.key]}
                    </td>
                  ))}

                  {renderActions && (
                    <td className="px-3 py-3 sm:px-6 sm:py-4">
                      <div className="flex justify-center gap-2">
                        {renderActions(row)}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length + (renderActions ? 1 : 0)}
                  className="py-8 text-center text-gray-500"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}