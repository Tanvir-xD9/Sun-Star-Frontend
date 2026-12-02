import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  HiEye,
  HiSearch,
  HiStar,
  HiSparkles,
  HiShieldCheck,
  HiLightningBolt,
  HiChevronDown,
  HiChevronLeft,
  HiChevronRight,
  HiChevronUp,
  HiCheckCircle,
  HiTruck,
  HiClock,
  HiArrowRight,
  HiPhone,
  HiMail,
  HiLocationMarker,
} from "react-icons/hi";
import { HiWrenchScrewdriver } from "react-icons/hi2";
import { FaFacebookF, FaYoutube, FaWhatsapp, FaShieldAlt } from "react-icons/fa";
import { BiShieldQuarter } from "react-icons/bi";
import useProducts from "../../hooks/useProducts";
import useCategory from "../../hooks/useCategory";
import useVideos from "../../hooks/useVideos";
import VideoCard from "../Landing/Videos/VideoCard";
import showToast from "../../utils/toast";
import { getImageUrl } from "../../utils/getImageUrl";
import sunstarLogo from "../../assets/SunStarLogo.png";

const Shop = () => {
  const { products, loading, total, fetchProducts } = useProducts();
  const { categories, getCategories } = useCategory();
  const { getVideos } = useVideos();

  const [videos, setVideos] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [page, setPage] = useState(1);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const featuredSlides = products.filter((p) => p.isFeatured);
  const heroSlides = (featuredSlides.length > 0 ? featuredSlides : products).slice(0, 5);

  useEffect(() => {
    if (heroSlides.length <= 1 || isHeroPaused) return;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [heroSlides.length, isHeroPaused]);

  useEffect(() => {
    if (activeSlide >= heroSlides.length) {
      setActiveSlide(0);
    }
  }, [heroSlides.length, activeSlide]);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  useEffect(() => {
    const loadVideos = async () => {
      const res = await getVideos({ page: 1, limit: 3 });
      if (res.success) {
        setVideos(res.data || []);
      }
    };
    loadVideos();
  }, []);

  useEffect(() => {
    fetchProducts({
      page,
      search,
      categoryId: selectedCategory || undefined,
      limit: 12,
    });
  }, [page, search, selectedCategory, fetchProducts]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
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

              {/* Direct Inquiry Button (Replaces Cart) */}
              <button
                type="button"
                onClick={() => scrollToSection("contact-section")}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] text-slate-950 text-xs font-extrabold shadow-md shadow-[#f3c26b]/15 transition cursor-pointer"
                title="Contact & Dealer Inquiry"
              >
                <HiPhone className="text-sm shrink-0" />
                <span className="hidden sm:inline">Inquire</span>
              </button>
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

              <Link
                to="/videos"
                className="px-3 py-1.5 rounded-lg whitespace-nowrap text-slate-300 hover:text-[#f3c26b] hover:bg-[#16181d] transition"
              >
                VIDEOS
              </Link>

              <button
                type="button"
                onClick={() => scrollToSection("contact-section")}
                className="px-3 py-1.5 rounded-lg whitespace-nowrap text-slate-400 hover:text-[#f3c26b] transition hidden sm:block cursor-pointer"
              >
                CONTACT
              </button>
            </div>
          </div>
        </header>

        {/* ================= 1. FULL-WIDTH DYNAMIC HERO SLIDER ================= */}
        <section
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
          className="relative w-full min-h-[72vh] lg:min-h-[80vh] flex items-center overflow-hidden bg-gradient-to-br from-[#16181d] via-[#0f1013] to-[#0c0d10] border-b border-[#282c35] text-white"
        >
          {/* Ambient Gold Backlight Glows */}
          <div className="absolute -top-24 right-1/4 w-[36rem] h-[36rem] bg-[#f3c26b]/15 rounded-full blur-[130px] pointer-events-none" />
          <div className="absolute -bottom-20 left-1/4 w-96 h-96 bg-[#f3c26b]/10 rounded-full blur-[110px] pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-10 py-12 sm:py-16">
            {heroSlides.length > 0 ? (
              <AnimatePresence mode="wait">
                {(() => {
                  const slide = heroSlides[activeSlide] || heroSlides[0];
                  return (
                    <motion.div
                      key={slide.id}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -24 }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
                    >
                      {/* Left Column: Product Pitch */}
                      <div className="lg:col-span-6 space-y-5">
                        <div className="inline-flex items-center gap-2 bg-[#f3c26b]/15 border border-[#f3c26b]/30 text-[#f3c26b] text-xs font-bold px-4 py-1.5 rounded-full tracking-wider uppercase backdrop-blur-md">
                          <HiSparkles className="text-sm text-[#f3c26b]" />
                          <span>
                            {slide.category?.name || "Japan Technology"} • Featured Showcase
                          </span>
                        </div>

                        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
                          {slide.title}
                        </h1>

                        <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-xl line-clamp-3">
                          {slide.description ||
                            "Engineered to Japanese standards with ultra-bright illumination, rechargeable lithium power, and heavy-duty durability."}
                        </p>

                        {/* Price & Discount */}
                        <div className="flex items-baseline gap-3 pt-1">
                          <span className="text-3xl sm:text-4xl font-black text-[#f3c26b]">
                            ৳{slide.discountPrice || slide.price}
                          </span>
                          {slide.discountPrice && (
                            <>
                              <span className="text-lg text-slate-500 line-through">
                                ৳{slide.price}
                              </span>
                              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                                Save ৳{Math.round(slide.price - slide.discountPrice)}
                              </span>
                            </>
                          )}
                        </div>

                        {/* CTA Buttons */}
                        <div className="pt-2 flex flex-wrap gap-4">
                          <Link
                            to={`/product/${slide.slug}`}
                            className="bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] text-slate-950 font-black text-xs sm:text-sm px-7 py-3.5 rounded-xl shadow-xl shadow-[#f3c26b]/20 transition flex items-center gap-2"
                          >
                            <span>View Product Details</span>
                            <HiArrowRight className="text-base" />
                          </Link>

                          <button
                            type="button"
                            onClick={() => scrollToSection("catalog-section")}
                            className="border border-[#282c35] hover:border-[#f3c26b] bg-[#16181d]/80 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-xl transition flex items-center gap-2 cursor-pointer"
                          >
                            <span>Explore All Products</span>
                            <span>↓</span>
                          </button>
                        </div>
                      </div>

                      {/* Right Column: Large Product Showcase */}
                      <div className="lg:col-span-6 flex justify-center lg:justify-end">
                        <Link
                          to={`/product/${slide.slug}`}
                          className="relative w-full max-w-lg aspect-[4/3] rounded-3xl bg-[#16181d]/90 border border-[#f3c26b]/30 p-6 sm:p-8 shadow-2xl flex items-center justify-center overflow-hidden group"
                        >
                          <div className="absolute inset-0 bg-gradient-to-tr from-[#f3c26b]/10 via-transparent to-transparent pointer-events-none" />
                          <img
                            src={getImageUrl(slide.thumbnail || "/SunStarLogo.png")}
                            alt={slide.title}
                            className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-105 transition duration-500"
                          />
                          {slide.discountPrice && (
                            <span className="absolute top-4 left-4 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] text-slate-950 text-[11px] font-black px-3 py-1 rounded-full shadow-lg">
                              FEATURED OFFER
                            </span>
                          )}
                        </Link>
                      </div>
                    </motion.div>
                  );
                })()}
              </AnimatePresence>
            ) : (
              <div className="text-center py-16 space-y-4">
                <h1 className="text-4xl sm:text-6xl font-black text-white">
                  Extreme Brightness.{" "}
                  <span className="text-[#f3c26b]">Unstoppable Endurance.</span>
                </h1>
                <p className="text-slate-400 max-w-xl mx-auto text-sm sm:text-base">
                  Japanese-standard rechargeable flashlights, searchlights, and power gear.
                </p>
              </div>
            )}
          </div>

          {/* Left / Right Slide Controls */}
          {heroSlides.length > 1 && (
            <>
              <button
                type="button"
                onClick={() =>
                  setActiveSlide(
                    (prev) => (prev - 1 + heroSlides.length) % heroSlides.length,
                  )
                }
                className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#16181d]/80 hover:bg-[#f3c26b] text-white hover:text-slate-950 border border-[#282c35] items-center justify-center transition shadow-lg cursor-pointer"
                aria-label="Previous slide"
              >
                <HiChevronLeft className="text-2xl" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveSlide((prev) => (prev + 1) % heroSlides.length)
                }
                className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-[#16181d]/80 hover:bg-[#f3c26b] text-white hover:text-slate-950 border border-[#282c35] items-center justify-center transition shadow-lg cursor-pointer"
                aria-label="Next slide"
              >
                <HiChevronRight className="text-2xl" />
              </button>

              {/* Bottom Dot Indicators */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
                {heroSlides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                      idx === activeSlide
                        ? "w-8 bg-[#f3c26b] shadow-md shadow-[#f3c26b]/40"
                        : "w-2.5 bg-slate-600 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </section>

        {/* Main Body */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex-1 w-full">

          {/* ================= 2. CIRCULAR CATEGORY SHOWCASE STRIP ================= */}
          <div id="category-showcase" className="mb-14 scroll-mt-28 relative bg-gradient-to-b from-[#16181d] to-[#0f1013] border border-[#282c35] rounded-3xl p-6 sm:p-8 shadow-2xl">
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

          {/* Trust Factors Strip - Why Choose Sunstar */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
            <div className="bg-[#16181d] border border-[#282c35] rounded-2xl p-5 flex items-start gap-4 hover:border-[#f3c26b]/40 transition group">
              <div className="w-12 h-12 rounded-xl bg-[#f3c26b]/15 text-[#f3c26b] flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition">
                <HiTruck />
              </div>
              <div>
                <h4 className="font-extrabold text-white text-sm">Fast Nationwide Delivery</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Carefully boxed & delivered within 24-48 hours across Bangladesh.
                </p>
              </div>
            </div>

            <div className="bg-[#16181d] border border-[#282c35] rounded-2xl p-5 flex items-start gap-4 hover:border-[#f3c26b]/40 transition group">
              <div className="w-12 h-12 rounded-xl bg-[#f3c26b]/15 text-[#f3c26b] flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition">
                <HiShieldCheck />
              </div>
              <div>
                <h4 className="font-extrabold text-white text-sm">Japan Standard Quality</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Aviation-grade aluminum body & genuine high-capacity lithium battery cells.
                </p>
              </div>
            </div>

            <div className="bg-[#16181d] border border-[#282c35] rounded-2xl p-5 flex items-start gap-4 hover:border-[#f3c26b]/40 transition group">
              <div className="w-12 h-12 rounded-xl bg-[#f3c26b]/15 text-[#f3c26b] flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition">
                <HiWrenchScrewdriver />
              </div>
              <div>
                <h4 className="font-extrabold text-white text-sm">Free Lifetime Service</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Dedicated customer assistance, battery diagnostics & parts support.
                </p>
              </div>
            </div>

            <div className="bg-[#16181d] border border-[#282c35] rounded-2xl p-5 flex items-start gap-4 hover:border-[#f3c26b]/40 transition group">
              <div className="w-12 h-12 rounded-xl bg-[#f3c26b]/15 text-[#f3c26b] flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition">
                <HiClock />
              </div>
              <div>
                <h4 className="font-extrabold text-white text-sm">Extended Warranty</h4>
                <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                  Full official replacement & service guarantee directly from Sunstar.
                </p>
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
          <div id="catalog-section" className="mb-16 scroll-mt-28">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                  Featured Product Catalog
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Direct factory prices with genuine manufacturer verification
                </p>
              </div>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 py-12">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="animate-pulse bg-[#16181d] rounded-xl h-72 border border-[#282c35]"></div>
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="text-center py-20 bg-[#16181d] rounded-2xl border border-[#282c35]">
                <h3 className="text-lg font-bold text-slate-200">No products available in this category</h3>
                <p className="text-sm text-slate-400 mt-1">
                  Add more items in the Merchant Dashboard or view all categories.
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory("");
                    setPage(1);
                  }}
                  className="mt-4 inline-block bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] text-slate-950 text-xs font-bold px-4 py-2.5 rounded-lg shadow-md"
                >
                  View All Products
                </button>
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
          </div>

          {/* New Arrivals & Spotlight Showcase */}
          {products.length > 0 && (
            <div className="mb-16 bg-gradient-to-r from-[#16181d] via-[#1a1c23] to-[#16181d] border border-[#282c35] rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-[#f3c26b]/10 rounded-full blur-[90px] pointer-events-none"></div>

              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                <div className="lg:col-span-5 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-bold text-[#f3c26b] bg-[#f3c26b]/15 px-3 py-1 rounded-full uppercase tracking-wider">
                    <HiSparkles /> New Season Arrival
                  </div>
                  <h3 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                    {products[0].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                    {products[0].description ||
                      "Equipped with the latest Japanese optical zoom reflector, multi-cell lithium rechargeable battery, and all-weather tactical casing."}
                  </p>
                  <div className="flex items-baseline gap-3 pt-2">
                    <span className="text-3xl font-black text-white">
                      ৳{products[0].discountPrice || products[0].price}
                    </span>
                    {products[0].discountPrice && (
                      <span className="text-base text-slate-500 line-through">
                        ৳{products[0].price}
                      </span>
                    )}
                  </div>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <Link
                      to={`/product/${products[0].slug}`}
                      className="bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] text-slate-950 font-extrabold text-xs px-6 py-3 rounded-xl shadow-lg transition flex items-center gap-2"
                    >
                      View Details <HiArrowRight />
                    </Link>
                    <button
                      type="button"
                      onClick={() => scrollToSection("contact-section")}
                      className="border border-[#282c35] hover:border-[#f3c26b] bg-[#0f1013] text-white text-xs font-bold px-5 py-3 rounded-xl transition flex items-center gap-2 cursor-pointer"
                    >
                      <HiPhone className="text-[#f3c26b]" /> Dealer Inquiry
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 flex justify-center">
                  <div className="relative aspect-video max-w-lg w-full bg-[#0f1013] rounded-2xl border border-[#282c35] overflow-hidden flex items-center justify-center p-6 shadow-2xl group">
                    <img
                      src={getImageUrl(products[0].thumbnail)}
                      alt={products[0].title}
                      className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* User Application & Versatile Use Cases */}
          <div className="mb-16">
            <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
              <span className="text-xs font-bold text-[#f3c26b] uppercase tracking-widest bg-[#f3c26b]/15 px-3 py-1 rounded-full">
                Versatile Performance
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white">
                Engineered for Real-World Applications
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Discover why professionals, outdoor adventurers, and emergency responders trust Sunstar lighting systems
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-[#16181d] border border-[#282c35] rounded-2xl p-6 space-y-3 hover:border-[#f3c26b]/40 transition">
                <div className="text-3xl">🏕️</div>
                <h4 className="font-extrabold text-white text-base">Outdoor & Night Trekking</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Long-range zoomable spot beams up to 1000m for mountaineering, night fishing, camping, and forest expeditions.
                </p>
                <div className="pt-2 text-[11px] font-bold text-[#f3c26b]">
                  • High-Lumen Focal Zoom
                </div>
              </div>

              <div className="bg-[#16181d] border border-[#282c35] rounded-2xl p-6 space-y-3 hover:border-[#f3c26b]/40 transition">
                <div className="text-3xl">🚨</div>
                <h4 className="font-extrabold text-white text-base">Emergency & Load-Shedding</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Heavy-capacity rechargeable cells provide up to 24 hours of reliable, continuous floodlight during power outages.
                </p>
                <div className="pt-2 text-[11px] font-bold text-[#f3c26b]">
                  • Reverse USB Phone Charging
                </div>
              </div>

              <div className="bg-[#16181d] border border-[#282c35] rounded-2xl p-6 space-y-3 hover:border-[#f3c26b]/40 transition">
                <div className="text-3xl">🛠️</div>
                <h4 className="font-extrabold text-white text-base">Industrial & Tactical Repair</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Hands-free adjustable headlamps and magnetic-base worklights for automotive repair, electrical work, and construction.
                </p>
                <div className="pt-2 text-[11px] font-bold text-[#f3c26b]">
                  • 90° Tilt & Hands-Free
                </div>
              </div>

              <div className="bg-[#16181d] border border-[#282c35] rounded-2xl p-6 space-y-3 hover:border-[#f3c26b]/40 transition">
                <div className="text-3xl">🌊</div>
                <h4 className="font-extrabold text-white text-base">Marine & Heavy Security</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  All-weather IP65 sealed searchlights engineered for river trawlers, dockyards, agricultural farms, and security patrols.
                </p>
                <div className="pt-2 text-[11px] font-bold text-[#f3c26b]">
                  • IP65 Rain & Dust Resistant
                </div>
              </div>
            </div>
          </div>

          {/* Core Engineered Technology Features */}
          <div className="mb-16 bg-[#16181d] border border-[#282c35] rounded-3xl p-6 sm:p-10 shadow-xl">
            <div className="text-center max-w-xl mx-auto mb-8">
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Sunstar Japanese Technology Highlights
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Precision manufacturing designed to survive extreme environments
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#0f1013] border border-[#282c35] p-5 rounded-2xl space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#f3c26b]/15 text-[#f3c26b] flex items-center justify-center text-xl font-black">
                  1
                </div>
                <h4 className="font-bold text-white text-sm">Optical Laser Lens Array</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Precision-molded glass lenses project crisp, high-candela beams without ring distortion or focal fading.
                </p>
              </div>

              <div className="bg-[#0f1013] border border-[#282c35] p-5 rounded-2xl space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#f3c26b]/15 text-[#f3c26b] flex items-center justify-center text-xl font-black">
                  2
                </div>
                <h4 className="font-bold text-white text-sm">Lithium-Ion Smart Battery</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Over-charge, over-discharge, and short-circuit protection ICs ensure 1,000+ full recharge cycles.
                </p>
              </div>

              <div className="bg-[#0f1013] border border-[#282c35] p-5 rounded-2xl space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#f3c26b]/15 text-[#f3c26b] flex items-center justify-center text-xl font-black">
                  3
                </div>
                <h4 className="font-bold text-white text-sm">Type-C Fast Power Delivery</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Universal USB Type-C input for fast power top-ups with powerbank, car adapter, or smartphone charger.
                </p>
              </div>
            </div>
          </div>

          {/* User Guide & Battery Maintenance FAQ */}
          <div className="mb-16">
            <div className="text-center max-w-xl mx-auto mb-8">
              <span className="text-xs font-bold text-[#f3c26b] uppercase tracking-widest bg-[#f3c26b]/15 px-3 py-1 rounded-full">
                User Guide & Tips
              </span>
              <h3 className="text-xl sm:text-2xl font-black text-white mt-2">
                Getting the Best from Your Device
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-[#16181d] border border-[#282c35] p-5 rounded-2xl">
                <span className="text-xs font-bold text-[#f3c26b] uppercase">Step 01</span>
                <h4 className="font-extrabold text-white text-sm mt-1">Initial Battery Priming</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Charge your device fully for 4-6 hours before the first expedition. Check that all 4 LED indicators remain steadily lit.
                </p>
              </div>

              <div className="bg-[#16181d] border border-[#282c35] p-5 rounded-2xl">
                <span className="text-xs font-bold text-[#f3c26b] uppercase">Step 02</span>
                <h4 className="font-extrabold text-white text-sm mt-1">Multi-Mode Switching</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  Press the silicone switch to cycle between Ultra-Bright, Power-Saver, and Strobe modes. Long-press for SOS emergency beacon.
                </p>
              </div>

              <div className="bg-[#16181d] border border-[#282c35] p-5 rounded-2xl">
                <span className="text-xs font-bold text-[#f3c26b] uppercase">Step 03</span>
                <h4 className="font-extrabold text-white text-sm mt-1">Long-Term Storage</h4>
                <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                  If storing during off-season, recharge the device once every 3 months to preserve lithium cell health and prevent deep discharge.
                </p>
              </div>
            </div>
          </div>
          {/* Product Videos & Demos Section */}
          {videos.length > 0 && (
            <div className="mb-16">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-bold text-[#f3c26b] uppercase tracking-widest bg-[#f3c26b]/15 px-3 py-1 rounded-full">
                    Video Showcase
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-black text-white mt-2">
                    Product Videos & Demos
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    See Sunstar flashlights and searchlights in real-world action
                  </p>
                </div>

                <Link
                  to="/videos"
                  className="self-start sm:self-auto bg-[#16181d] hover:bg-[#f3c26b] text-[#f3c26b] hover:text-slate-950 border border-[#282c35] hover:border-[#f3c26b] text-xs font-extrabold px-5 py-2.5 rounded-xl transition flex items-center gap-2"
                >
                  <span>View All Videos</span>
                  <HiArrowRight />
                </Link>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video) => (
                  <VideoCard key={video.id} video={video} />
                ))}
              </div>
            </div>
          )}
          {/* Visit Our Showroom / Store Location Map */}
          <section className="mb-16 bg-[#16181d] border border-[#282c35] rounded-3xl p-6 sm:p-10 shadow-2xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Left Column: Showroom Details */}
              <div className="lg:col-span-5 space-y-4">
                <span className="inline-block text-xs font-bold text-[#f3c26b] uppercase tracking-widest bg-[#f3c26b]/15 px-3 py-1 rounded-full">
                  Store Location
                </span>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  Visit Our Showroom
                </h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  Experience Sunstar rechargeable flashlights, searchlights, and headlamps in person. Our team is ready to assist with retail and wholesale inquiries.
                </p>

                <div className="space-y-3 pt-2 text-xs text-slate-300">
                  <div className="flex items-start gap-3 bg-[#0f1013] p-3.5 rounded-xl border border-[#282c35]">
                    <HiLocationMarker className="text-[#f3c26b] text-lg shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-white">Sunstar® Official Showroom</p>
                      <p className="text-slate-400 mt-0.5">Dhaka, Bangladesh</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 bg-[#0f1013] p-3.5 rounded-xl border border-[#282c35]">
                    <HiClock className="text-[#f3c26b] text-lg shrink-0" />
                    <span>Sat – Thu: 10:00 AM – 8:00 PM</span>
                  </div>

                  <div className="flex items-center gap-3 bg-[#0f1013] p-3.5 rounded-xl border border-[#282c35]">
                    <HiPhone className="text-[#f3c26b] text-lg shrink-0" />
                    <span>+880 1800-SUNSTAR (786782)</span>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href="https://maps.google.com/?q=Dhaka,Bangladesh"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] text-slate-950 font-extrabold text-xs px-6 py-3 rounded-xl shadow-lg transition"
                  >
                    <span>Get Directions</span>
                    <HiArrowRight />
                  </a>
                </div>
              </div>

              {/* Right Column: Dark-Themed Interactive Map */}
              <div className="lg:col-span-7">
                <div className="w-full h-72 sm:h-96 rounded-2xl overflow-hidden border border-[#282c35] bg-[#0f1013] shadow-inner">
                  <iframe
                    title="Sunstar Showroom Location"
                    src="https://www.google.com/maps?q=Dhaka,Bangladesh&output=embed"
                    className="w-full h-full border-0 filter invert-[90%] hue-rotate-180 contrast-95"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* 3-Column Footer Matching Reference */}
        <footer id="contact-section" className="bg-[#0d0e11] border-t border-[#282c35] text-slate-400 scroll-mt-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-12 gap-10">
            {/* Column 1: Brand, Bio, Contact & Follow Us */}
            <div className="md:col-span-5 space-y-5">
              <Link to="/" className="flex items-center gap-3 group w-fit">
                <img src={sunstarLogo} alt="Sunstar Logo" className="h-11 w-auto object-contain" />
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xl font-black tracking-wider text-white">SUNSTAR</span>
                    <span className="text-[10px] text-[#f3c26b] font-bold">®</span>
                  </div>
                  <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-[#f3c26b] -mt-1">
                    Japan Technology
                  </p>
                </div>
              </Link>

              <p className="text-xs text-slate-400 leading-relaxed max-w-md">
                Sunstar® is a comprehensive brand producing Japanese-standard rechargeable lighting series. High-grade daily products engineered for households, schools, factories, outdoor adventures, and emergency use — specially designed to satisfy and be recommended by customers.
              </p>

              <div className="space-y-2.5 text-xs text-slate-300 pt-1">
                <div className="flex items-center gap-2.5">
                  <HiLocationMarker className="text-[#f3c26b] text-base shrink-0" />
                  <span>Dhaka, Bangladesh</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <HiPhone className="text-[#f3c26b] text-base shrink-0" />
                  <span>Phone: (+880) 1800-SUNSTAR (786782)</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <HiMail className="text-[#f3c26b] text-base shrink-0" />
                  <span>support@sunstar.com.bd</span>
                </div>
              </div>

              <div className="pt-2">
                <h4 className="text-white font-extrabold text-sm mb-3">Follow Us</h4>
                <div className="flex items-center gap-3">
                  <a
                    href="#facebook"
                    onClick={(e) => e.preventDefault()}
                    className="w-9 h-9 rounded-full bg-[#3b5998] hover:opacity-90 text-white flex items-center justify-center text-sm transition shadow"
                    title="Facebook"
                  >
                    <FaFacebookF />
                  </a>
                  <a
                    href="#youtube"
                    onClick={(e) => e.preventDefault()}
                    className="w-9 h-9 rounded-full bg-[#e62117] hover:opacity-90 text-white flex items-center justify-center text-sm transition shadow"
                    title="YouTube"
                  >
                    <FaYoutube />
                  </a>
                  <a
                    href="#whatsapp"
                    onClick={(e) => e.preventDefault()}
                    className="w-9 h-9 rounded-full bg-[#25d366] hover:opacity-90 text-white flex items-center justify-center text-base transition shadow"
                    title="WhatsApp"
                  >
                    <FaWhatsapp />
                  </a>
                </div>
              </div>
            </div>

            {/* Column 2: OUR PRODUCT */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-white font-extrabold text-xs uppercase tracking-widest">
                OUR PRODUCT
              </h4>
              <ul className="space-y-2.5 text-xs text-slate-300">
                {categories.map((cat) => (
                  <li key={cat.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory(cat.id);
                        setPage(1);
                        scrollToSection("catalog-section");
                      }}
                      className="hover:text-[#f3c26b] transition cursor-pointer text-left"
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: ABOUT SUNSTAR & WHAT'S NEW? */}
            <div className="md:col-span-4 space-y-6">
              <div className="space-y-4">
                <h4 className="text-white font-extrabold text-xs uppercase tracking-widest">
                  ABOUT SUNSTAR
                </h4>
                <ul className="space-y-2.5 text-xs text-slate-300">
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection("category-showcase")}
                      className="hover:text-[#f3c26b] transition cursor-pointer"
                    >
                      About Us
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => scrollToSection("contact-section")}
                      className="hover:text-[#f3c26b] transition cursor-pointer"
                    >
                      Contact Us
                    </button>
                  </li>
                  <li>
                    <Link to="/videos" className="hover:text-[#f3c26b] transition">
                      Product Videos
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="border-t border-[#282c35] pt-6 space-y-4">
                <h4 className="text-white font-extrabold text-xs uppercase tracking-widest">
                  WHAT&apos;S NEW?
                </h4>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!newsletterEmail.trim()) return;
                    showToast("Thank you for subscribing to Sunstar updates!", "success");
                    setNewsletterEmail("");
                  }}
                  className="flex items-stretch gap-2"
                >
                  <input
                    type="email"
                    required
                    placeholder="Your email address"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="flex-1 bg-transparent border border-[#282c35] focus:border-[#f3c26b] rounded-md px-3.5 py-2.5 text-xs text-white placeholder-slate-500 outline-none transition"
                  />
                  <button
                    type="submit"
                    className="bg-white hover:bg-[#f3c26b] text-slate-950 font-extrabold text-[11px] uppercase tracking-wider px-4 py-2.5 rounded-md transition shrink-0 cursor-pointer"
                  >
                    SIGN UP
                  </button>
                </form>
              </div>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="border-t border-[#282c35] bg-[#090a0c] py-5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-slate-400">
              <p>
                <span className="text-white font-semibold">Sunstar® Japan Technology</span> © {new Date().getFullYear()} All Rights Reserved.
              </p>
            </div>
          </div>
        </footer>

        {/* Floating Scroll to Top Button */}
        {showScrollTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            aria-label="Scroll to top"
            className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-white hover:bg-[#f3c26b] text-slate-950 shadow-2xl border border-slate-200 flex items-center justify-center transition-all duration-300 hover:-translate-y-1 cursor-pointer"
          >
            <HiChevronUp className="text-xl" />
          </button>
        )}
      </div>
    );
  };

export default Shop;
