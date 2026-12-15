import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { HiArrowLeft, HiEye, HiSearch } from "react-icons/hi";
import api from "../../config/api";
import useProducts from "../../hooks/useProducts";
import useCategory from "../../hooks/useCategory";
import { getImageUrl } from "../../utils/getImageUrl";
import { childrenOf, pathTo, productCount, topLevel } from "../../utils/categoryTree";
import { revealItem } from "../../utils/motion";
import SiteHeader from "../../components/SiteHeader";

const CategoryProducts = () => {
  const { slug } = useParams();
  const isAll = slug === "all";

  const { products, loading, total, fetchProducts } = useProducts();
  const { categories, getCategories } = useCategory();
  const [category, setCategory] = useState(null);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  useEffect(() => {
    setPage(1);
    setSearch("");
    window.scrollTo(0, 0);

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

  // Where this category sits in the catalog.
  const trail = category?.id ? pathTo(categories, categories.find((c) => c.id === category.id) || category) : [];
  const parent = trail.length > 1 ? trail[trail.length - 2] : null;
  const activeRootId = trail[0]?.id;
  const roots = topLevel(categories);
  const allCount = roots.reduce((sum, c) => sum + productCount(categories, c.id), 0);
  const tabs = [{ id: "all", name: "All Products", slug: "all", count: allCount }].concat(
    roots.map((c) => ({ ...c, count: productCount(categories, c.id) })),
  );

  // Sub-category chips: this category's children, or its siblings when it has none.
  const chipParent = category?.id && childrenOf(categories, category.id).length > 0 ? category : parent;
  const chips = chipParent ? childrenOf(categories, chipParent.id) : [];

  return (
    <div className="min-h-screen bg-[#0c0d10] text-slate-100 flex flex-col">
      <SiteHeader />

      {/* Banner: title with back arrow, then the catalog tabs */}
      <section className="relative overflow-hidden border-b border-[#282c35] bg-[#08090b]">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <div className="glow-pulse absolute -top-32 left-[8%] w-64 h-[28rem] rotate-[20deg] bg-gradient-to-b from-[#fbe6ba]/25 to-transparent blur-2xl" />
          <div className="glow-pulse absolute -top-32 right-[8%] w-64 h-[28rem] -rotate-[20deg] bg-gradient-to-b from-[#fbe6ba]/25 to-transparent blur-2xl [animation-delay:2.5s]" />
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[#0c0d10] to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-6 text-center">
          {trail.length > 1 && (
            <nav className="fade-up flex items-center justify-center gap-2 text-[11px] uppercase tracking-widest text-slate-400 mb-3">
              {trail.slice(0, -1).map((c) => (
                <React.Fragment key={c.id}>
                  <Link to={`/category/${c.slug}`} className="hover:text-[#f3c26b] transition">
                    {c.name}
                  </Link>
                  <span className="text-slate-600">›</span>
                </React.Fragment>
              ))}
              <span className="text-[#f3c26b]">{category?.name}</span>
            </nav>
          )}

          <div key={slug} className="fade-up flex items-center justify-center gap-3 sm:gap-5">
            <Link
              to={parent ? `/category/${parent.slug}` : "/"}
              aria-label={parent ? `Back to ${parent.name}` : "Back to home"}
              className="text-white/80 hover:text-[#f3c26b] hover:-translate-x-1 transition text-3xl sm:text-5xl"
            >
              <HiArrowLeft />
            </Link>
            <h1 className="text-4xl sm:text-6xl font-black text-white tracking-tight">
              {category?.name || "Category Products"}
            </h1>
          </div>

          {category?.description && (
            <p className="fade-up [animation-delay:120ms] text-slate-400 text-sm mt-3 max-w-2xl mx-auto">
              {category.description}
            </p>
          )}

          <div className="fade-up [animation-delay:200ms] mt-10 mx-auto w-fit max-w-full flex gap-8 sm:gap-10 overflow-x-auto whitespace-nowrap px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((tab) => {
              const isActive = isAll ? tab.id === "all" : tab.id === activeRootId;
              return (
                <Link key={tab.id} to={`/category/${tab.slug}`} className="group text-left shrink-0">
                  <span
                    className={`block text-sm font-black uppercase tracking-wide transition ${
                      isActive ? "text-white" : "text-slate-300 group-hover:text-[#f3c26b]"
                    }`}
                  >
                    {tab.name}
                  </span>
                  <span className="block text-xs text-slate-500 mt-0.5">{tab.count} Products</span>
                  <span
                    className={`block h-0.5 mt-2 bg-[#f3c26b] transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </div>

          {chips.length > 0 && (
            <div className="fade-up [animation-delay:280ms] mt-5 flex flex-wrap items-center justify-center gap-2">
              <Link
                to={`/category/${chipParent.slug}`}
                className={`px-3.5 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-wider transition ${
                  category?.id === chipParent.id
                    ? "bg-[#f3c26b] border-[#f3c26b] text-slate-950"
                    : "border-[#282c35] text-slate-300 hover:border-[#f3c26b] hover:text-[#f3c26b]"
                }`}
              >
                All {chipParent.name}
              </Link>
              {chips.map((c) => (
                <Link
                  key={c.id}
                  to={`/category/${c.slug}`}
                  className={`px-3.5 py-1.5 rounded-full border text-[11px] font-bold uppercase tracking-wider transition ${
                    category?.id === c.id
                      ? "bg-[#f3c26b] border-[#f3c26b] text-slate-950"
                      : "border-[#282c35] text-slate-300 hover:border-[#f3c26b] hover:text-[#f3c26b]"
                  }`}
                >
                  {c.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Product Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
          <p className="text-xs text-slate-400">
            Showing <span className="text-[#f3c26b] font-bold">{total || products.length}</span>{" "}
            {(total || products.length) === 1 ? "product" : "products"}
          </p>
          <div className="relative w-full sm:w-72">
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
        </div>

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
            {products.map((p, index) => (
              <motion.div
                key={p.id}
                {...revealItem(index)}
                className="bg-[#16181d] rounded-2xl border border-[#282c35] hover:border-[#f3c26b]/50 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#f3c26b]/5 transition-[border-color,box-shadow] duration-300 flex flex-col group"
              >
                <Link
                  to={`/product/${p.slug}`}
                  className="relative aspect-square bg-[#0f1013] overflow-hidden block"
                >
                  {p.thumbnail ? (
                    <img
                      src={getImageUrl(p.thumbnail)}
                      alt={p.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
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
                  {/* Slides in on hover, like the Sunford catalog */}
                  <span className="absolute top-2 right-2 w-8 h-8 rounded-full bg-white text-slate-900 flex items-center justify-center shadow opacity-0 translate-x-3 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    <HiEye />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-[#f3c26b] text-slate-950 text-[11px] font-black uppercase tracking-wider text-center py-2.5">
                    View Details
                  </span>
                </Link>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-[11px] font-bold text-[#f3c26b] uppercase tracking-wider">
                      {p.category?.name || category?.name || "Sunstar"}
                    </span>
                    <Link to={`/product/${p.slug}`}>
                      <h3 className="font-semibold text-white text-sm mt-0.5 line-clamp-2 group-hover:text-[#f3c26b] transition">
                        {p.title}
                      </h3>
                    </Link>
                  </div>

                  <Link to={`/product/${p.slug}`} className="mt-3">
                    {p.discountPrice ? (
                      <div className="flex items-baseline gap-1.5">
                        <span className="font-bold text-white text-base">৳{p.discountPrice}</span>
                        <span className="text-xs text-slate-500 line-through">৳{p.price}</span>
                      </div>
                    ) : (
                      <span className="font-bold text-white text-base">৳{p.price}</span>
                    )}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default CategoryProducts;
