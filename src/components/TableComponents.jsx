import React from "react";

export default function Table({
  columns,
  data,
  renderActions,
  emptyMessage = "No data found.",
}) {
    
  return (
    <div className="bg-white rounded-xl shadow overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-gray-100">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 text-sm font-semibold uppercase text-gray-700"
                >
                  {column.label}
                </th>
              ))}

              {renderActions && (
                <th className="px-6 py-4 text-center text-sm font-semibold uppercase text-gray-700">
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
                  className="border-b border-gray-300  hover:bg-gray-50 transition"
                >
                  {columns.map((column) => (
                    <td key={column.key} className="px-6 py-4">
                      {column.render
                        ? column.render(row)
                        : row[column.key]}
                    </td>
                  ))}

                  {renderActions && (
                    <td className="px-6 py-4">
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
                  className="text-center py-8 text-gray-500 "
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