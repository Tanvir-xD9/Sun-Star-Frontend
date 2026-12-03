import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { HiArrowLeft, HiEye, HiSearch, HiSparkles } from "react-icons/hi";
import api from "../../config/api";
import useProducts from "../../hooks/useProducts";
import { getImageUrl } from "../../utils/getImageUrl";
import sunstarLogo from "../../assets/SunStarLogo.png";

const CategoryProducts = () => {
  const { slug } = useParams();
  const isAll = slug === "all";

  const { products, loading, total, fetchProducts } = useProducts();
  const [category, setCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
    setSearch("");

    if (isAll) {
      setCategory({
        name: "All Products",
        description: "Browse the complete Sunstar® Japan Technology catalog.",
      });
      return;
    }

    const loadCategory = async () => {
      try {
        const res = await api.get(`/api/category/getCategoryBySlug/${slug}`);
        if (res.data?.success) {
          setCategory(res.data.data);
        } else {
          setCategory(null);
        }
      } catch (err) {
        console.error("Failed to fetch category:", err);
        setCategory(null);
      }
    };

    loadCategory();
  }, [slug, isAll]);

  useEffect(() => {
    if (isAll) {
      fetchProducts({ page, search, limit: 12 });
    } else if (category?.id) {
      fetchProducts({
        page,
        search,
        categoryId: category.id,
        limit: 12,
      });
    }
  }, [isAll, category?.id, page, search, fetchProducts]);

  return (
    <div className="min-h-screen bg-[#0c0d10] text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-[#282c35] bg-[#0f1013]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-6">
            <Link
              to="/#category-showcase"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-[#f3c26b] transition"
            >
              <HiArrowLeft /> Back to Storefront
            </Link>

            <Link to="/" className="flex items-center gap-2">
              <img
                src={sunstarLogo}
                alt="Sunstar Logo"
                className="h-8 w-auto object-contain"
              />
            </Link>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold text-[#f3c26b] uppercase tracking-widest bg-[#f3c26b]/10 px-3 py-1 rounded-full border border-[#f3c26b]/20 mb-3">
                <HiSparkles /> Category Collection
              </div>
              <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
                {category?.name || "Category Products"}
              </h1>
              {category?.description && (
                <p className="text-slate-400 text-sm mt-2 max-w-2xl">
                  {category.description}
                </p>
              )}
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Search in category..."
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setPage(1);
                  }}
                  className="w-full bg-[#16181d] text-white placeholder-slate-400 rounded-xl border border-[#282c35] pl-4 pr-10 py-2.5 text-xs outline-none focus:border-[#f3c26b] transition"
                />
                <HiSearch className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              </div>

              <div className="bg-[#16181d] border border-[#282c35] text-[#f3c26b] px-5 py-2.5 rounded-xl font-bold text-xs shadow-sm flex items-center justify-center whitespace-nowrap">
                Total: {total || products.length} {products.length === 1 ? "item" : "items"}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex-1 w-full">
        {loading ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="animate-pulse bg-[#16181d] rounded-2xl h-72 border border-[#282c35]"
              />
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20 bg-[#16181d] rounded-2xl border border-[#282c35]">
            <h3 className="text-lg font-bold text-slate-200">
              No products found in this category
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Try another search term or return to the main catalog.
            </p>
            <Link
              to="/"
              className="mt-4 inline-block bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] text-slate-950 text-xs font-bold px-5 py-2.5 rounded-xl shadow-md"
            >
              Back to Home
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <div
                key={p.id}
                className="bg-[#16181d] rounded-2xl border border-[#282c35] hover:border-[#f3c26b]/50 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#f3c26b]/5 transition-all duration-300 flex flex-col group"
              >
                <Link
                  to={`/product/${p.slug}`}
                  className="relative aspect-square bg-[#0f1013] overflow-hidden block"
                >
                  {p.thumbnail ? (
                    <img
                      src={getImageUrl(p.thumbnail)}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-slate-500 text-xs font-medium">
                      Sunstar Product
                    </div>
                  )}
                  {p.discountPrice && (
                    <span className="absolute top-2 left-2 bg-[#f3c26b] text-slate-950 text-[10px] font-black px-2 py-0.5 rounded shadow">
                      SALE
                    </span>
                  )}
                </Link>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-[#f3c26b] uppercase tracking-wider">
                      {p.category?.name || category?.name || "Sunstar"}
                    </span>
                    <Link to={`/product/${p.slug}`}>
                      <h3 className="font-semibold text-white text-sm mt-0.5 line-clamp-1 group-hover:text-[#f3c26b] transition">
                        {p.title}
                      </h3>
                    </Link>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <Link to={`/product/${p.slug}`}>
                      {p.discountPrice ? (
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-bold text-white text-base">
                            ৳{p.discountPrice}
                          </span>
                          <span className="text-xs text-slate-500 line-through">
                            ৳{p.price}
                          </span>
                        </div>
                      ) : (
                        <span className="font-bold text-white text-base">
                          ৳{p.price}
                        </span>
                      )}
                    </Link>

                    <Link
                      to={`/product/${p.slug}`}
                      className="p-2 rounded-xl bg-[#282c35] hover:bg-[#f3c26b] text-[#f3c26b] hover:text-slate-950 transition shadow-sm"
                      title="View product details"
                    >
                      <HiEye className="text-lg" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default CategoryProducts;
