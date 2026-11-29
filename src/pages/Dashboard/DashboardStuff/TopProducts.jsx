import React from "react";
import { Link } from "react-router-dom";
import { HiStar, HiTrendingUp } from "react-icons/hi";
import { getImageUrl } from "../../../utils/getImageUrl";

const TopNews = ({ news = [], mostPurchasedProducts = [] }) => {
  const items =
    mostPurchasedProducts.length > 0 ? mostPurchasedProducts : news;

  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-gray-100 dark:border-slate-700/80 p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <HiTrendingUp className="text-blue-600 text-xl" />
            Top Featured & Purchased
          </h2>
          <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
            Top trending items in your store
          </p>
        </div>
      </div>

      <div className="max-h-[420px] overflow-y-auto space-y-3">
        {items && items.length > 0 ? (
          items.map((item, index) => (
            <div
              key={item.id}
              className="flex items-center justify-between p-3 rounded-xl border border-gray-50 dark:border-slate-700/60 hover:bg-gray-50/80 dark:hover:bg-slate-700/30 transition gap-3"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-6 h-6 rounded-full bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold flex items-center justify-center shrink-0">
                  {index + 1}
                </span>

                {item.thumbnail ? (
                  <img
                    src={getImageUrl(item.thumbnail)}
                    alt={item.title}
                    className="w-10 h-10 rounded-lg object-cover bg-gray-50 shrink-0 border border-gray-200 dark:border-slate-600"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-lg bg-blue-50 dark:bg-blue-900/30 text-blue-600 text-xs font-bold flex items-center justify-center shrink-0">
                    <HiStar />
                  </div>
                )}

                <div className="min-w-0">
                  <p className="font-semibold text-gray-800 dark:text-white text-xs truncate">
                    {item.title}
                  </p>
                  <p className="text-[11px] text-gray-400 truncate">
                    {item.category?.name || "Product"}
                  </p>
                </div>
              </div>

              <div className="flex flex-col items-end shrink-0">
                <span className="font-bold text-gray-900 dark:text-white text-xs">
                  ৳{item.discountPrice || item.price || "0.00"}
                </span>
                <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold">
                  Featured
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="py-12 text-center text-gray-400 text-xs">
            No trending products to show yet.
          </div>
        )}
      </div>
    </div>
  );
};

export default TopNews;
