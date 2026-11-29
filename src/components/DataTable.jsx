import { Pagination } from "flowbite-react";
import { SyncLoader } from "react-spinners";
import { usePaginationStore } from "../store/paginationStore";

const DataTable = ({
  tableHead,
  tableData,
  columnMapping = {},
  columnAlignment = {},
  actionButtonsConfig = [],
  headerConfig = {
    title: "Table",
    searchPlaceholder: "Search...",
  },
  loading = false,
}) => {
  const { page, limit, totalData, search, setPage, setLimit, setSearch } =
    usePaginationStore();

  const totalPages = Math.max(1, Math.ceil(totalData / limit));
  const startIndex = (page - 1) * limit;
  const getValue = (obj, path) => {
    return path?.split(".").reduce((acc, key) => acc?.[key], obj);
  };

  return (
    <div
      className="
        overflow-hidden
        rounded-2xl
        border
        border-gray-200
        dark:border-slate-800
        bg-white
        dark:bg-slate-900
        text-gray-900
        dark:text-white
        shadow-xl
      "
    >
      {/* Header Bar - Solid Warm Gold Matching CustomModal Header */}
      <div
        className="
          bg-primary-500
          border-b
          border-primary-600
          px-6
          py-3.5
          flex
          flex-col
          lg:flex-row
          justify-between
          items-center
          gap-4
        "
      >
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-white uppercase tracking-wider">Show</span>

          <select
            value={limit}
            onChange={(e) => {
              setLimit(Number(e.target.value));
              setPage(1);
            }}
            className="
              rounded-xl
              border
              border-amber-400
              bg-white
              text-gray-900
              text-xs
              font-semibold
              px-3
              py-1.5
              outline-none
              shadow-sm
              focus:ring-2
              focus:ring-white
              transition
            "
          >
            {[5, 10, 25, 50].map((n) => (
              <option key={n} value={n} className="bg-white text-gray-900">
                {n}
              </option>
            ))}
          </select>

          <span className="text-xs font-bold text-white uppercase tracking-wider">entries</span>
        </div>

        <h2 className="text-lg font-black tracking-wide uppercase text-white drop-shadow-sm">
          {headerConfig.title}
        </h2>

        <div className="w-full lg:w-80 relative">
          <input
            type="text"
            placeholder={headerConfig.searchPlaceholder}
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            className="
              w-full
              rounded-xl
              border
              border-amber-400
              bg-white
              text-gray-900
              placeholder:text-gray-400
              text-xs
              px-4
              py-2
              outline-none
              shadow-sm
              focus:ring-2
              focus:ring-white
              transition
            "
          />
        </div>
      </div>

      {/* Mobile Card View */}
      <div className="block md:hidden p-4 space-y-3 bg-gray-50 dark:bg-slate-950">
        {loading ? (
          <div className="flex justify-center py-10">
            <SyncLoader size={10} color="#f3c26b" />
          </div>
        ) : tableData?.length > 0 ? (
          tableData.map((row, index) => (
            <div
              key={row.id || index}
              className="
                bg-white
                dark:bg-slate-900
                border
                border-gray-200
                dark:border-slate-800
                rounded-2xl
                shadow-sm
                p-4
                space-y-2
              "
            >
              {tableHead.map((col) => {
                if (col === "Action") {
                  return (
                    <div
                      key={col}
                      className="flex justify-end gap-2 mt-3 pt-3 border-t border-gray-100 dark:border-slate-800"
                    >
                      {actionButtonsConfig.map(
                        (btn, i) =>
                          btn.show(row) && (
                            <button
                              key={i}
                              onClick={() => btn.onClick(row)}
                              className="
                                h-9
                                w-9
                                rounded-xl
                                bg-gray-100
                                dark:bg-slate-800
                                hover:bg-primary-500
                                text-gray-700
                                dark:text-gray-300
                                hover:text-slate-950
                                flex
                                items-center
                                justify-center
                                transition
                                shadow-sm
                              "
                            >
                              {btn.icon}
                            </button>
                          ),
                      )}
                    </div>
                  );
                }

                let value;

                if (col === "SL") {
                  value = startIndex + index + 1;
                } else {
                  const key =
                    columnMapping[col] || col.toLowerCase().replace(/\s+/g, "");

                  value = getValue(row, key) ?? "-";
                }

                return (
                  <div
                    key={col}
                    className="flex justify-between items-center gap-4 py-1.5 border-b border-gray-100 dark:border-slate-800 last:border-b-0 text-xs"
                  >
                    <span className="text-gray-600 dark:text-gray-400 font-bold uppercase tracking-wider">
                      {col}
                    </span>

                    <span className="text-right text-gray-900 dark:text-white font-medium break-words max-w-[60%]">
                      {value}
                    </span>
                  </div>
                );
              })}
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500 text-sm">No data found</div>
        )}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="min-w-full">
          <thead
            className="
              bg-gray-50
              dark:bg-slate-800/80
              border-b
              border-gray-200
              dark:border-slate-800
              text-gray-700
              dark:text-gray-300
              uppercase
              text-[11px]
              font-bold
              tracking-wider
            "
          >
            <tr>
              {tableHead.map((col) => {
                const align =
                  columnAlignment[col] === "right"
                    ? "text-right"
                    : columnAlignment[col] === "center"
                      ? "text-center"
                      : "text-left";

                return (
                  <th
                    key={col}
                    className={`
                      px-5
                      py-3.5
                      font-bold
                      whitespace-nowrap
                      ${align}
                    `}
                  >
                    {col}
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody
            className="
              bg-white
              dark:bg-slate-900
              divide-y
              divide-gray-200
              dark:divide-slate-800
            "
          >
            {loading ? (
              <tr>
                <td colSpan={tableHead.length} className="py-12">
                  <div className="flex justify-center items-center w-full">
                    <SyncLoader size={10} color="#f3c26b" />
                  </div>
                </td>
              </tr>
            ) : tableData?.length > 0 ? (
              tableData.map((row, index) => (
                <tr
                  key={row.id || index}
                  className="
                    transition-colors
                    duration-200
                    hover:bg-amber-50/40
                    dark:hover:bg-slate-800/50
                  "
                >
                  {tableHead.map((col) => {
                    if (col === "SL") {
                      return (
                        <td key={col} className="px-5 py-3.5 text-xs text-gray-500 dark:text-gray-400 font-mono">
                          {startIndex + index + 1}
                        </td>
                      );
                    }

                    if (col === "Action") {
                      return (
                        <td key={col} className="px-5 py-3.5">
                          <div className="flex gap-2">
                            {actionButtonsConfig.map(
                              (btn, i) =>
                                btn.show(row) && (
                                  <button
                                    key={i}
                                    onClick={() => btn.onClick(row)}
                                    className="p-2 rounded-xl bg-gray-100 dark:bg-slate-800 hover:bg-primary-500 text-gray-700 dark:text-gray-300 hover:text-slate-950 transition shadow-sm"
                                  >
                                    {btn.icon}
                                  </button>
                                ),
                            )}
                          </div>
                        </td>
                      );
                    }

                    const key =
                      columnMapping[col] ||
                      col.toLowerCase().replace(/\s+/g, "");

                    const value = getValue(row, key);
                    const align =
                      columnAlignment[col] === "right"
                        ? "text-right"
                        : columnAlignment[col] === "center"
                          ? "text-center"
                          : "text-left";

                    if (col.toLowerCase() === "status") {
                      const isPositive =
                        value === "Active" || value === "Approved" || value === true;

                      return (
                        <td key={col} className={`px-5 py-3.5 ${align}`}>
                          <span
                            className={`px-3 py-1 rounded-full text-xs font-bold inline-block ${
                              isPositive
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-300 dark:bg-emerald-500/15 dark:text-emerald-400 dark:border-emerald-500/30"
                                : "bg-red-50 text-red-700 border border-red-300 dark:bg-red-500/15 dark:text-red-400 dark:border-red-500/30"
                            }`}
                          >
                            {value === true ? "Active" : value === false ? "Inactive" : value || "-"}
                          </span>
                        </td>
                      );
                    }

                    return (
                      <td
                        key={col}
                        className={`
                          px-5
                          py-3.5
                          text-xs
                          font-medium
                          text-gray-800
                          dark:text-gray-200
                          ${align}
                        `}
                      >
                        {value ?? "-"}
                      </td>
                    );
                  })}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={tableHead.length} className="py-10 text-center text-gray-500 text-sm">
                  No data found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Footer / Pagination */}
      <div
        className="
          flex flex-col md:flex-row
          items-center
          justify-between
          gap-4
          px-6
          py-4
          border-t
          border-gray-200
          dark:border-slate-800
          bg-gray-50/60
          dark:bg-slate-900
        "
      >
        <div className="text-xs text-gray-600 dark:text-gray-400">
          Showing{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            {totalData === 0 ? 0 : startIndex + 1}
          </span>{" "}
          to{" "}
          <span className="font-bold text-gray-900 dark:text-white">
            {Math.min(page * limit, totalData)}
          </span>{" "}
          of{" "}
          <span className="font-bold text-primary-600 dark:text-[#f3c26b]">
            {totalData}
          </span>{" "}
          entries
        </div>

        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(p) => setPage(p)}
          showIcons
          theme={{
            pages: {
              base: "xs:mt-0 mt-2 inline-flex items-center -space-x-px",
              layout: {
                table: {
                  base: "text-xs text-gray-600 dark:text-gray-400",
                  span: "font-bold text-gray-900 dark:text-white",
                },
              },
              selector: {
                base: "w-8 h-8 flex items-center justify-center text-xs font-bold rounded-lg border border-gray-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700",
                active: "bg-primary-500 text-slate-950 font-black border-primary-500 hover:bg-primary-600 shadow-sm",
                disabled: "opacity-40 cursor-not-allowed",
              },
            },
          }}
        />
      </div>
    </div>
  );
};

export default DataTable;
