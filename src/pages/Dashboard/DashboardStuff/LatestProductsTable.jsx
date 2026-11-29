import React from "react";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { getImageUrl } from "../../../utils/getImageUrl";

const LatestNewsTable = ({ latestNews = [], latestProducts = [] }) => {
  const items = latestProducts.length > 0 ? latestProducts : latestNews;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700/80 p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Latest Products
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Recently added catalog items
          </p>
        </div>
        <Link
          to="/dashboard/products"
          className="text-xs font-semibold text-blue-600 dark:text-blue-400 hover:underline"
        >
          View all
        </Link>
      </div>

      <div className="overflow-x-auto max-h-[420px]">
        <table className="w-full text-left text-sm border-collapse">
          <thead className="border-b border-gray-100 dark:border-slate-700 sticky top-0 bg-white dark:bg-slate-800 z-10 text-xs text-gray-500 uppercase tracking-wider font-semibold">
            <tr>
              <th className="py-3 px-3">Product</th>
              <th className="py-3 px-3">Category</th>
              <th className="py-3 px-3">Price</th>
              <th className="py-3 px-3">Stock</th>
              <th className="py-3 px-3">Added Date</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-50 dark:divide-slate-700/60">
            {items && items.length > 0 ? (
              items.map((item) => (
                <tr
                  key={item.id}
                  className="hover:bg-gray-50/70 dark:hover:bg-slate-700/40 transition"
                >
                  <td className="py-3 px-3 flex items-center gap-3">
                    {item.thumbnail ? (
                      <img
                        src={getImageUrl(item.thumbnail)}
                        alt={item.title}
                        className="w-10 h-10 rounded-lg object-cover border border-gray-200 dark:border-slate-600 bg-gray-50"
                      />
                    ) : (
                      <div className="w-10 h-10 rounded-lg bg-gray-100 dark:bg-slate-700 flex items-center justify-center text-gray-400 text-[10px] font-bold">
                        SUN
                      </div>
                    )}
                    <div>
                      <p className="font-semibold text-gray-800 dark:text-white max-w-xs truncate text-sm">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-gray-400">
                        {item.sku || `ID: #${item.id}`}
                      </p>
                    </div>
                  </td>

                  <td className="py-3 px-3">
                    <span className="inline-block bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-300 px-2.5 py-0.5 rounded-full text-xs font-medium">
                      {item.category?.name || "Uncategorized"}
                    </span>
                  </td>

                  <td className="py-3 px-3 font-semibold text-gray-900 dark:text-gray-100">
                    {item.discountPrice ? (
                      <div>
                        <span className="text-blue-600">৳{item.discountPrice}</span>
                        <span className="text-xs text-gray-400 line-through ml-1.5">
                          ৳{item.price}
                        </span>
                      </div>
                    ) : (
                      <span>৳{item.price ?? "0.00"}</span>
                    )}
                  </td>

                  <td className="py-3 px-3">
                    <span
                      className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${
                        item.stock > 0
                          ? "bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                          : "bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300"
                      }`}
                    >
                      {item.stock > 0 ? `${item.stock} in stock` : "Out of stock"}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-xs text-gray-500 dark:text-gray-400">
                    {item.createdAt
                      ? format(new Date(item.createdAt), "dd MMM yyyy")
                      : "-"}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-10 text-center text-gray-400">
                  No products added yet. Click "+ Add Product" to get started!
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LatestNewsTable;
