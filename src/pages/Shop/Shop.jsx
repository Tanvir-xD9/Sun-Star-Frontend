import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  HiShoppingCart,
  HiSearch,
  HiStar,
  HiSparkles,
  HiShieldCheck,
  HiLightningBolt,
  HiChevronDown,
} from "react-icons/hi";
import { FaFacebookF, FaYoutube, FaWhatsapp } from "react-icons/fa";
import { BiShieldQuarter } from "react-icons/bi";
import useProducts from "../../hooks/useProducts";
import useCategory from "../../hooks/useCategory";
import useCartStore from "../../store/cartStore";
import showToast from "../../utils/toast";
import { getImageUrl } from "../../utils/getImageUrl";
import sunstarLogo from "../../assets/SunStarLogo.png";

const Shop = () => {
  const { products, loading, total, fetchProducts } = useProducts();
  const { categories, getCategories } = useCategory();
  const { addToCart, getTotalItems } = useCartStore();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [page, setPage] = useState(1);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  useEffect(() => {
    fetchProducts({
      page,
      search,
      categoryId: selectedCategory || undefined,
      limit: 12,
    });
  }, [page, search, selectedCategory, fetchProducts]);

  const handleAddToCart = (product, e) => {
    e.preventDefault();
    addToCart(product, 1);
    showToast(`Added ${product.title} to cart!`, "success");
  };

  return (
    <div className="min-h-screen bg-[#0c0d10] text-slate-100 flex flex-col">
      {/* Sunford-Style 2-Tier Glassy & Gold Header */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-sky-500/20 shadow-lg shadow-black/40 text-white">
        {/* Tier 1: Brand Logo + Elongated Search + Socials & Cart */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Brand Logo with Japan Technology */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src={sunstarLogo}
              alt="Sunstar Logo"
              className="h-10 w-auto object-contain drop-shadow-md group-hover:scale-105 transition duration-300"
            />
            <div>
              <div className="flex items-center gap-1">
                <span className="text-2xl font-black tracking-wider text-sunstar-gold">
                  SUNSTAR
                </span>
                <span className="text-[10px] text-sunstar-gold font-bold">®</span>
              </div>
              <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-sunstar-gold -mt-1">
                Japan Technology
              </p>
            </div>
          </Link>

            {/* Elongated Obsidian & Gold Search Bar */}
            <div className="flex-1 max-w-2xl w-full relative">
              <input
                type="text"
                placeholder="Search for products..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                className="w-full bg-[#16181d] text-white placeholder-slate-400 rounded-full border border-[#282c35] pl-5 pr-12 py-2.5 text-sm outline-none focus:border-[#f3c26b] focus:ring-2 focus:ring-[#f3c26b]/20 shadow-inner transition"
              />
              <button
                type="button"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#f3c26b]/15 hover:bg-[#f3c26b] text-[#f3c26b] hover:text-slate-950 flex items-center justify-center transition"
              >
                <HiSearch className="text-base" />
              </button>
            </div>

            {/* Social Icons & Action Icons */}
            <div className="flex items-center gap-4 shrink-0">
              {/* Social Media Links */}
              <div className="hidden sm:flex items-center gap-2 pr-3 border-r border-[#282c35]">
                <a
                  href="#facebook"
                  onClick={(e) => e.preventDefault()}
                  className="w-7 h-7 rounded-full bg-[#16181d] hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center text-xs transition border border-[#282c35]"
                  title="Facebook"
                >
                  <FaFacebookF />
                </a>
                <a
                  href="#youtube"
                  onClick={(e) => e.preventDefault()}
                  className="w-7 h-7 rounded-full bg-[#16181d] hover:bg-red-600 text-slate-300 hover:text-white flex items-center justify-center text-xs transition border border-[#282c35]"
                  title="YouTube"
                >
                  <FaYoutube />
                </a>
                <a
                  href="#whatsapp"
                  onClick={(e) => e.preventDefault()}
                  className="w-7 h-7 rounded-full bg-[#16181d] hover:bg-emerald-600 text-slate-300 hover:text-white flex items-center justify-center text-xs transition border border-[#282c35]"
                  title="WhatsApp"
                >
                  <FaWhatsapp />
                </a>
              </div>

              {/* Merchant Dashboard */}
              <Link
                to="/dashboard/products"
                className="text-xs font-semibold text-[#f3c26b] hover:text-[#fbe6ba] transition hidden lg:block"
              >
                Dashboard
              </Link>

              {/* Cart Button */}
              <div className="relative cursor-pointer p-2 rounded-xl bg-[#16181d] hover:bg-[#f3c26b]/20 border border-[#282c35] text-[#f3c26b] transition">
                <HiShoppingCart className="text-xl" />
                {getTotalItems() > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] text-slate-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center shadow-md">
                    {getTotalItems()}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Tier 2: Category Navigation Menu Strip */}
          <div className="bg-[#0f1013]/90 border-t border-[#282c35] backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-center lg:justify-start gap-1 sm:gap-2 overflow-x-auto py-2.5 scrollbar-none text-xs uppercase font-bold tracking-wider">
              {/* HOME Item */}
              <button
                onClick={() => {
                  setSelectedCategory("");
                  setPage(1);
                }}
                className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 ${
                  selectedCategory === ""
                    ? "text-slate-950 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] font-black shadow-md shadow-[#f3c26b]/20"
                    : "text-slate-300 hover:text-[#f3c26b] hover:bg-[#16181d]"
                }`}
              >
                HOME
              </button>

              {/* Dynamic Sunford Categories */}
              {categories?.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setPage(1);
                  }}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 flex items-center gap-1 ${
                    selectedCategory === cat.id
                      ? "text-slate-950 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] font-black shadow-md shadow-[#f3c26b]/20"
                      : "text-slate-300 hover:text-[#f3c26b] hover:bg-[#16181d]"
                  }`}
                >
                  <span>{cat.name}</span>
                  <HiChevronDown className="text-[10px] opacity-60" />
                </button>
              ))}

              <button
                onClick={() => {
                  setSelectedCategory("");
                  setPage(1);
                }}
                className="px-3 py-1.5 rounded-lg whitespace-nowrap text-slate-400 hover:text-[#f3c26b] transition hidden sm:block"
              >
                CONTACT
              </button>
            </div>
          </div>
        </header>

        {/* Main Body */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 w-full">
          {/* Circular Category Showcase Strip - High-contrast Japanese Craft Aesthetic */}
          <div className="mb-14 relative bg-gradient-to-b from-[#16181d] to-[#0f1013] border border-[#282c35] rounded-3xl p-6 sm:p-8 shadow-2xl">
            {/* Header info */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8 pb-4 border-b border-[#282c35]">
              <div>
                <div className="inline-flex items-center gap-2 text-[11px] font-bold text-[#f3c26b] uppercase tracking-widest bg-[#f3c26b]/10 px-3 py-1 rounded-full border border-[#f3c26b]/20 mb-1.5">
                  <HiSparkles /> JAPAN STANDARD COLLECTIONS
                </div>
                <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  Featured Product Categories
                </h2>
                <p className="text-xs text-slate-400 mt-1">
                  Explore heavy-duty rechargeable gear, long-range searchlights, and high-lumen flashlights
                </p>
              </div>

              {selectedCategory && (
                <button
                  onClick={() => {
                    setSelectedCategory("");
                    setPage(1);
                  }}
                  className="self-start sm:self-center text-xs font-bold text-slate-950 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] px-4 py-2 rounded-xl shadow-md transition"
                >
                  Show All Products ✕
                </button>
              )}
            </div>

            {/* Circular Category Items Row */}
            <div className="flex items-start gap-5 sm:gap-8 overflow-x-auto pb-4 pt-2 scrollbar-none justify-start md:justify-center">
              {/* "ALL" Item */}
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("");
                  setPage(1);
                }}
                className="flex flex-col items-center text-center group shrink-0 focus:outline-none transition"
              >
                <div
                  className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center p-4 transition-all duration-300 relative ${
                    selectedCategory === ""
                      ? "bg-white ring-4 ring-[#f3c26b] shadow-xl shadow-[#f3c26b]/30 scale-105"
                      : "bg-[#1f2229] border-2 border-[#282c35] hover:border-[#f3c26b]/60 hover:bg-[#282c35] shadow-lg"
                  }`}
                >
                  <img
                    src="/SunStarLogo.png"
                    alt="All Products"
                    className="w-14 h-14 sm:w-16 sm:h-16 object-contain drop-shadow transition-transform duration-300 group-hover:scale-110"
                  />
                  {selectedCategory === "" && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#f3c26b] text-slate-950 text-[10px] font-black flex items-center justify-center shadow">
                      ✓
                    </span>
                  )}
                </div>
                <h4
                  className={`mt-3.5 text-xs sm:text-sm font-extrabold tracking-tight transition ${
                    selectedCategory === ""
                      ? "text-[#f3c26b]"
                      : "text-slate-200 group-hover:text-[#f3c26b]"
                  }`}
                >
                  All Products
                </h4>
                <span className="text-[11px] font-semibold text-slate-400 bg-[#0f1013] border border-[#282c35] px-2.5 py-0.5 rounded-full mt-1">
                  {total || products.length} products
                </span>
              </button>

              {/* Dynamic Categories */}
              {categories.map((cat) => {
                const isSelected = selectedCategory === cat.id;
                const count = cat._count?.products ?? 0;
                const representativeImage =
                  cat.products?.[0]?.thumbnail || "/SunStarLogo.png";

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(isSelected ? "" : cat.id);
                      setPage(1);
                    }}
                    className="flex flex-col items-center text-center group shrink-0 focus:outline-none transition"
                  >
                    <div
                      className={`w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center p-3.5 transition-all duration-300 relative ${
                        isSelected
                          ? "bg-white ring-4 ring-[#f3c26b] shadow-xl shadow-[#f3c26b]/30 scale-105"
                          : "bg-white/95 dark:bg-[#1a1c23] border-2 border-[#282c35] hover:border-[#f3c26b]/60 hover:shadow-lg hover:shadow-[#f3c26b]/15"
                      }`}
                    >
                      <img
                        src={getImageUrl(representativeImage)}
                        alt={cat.name}
                        className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110 drop-shadow-sm"
                      />
                      {isSelected && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#f3c26b] text-slate-950 text-[10px] font-black flex items-center justify-center shadow">
                          ✓
                        </span>
                      )}
                    </div>
                    <h4
                      className={`mt-3.5 text-xs sm:text-sm font-extrabold tracking-tight transition max-w-[7.5rem] truncate ${
                        isSelected
                          ? "text-[#f3c26b]"
                          : "text-slate-200 group-hover:text-[#f3c26b]"
                      }`}
                      title={cat.name}
                    >
                      {cat.name}
                    </h4>
                    <span className="text-[11px] font-semibold text-slate-400 bg-[#0f1013] border border-[#282c35] px-2.5 py-0.5 rounded-full mt-1">
                      {count} {count === 1 ? "product" : "products"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Premium Sunstar Hero Banner - Inspired by 'Brighter than ever' */}
          <div className="relative rounded-3xl overflow-hidden mb-10 shadow-2xl bg-[#0f1013] text-white border border-[#282c35]">
            {/* Subtle Warm Gold Radial Backlight */}
            <div className="absolute top-0 right-1/4 w-[32rem] h-[32rem] bg-[#f3c26b]/15 rounded-full blur-[100px] pointer-events-none"></div>
            <div className="absolute -bottom-10 right-0 w-80 h-80 bg-[#f3c26b]/10 rounded-full blur-[80px] pointer-events-none"></div>

            <div className="relative z-10 px-6 sm:px-12 py-10 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Content */}
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 bg-[#f3c26b]/10 border border-[#f3c26b]/25 text-[#f3c26b] text-xs font-bold px-3.5 py-1.5 rounded-full tracking-wider uppercase backdrop-blur-md">
                  <HiSparkles className="text-sm text-[#f3c26b]" />
                  <span>Engineered in Japan Standard</span>
                </div>

                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15] text-white">
                  We'll be back <br />
                  <span className="bg-gradient-to-r from-[#fbe6ba] via-[#f3c26b] to-[#caa043] bg-clip-text text-transparent drop-shadow-sm">
                    brighter than ever.
                  </span>
                </h1>

                <p className="text-[#9ba1b0] text-sm sm:text-base leading-relaxed max-w-xl">
                  High-performance rechargeable flashlights, heavy-duty searchlights, and long-lasting power batteries designed for extreme durability.
                </p>

                {/* Feature Badges */}
                <div className="flex flex-wrap items-center gap-4 pt-3 text-xs text-[#d1d5db]">
                  <div className="flex items-center gap-1.5 bg-[#16181d] px-3.5 py-2 rounded-xl border border-[#282c35]">
                    <HiShieldCheck className="text-[#f3c26b] text-base" />
                    <span>100% Genuine Quality</span>
                  </div>
                  <div className="flex items-center gap-1.5 bg-[#16181d] px-3.5 py-2 rounded-xl border border-[#282c35]">
                    <HiLightningBolt className="text-[#f3c26b] text-base" />
                    <span>Ultra-Bright Lumens</span>
                  </div>
                </div>
              </div>

              {/* Right Visual Badge Card */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end">
                <div className="bg-[#16181d]/90 backdrop-blur-xl border border-[#f3c26b]/20 rounded-3xl p-6 sm:p-8 shadow-2xl max-w-sm w-full text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr from-[#f3c26b] to-[#caa043] flex items-center justify-center text-slate-950 text-3xl font-black shadow-lg shadow-[#f3c26b]/20">
                    ⚡
                  </div>
                  <div>
                    <h3 className="font-extrabold text-white text-lg">Official Store Catalog</h3>
                    <p className="text-xs text-[#9ba1b0] mt-1">
                      Authentic Sunstar models with direct warranty and quick nationwide delivery.
                    </p>
                  </div>
                  <div className="pt-2">
                    <span className="inline-block bg-gradient-to-r from-[#f3c26b] to-[#caa043] hover:from-[#fbe6ba] hover:to-[#f3c26b] text-slate-950 font-bold text-xs px-5 py-2.5 rounded-xl transition shadow-md">
                      Explore Products Below ↓
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Active Filter Indicator */}
          {selectedCategory && (
            <div className="flex items-center justify-between mb-6 bg-[#16181d] p-4 rounded-xl border border-[#282c35] shadow-sm">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400">Filtered by Category:</span>
                <span className="text-xs font-bold text-[#f3c26b] bg-[#f3c26b]/15 px-3 py-1 rounded-full border border-[#f3c26b]/30">
                  {categories.find((c) => c.id === selectedCategory)?.name || "Category"}
                </span>
              </div>
              <button
                onClick={() => {
                  setSelectedCategory("");
                  setPage(1);
                }}
                className="text-xs font-semibold text-slate-400 hover:text-red-400 transition"
              >
                Clear Filter ✕
              </button>
            </div>
          )}

          {/* Product Grid */}
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 py-12">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <div key={i} className="animate-pulse bg-[#16181d] rounded-xl h-72 border border-[#282c35]"></div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20 bg-[#16181d] rounded-2xl border border-[#282c35]">
              <h3 className="text-lg font-bold text-slate-200">No products available</h3>
              <p className="text-sm text-slate-400 mt-1">
                Add your first items in the Merchant Dashboard to populate this store!
              </p>
              <Link
                to="/dashboard/products/create"
                className="mt-4 inline-block bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] text-slate-950 text-xs font-bold px-4 py-2.5 rounded-lg shadow-md"
              >
                Add Product
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {products.map((p) => (
                <div
                  key={p.id}
                  className="bg-[#16181d] rounded-2xl border border-[#282c35] hover:border-[#f3c26b]/50 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#f3c26b]/5 transition-all duration-300 flex flex-col group cursor-pointer"
                >
                  <Link to={`/product/${p.slug}`} className="relative aspect-square bg-[#0f1013] overflow-hidden block">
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
                        {p.category?.name || "General"}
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
                            <span className="font-bold text-white text-base">৳{p.discountPrice}</span>
                            <span className="text-xs text-slate-500 line-through">৳{p.price}</span>
                          </div>
                        ) : (
                          <span className="font-bold text-white text-base">৳{p.price}</span>
                        )}
                      </Link>

                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          handleAddToCart(p, e);
                        }}
                        className="p-2 rounded-xl bg-[#282c35] hover:bg-[#f3c26b] text-[#f3c26b] hover:text-slate-950 transition shadow-sm"
                        title="Add to cart"
                      >
                        <HiShoppingCart className="text-lg" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-[#0f1013] border-t border-[#282c35] py-6 text-center text-xs text-slate-400">
          <p>© {new Date().getFullYear()} Sunstar E-Commerce Platform. All rights reserved.</p>
        </footer>
      </div>
    );
  };

export default Shop;
