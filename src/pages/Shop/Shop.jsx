import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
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
  HiMenu,
  HiX,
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
  const { products, fetchProducts } = useProducts();
  // Separate list for the tabbed catalog, so switching tabs leaves the hero slider alone.
  const {
    products: tabProducts,
    loading: tabLoading,
    fetchProducts: fetchTabProducts,
  } = useProducts();
  const [activeTab, setActiveTab] = useState("all");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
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
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const moreRef = useRef(null);
  const searchRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (moreRef.current && !moreRef.current.contains(event.target)) {
        setIsMoreOpen(false);
      }
      if (searchRef.current && !searchRef.current.contains(event.target)) {
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [location.hash]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 300);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const featuredSlides = products.filter((p) => p.isFeatured);
  const heroSlides = (featuredSlides.length > 0 ? featuredSlides : products).slice(0, 5);
  const spotlightProducts = useMemo(
    () => [...(products || [])].sort(() => 0.5 - Math.random()).slice(0, 3),
    [products],
  );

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
      isFeatured: !search && !selectedCategory ? true : undefined,
      limit: 12,
    });
  }, [page, search, selectedCategory, fetchProducts]);

  useEffect(() => {
    fetchTabProducts({
      page: 1,
      limit: 12,
      categoryId: activeTab === "all" ? undefined : activeTab,
    });
  }, [activeTab, fetchTabProducts]);

  const activeTabCategory = categories?.find((c) => c.id === activeTab);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-[#0c0d10] text-slate-100 flex flex-col">
      {/* Sunford-Style 2-Tier Glassy & Gold Header */}
      <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-sky-500/20 shadow-lg shadow-black/40 text-white">
        {/* Tier 1: Brand Logo + Elongated Search + Socials & Cart */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-3.5 flex flex-wrap md:flex-nowrap items-center justify-between gap-3 md:gap-4">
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
            <div className="order-last md:order-none basis-full md:basis-auto flex-1 max-w-2xl w-full relative" ref={searchRef}>
              <input
                type="text"
                placeholder="Search for products..."
                value={search}
                onFocus={() => setIsSearchOpen(true)}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                  setIsSearchOpen(true);
                }}
                className="w-full bg-[#16181d] text-white placeholder-slate-400 rounded-full border border-[#282c35] pl-5 pr-12 py-2.5 text-sm outline-none focus:border-[#f3c26b] focus:ring-2 focus:ring-[#f3c26b]/20 shadow-inner transition"
              />
              <button
                type="button"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#f3c26b]/15 hover:bg-[#f3c26b] text-[#f3c26b] hover:text-slate-950 flex items-center justify-center transition"
              >
                <HiSearch className="text-base" />
              </button>

              {isSearchOpen && search.trim() !== "" && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[92vw] max-w-5xl rounded-2xl bg-[#0f1013] border border-[#282c35] shadow-2xl z-50 max-h-[70vh] overflow-y-auto">
                  {(() => {
                    const query = search.trim().toLowerCase();
                    const matched = (products || [])
                      .filter((p) => p.title?.toLowerCase().includes(query))
                      .sort((a, b) => a.title.localeCompare(b.title));

                    if (matched.length === 0) {
                      return (
                        <div className="px-6 py-6 text-sm text-slate-400 text-center">
                          No matching products found.
                        </div>
                      );
                    }

                    return (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                        {matched.map((prod) => (
                          <Link
                            key={prod.id}
                            to={`/product/${prod.slug}`}
                            onClick={() => setIsSearchOpen(false)}
                            className="flex items-start gap-4 p-4 border-b border-r border-[#282c35]/70 hover:bg-[#16181d] transition group"
                          >
                            <img
                              src={getImageUrl(prod.thumbnail || prod.images?.[0])}
                              alt={prod.title}
                              className="w-16 h-16 rounded-lg object-contain bg-white/5 border border-[#282c35] shrink-0"
                            />
                            <span className="text-sm font-medium text-slate-200 group-hover:text-[#f3c26b] line-clamp-3 leading-snug">
                              {prod.title}
                            </span>
                          </Link>
                        ))}
                      </div>
                    );
                  })()}
                </div>
              )}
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

              {/* Menu button: phones and tablets */}
              <button
                type="button"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-label={isMenuOpen ? "Close menu" : "Open menu"}
                aria-expanded={isMenuOpen}
                className="lg:hidden w-9 h-9 rounded-xl border border-[#282c35] bg-[#16181d] text-slate-200 hover:text-[#f3c26b] hover:border-[#f3c26b]/60 flex items-center justify-center transition cursor-pointer"
              >
                {isMenuOpen ? <HiX className="text-xl" /> : <HiMenu className="text-xl" />}
              </button>
            </div>
          </div>

          {/* Mobile / tablet menu panel */}
          {isMenuOpen && (
            <nav className="lg:hidden border-t border-[#282c35] bg-[#0f1013] max-h-[70vh] overflow-y-auto">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-col text-sm font-bold uppercase tracking-wider">
                <Link
                  to="/"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setSelectedCategory("");
                    setPage(1);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="py-3 border-b border-[#282c35]/60 text-[#f3c26b]"
                >
                  Home
                </Link>
                {categories?.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.slug}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="py-3 border-b border-[#282c35]/60 text-slate-300 hover:text-[#f3c26b] transition flex items-center justify-between"
                  >
                    <span>{cat.name}</span>
                    <HiChevronRight className="text-base opacity-60" />
                  </Link>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    scrollToSection("contact-section");
                  }}
                  className="py-3 text-left text-slate-300 hover:text-[#f3c26b] uppercase cursor-pointer"
                >
                  Contact
                </button>
              </div>
            </nav>
          )}

          {/* Tier 2: Category Navigation Menu Strip (desktop) */}
          <div className="hidden lg:block bg-[#0f1013]/90 border-t border-[#282c35] backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-center lg:justify-start gap-1 sm:gap-2 py-2.5 text-xs uppercase font-bold tracking-wider">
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

              {/* Dynamic Sunstar Categories (first 5) */}
              {categories?.slice(0, 5).map((cat) => {
                const catProducts = products?.filter(
                  (p) => p.categoryId === cat.id || p.category?.id === cat.id,
                );
                return (
                  <div key={cat.id} className="relative group">
                    <Link
                      to={`/category/${cat.slug}`}
                      className="px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 flex items-center gap-1 text-slate-300 hover:text-[#f3c26b] hover:bg-[#16181d]"
                    >
                      <span>{cat.name}</span>
                      <HiChevronDown className="text-[10px] opacity-60 group-hover:rotate-180 transition-transform duration-200" />
                    </Link>

                    <div className="hidden group-hover:block absolute left-0 top-full pt-2 w-60 z-50">
                      <div className="rounded-xl bg-[#16181d] border border-[#282c35] shadow-2xl py-2 max-h-80 overflow-y-auto">
                        {catProducts?.length > 0 ? (
                          catProducts.map((prod) => (
                            <Link
                              key={prod.id}
                              to={`/product/${prod.slug}`}
                              className="block px-4 py-2 text-xs text-slate-300 hover:text-[#f3c26b] hover:bg-[#1f222a] transition truncate"
                            >
                              {prod.title}
                            </Link>
                          ))
                        ) : (
                          <Link
                            to={`/category/${cat.slug}`}
                            className="block px-4 py-2 text-xs text-slate-400 hover:text-[#f3c26b] hover:bg-[#1f222a] transition"
                          >
                            View all {cat.name}
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* More Dropdown (all categories) */}
              {categories?.length > 5 && (
                <div className="relative" ref={moreRef}>
                  <button
                    type="button"
                    onClick={() => setIsMoreOpen((prev) => !prev)}
                    className="px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 flex items-center gap-1 text-slate-300 hover:text-[#f3c26b] hover:bg-[#16181d] cursor-pointer"
                  >
                    <span>MORE</span>
                    <HiChevronDown
                      className={`text-[10px] opacity-60 transition-transform duration-200 ${
                        isMoreOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isMoreOpen && (
                    <div className="absolute left-0 top-full mt-2 w-60 rounded-xl bg-[#16181d] border border-[#282c35] shadow-2xl py-2 z-50 max-h-80 overflow-y-auto">
                      {categories.map((cat) => (
                        <Link
                          key={cat.id}
                          to={`/category/${cat.slug}`}
                          onClick={() => setIsMoreOpen(false)}
                          className="block px-4 py-2 text-xs text-slate-300 hover:text-[#f3c26b] hover:bg-[#1f222a] transition"
                        >
                          {cat.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}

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

          {/* ================= 2. FEATURED CATEGORY ICON TILES ================= */}
          <section id="category-showcase" className="mb-14 scroll-mt-28">
            <div className="text-center max-w-2xl mx-auto mb-8 space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Featured Categories
              </h2>
              <p className="text-xs sm:text-sm text-slate-400">
                Get Your Desired Product from Featured Category!
              </p>
            </div>

            {(() => {
              const renderCategoryIcon = (slug) => {
                const s = (slug || "").toLowerCase();
                if (s === "all") {
                  return (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                      <rect x="8" y="8" width="13" height="13" rx="3" />
                      <rect x="27" y="8" width="13" height="13" rx="3" />
                      <rect x="8" y="27" width="13" height="13" rx="3" />
                      <rect x="27" y="27" width="13" height="13" rx="3" />
                    </svg>
                  );
                }
                if (s.includes("zoom")) {
                  return (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                      <path d="M12 30l12-12 6 6-12 12H12v-6z" />
                      <path d="M24 18l5-5 6 6-5 5" />
                      <path d="M33 10l4-4M38 15l4-1M29 10l-1-4" />
                    </svg>
                  );
                }
                if (s.includes("multi")) {
                  return (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                      <rect x="16" y="8" width="16" height="32" rx="4" />
                      <line x1="21" y1="16" x2="27" y2="16" />
                      <rect x="20" y="22" width="8" height="10" rx="1.5" />
                      <path d="M10 24h2M36 24h2M12 18l2 1M34 18l2-1" />
                    </svg>
                  );
                }
                if (s.includes("search")) {
                  return (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                      <path d="M10 22h18l8-6v20l-8-6H10a3 3 0 01-3-3v-2a3 3 0 013-3z" />
                      <path d="M14 22v-5a2 2 0 012-2h9a2 2 0 012 2v5" />
                      <path d="M40 18l3-2M41 26h4M40 34l3 2" />
                    </svg>
                  );
                }
                if (s.includes("head")) {
                  return (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                      <path d="M12 24c0-7 5.5-12 12-12s12 5 0 12 12" />
                      <rect x="19" y="21" width="10" height="8" rx="2" />
                      <path d="M10 25h9M29 25h9" />
                      <path d="M24 33v4M18 32l-2 3M30 32l2 3" />
                    </svg>
                  );
                }
                if (s.includes("battery")) {
                  return (
                    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                      <rect x="14" y="12" width="20" height="28" rx="3" />
                      <path d="M20 8h8v4h-8z" />
                      <path d="M25 20l-4 6h6l-4 6" />
                    </svg>
                  );
                }
                // Default: Flashlight (Torch Light)
                return (
                  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                    <path d="M14 32l12-12 4 4-12 12a2.8 2.8 0 01-4-4z" />
                    <path d="M24 18l4-4 8 8-4 4" />
                    <path d="M35 11l3-3M39 17h4M32 8V4" />
                  </svg>
                );
              };

              return (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                  {/* All Products Tile */}
                  <Link
                    to="/category/all"
                    className="flex flex-col items-center justify-center text-center p-5 rounded-2xl border transition-all duration-300 group bg-[#16181d] border-[#282c35] hover:border-[#f3c26b]/60 hover:bg-[#1f2229]"
                  >
                    <div className="mb-3 transition-transform duration-300 group-hover:scale-110 text-slate-200 group-hover:text-[#f3c26b]">
                      {renderCategoryIcon("all")}
                    </div>
                    <h4 className="text-xs font-bold leading-snug text-slate-200 group-hover:text-white">
                      All Products
                    </h4>
                    <span className="text-[11px] text-slate-500 mt-1">
                      View catalog
                    </span>
                  </Link>

                  {/* Dynamic Category Tiles */}
                  {categories.map((cat) => {
                    const count = cat._count?.products ?? 0;

                    return (
                      <Link
                        key={cat.id}
                        to={`/category/${cat.slug}`}
                        className="flex flex-col items-center justify-center text-center p-5 rounded-2xl border transition-all duration-300 group bg-[#16181d] border-[#282c35] hover:border-[#f3c26b]/60 hover:bg-[#1f2229]"
                      >
                        <div className="mb-3 transition-transform duration-300 group-hover:scale-110 text-slate-200 group-hover:text-[#f3c26b]">
                          {renderCategoryIcon(cat.slug || cat.name)}
                        </div>
                        <h4
                          className="text-xs font-bold leading-snug line-clamp-2 text-slate-200 group-hover:text-white"
                          title={cat.name}
                        >
                          {cat.name}
                        </h4>
                        <span className="text-[11px] text-slate-500 mt-1">
                          {count} {count === 1 ? "item" : "items"}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              );
            })()}
          </section>

          {/* We Provide High Quality Goods - Centered 4-Column Trust Section */}
          <section className="mb-16 py-6">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
              <p className="text-xs font-bold text-[#f3c26b] uppercase tracking-widest">
                Why Choose Sunstar®
              </p>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                We Provide High Quality Goods
              </h3>
              <div className="w-10 h-0.5 bg-[#f3c26b] mx-auto rounded-full" />
              <p className="text-xs sm:text-sm text-slate-400 pt-1">
                Reliable Japanese-standard lighting built to deliver lasting performance and complete peace of mind.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Fast Delivery */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-14 h-14 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <HiTruck className="text-4xl" />
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Fast Delivery</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Quick, careful nationwide dispatch within 24–48 hours so your Sunstar gear arrives safely right at your doorstep.
                </p>
              </div>

              {/* Best Quality */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-14 h-14 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <HiShieldCheck className="text-4xl" />
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Best Quality</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Crafted with aviation-grade aluminum bodies and genuine high-capacity lithium cells tested for extreme durability.
                </p>
              </div>

              {/* Free Service */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-14 h-14 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <HiWrenchScrewdriver className="text-4xl" />
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Free Service</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Our dedicated support team handles diagnostics, maintenance guidance, and customer inquiries within 24 hours.
                </p>
              </div>

              {/* Extended Warranty */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-14 h-14 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <HiClock className="text-4xl" />
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Extended Warranty</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Enjoy official manufacturer-backed warranty coverage and hassle-free replacement protection on every model.
                </p>
              </div>
            </div>
          </section>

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
            <div className="text-center max-w-2xl mx-auto mb-6 space-y-2">
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Our Products
              </h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Light and so much more
              </p>
            </div>

            {/* Category Tabs: one row, swipe sideways on small screens */}
            <div className="mb-8 border-b border-[#282c35]">
              <div
                role="tablist"
                aria-label="Product categories"
                className="flex gap-6 sm:gap-8 overflow-x-auto whitespace-nowrap justify-start lg:justify-center px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {[{ id: "all", name: "All" }, ...(categories || [])].map((tab) => {
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTab(tab.id)}
                      className={`relative shrink-0 pb-3 text-sm sm:text-base uppercase tracking-wide transition-colors cursor-pointer ${
                        isActive
                          ? "text-[#f3c26b] font-bold"
                          : "text-slate-400 hover:text-white"
                      }`}
                    >
                      {tab.name}
                      <span
                        className={`absolute left-0 right-0 -bottom-px h-0.5 rounded-full transition-all duration-300 ${
                          isActive ? "bg-[#f3c26b]" : "bg-transparent"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {tabLoading ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 py-12">
                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                  <div key={i} className="animate-pulse bg-[#16181d] rounded-xl h-72 border border-[#282c35]"></div>
                ))}
              </div>
            ) : tabProducts.length === 0 ? (
              <div className="text-center py-20 bg-[#16181d] rounded-2xl border border-[#282c35]">
                <h3 className="text-lg font-bold text-slate-200">No products available in this category</h3>
                <p className="text-sm text-slate-400 mt-1">
                  Add more items in the Merchant Dashboard or view all categories.
                </p>
                <button
                  onClick={() => setActiveTab("all")}
                  className="mt-4 inline-block bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] text-slate-950 text-xs font-bold px-4 py-2.5 rounded-lg shadow-md cursor-pointer"
                >
                  View All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                {tabProducts.map((p) => (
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

            {!tabLoading && tabProducts.length > 0 && (
              <div className="mt-8 text-center">
                <Link
                  to={`/category/${activeTabCategory?.slug || "all"}`}
                  className="inline-flex items-center gap-2 border border-[#282c35] hover:border-[#f3c26b] bg-[#16181d] text-white hover:text-[#f3c26b] text-xs sm:text-sm font-bold px-6 py-3 rounded-xl transition"
                >
                  View all {activeTabCategory ? activeTabCategory.name : "products"}
                  <HiArrowRight />
                </Link>
              </div>
            )}
          </div>

          {/* New Arrivals & Spotlight Showcase */}
          {spotlightProducts.length > 0 && (
            <div className="mb-16 space-y-8">
              {spotlightProducts.map((prod, idx) => (
                <div
                  key={prod.id}
                  className="bg-gradient-to-r from-[#16181d] via-[#1a1c23] to-[#16181d] border border-[#282c35] rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden"
                >
                  <div className="absolute top-0 right-0 w-96 h-96 bg-[#f3c26b]/10 rounded-full blur-[90px] pointer-events-none"></div>

                  <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div
                      className={`lg:col-span-5 space-y-4 ${
                        idx % 2 === 1 ? "lg:order-last" : ""
                      }`}
                    >
                      <div className="inline-flex items-center gap-2 text-xs font-bold text-[#f3c26b] bg-[#f3c26b]/15 px-3 py-1 rounded-full uppercase tracking-wider">
                        <HiSparkles /> New Season Arrival
                      </div>
                      <h3 className="text-2xl sm:text-4xl font-black text-white leading-tight">
                        {prod.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                        {prod.description ||
                          "Equipped with the latest Japanese optical zoom reflector, multi-cell lithium rechargeable battery, and all-weather tactical casing."}
                      </p>
                      <div className="flex items-baseline gap-3 pt-2">
                        <span className="text-3xl font-black text-white">
                          ৳{prod.discountPrice || prod.price}
                        </span>
                        {prod.discountPrice && (
                          <span className="text-base text-slate-500 line-through">
                            ৳{prod.price}
                          </span>
                        )}
                      </div>
                      <div className="pt-2 flex flex-wrap gap-3">
                        <Link
                          to={`/product/${prod.slug}`}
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
                          src={getImageUrl(prod.thumbnail)}
                          alt={prod.title}
                          className="w-full h-full object-contain group-hover:scale-105 transition duration-300"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* User Application Section */}
          <section className="mb-16 py-6">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                User Application
              </h3>
              <div className="w-10 h-0.5 bg-[#f3c26b] mx-auto rounded-full" />
              <p className="text-xs sm:text-sm text-slate-400">
                Sunstar® high-lumen rechargeable lights are built for patrolling, fishing, climbing, hunting &amp; everyday outdoor missions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Patrolling */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-16 h-16 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 64 64" fill="currentColor" className="w-14 h-14">
                    <path d="M26 10c0-3.3 2.7-6 6-6s6 2.7 6 6v2h-12v-2zm-3 4h18l2 4H21l2-4zm9 6c5 0 9 3.6 9 8.2 0 4.5-4 8.3-9 8.3s-9-3.8-9-8.3c0-4.6 4-8.2 9-8.2zm-16 32c0-7.5 6.8-13 16-13s16 5.5 16 13v4H16v-4zm28-23l7-6 3 3-6 7v11h-4V29z" />
                  </svg>
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Patrolling</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Powerful long-range beams cut through pitch-black nights, giving security teams clear visibility and reliable endurance on every shift.
                </p>
              </div>

              {/* Fishing */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-16 h-16 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 64 64" fill="currentColor" className="w-14 h-14">
                    <path d="M44 12a4 4 0 110 8 4 4 0 010-8zm-3 10h6c2.2 0 4 1.8 4 4v14h-4V30l-4 6v16h-4V35l-6-8-12-9 1.5-2L36 25l5-3zm-23 7c4.5 0 8.5 2.4 10.5 6-2 3.6-6 6-10.5 6-3.2 0-6-1.2-8-3.2L6 40l2-5-2-5 4 2.2c2-2 4.8-3.2 8-3.2zm-2 4.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3z" />
                  </svg>
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Fishing</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Bright, water-resistant illumination helps you spot movement and rig gear effortlessly during late-night river or lake trips.
                </p>
              </div>

              {/* Climbing */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-16 h-16 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 64 64" fill="currentColor" className="w-14 h-14">
                    <path d="M22 14a3.5 3.5 0 110 7 3.5 3.5 0 010-7zm18-4a3.5 3.5 0 110 7 3.5 3.5 0 010-7zM10 50l10-16 8 6 10-14 16 24H10zm14-26l4 5 5-4 2 2-6 6-5-4-3 7-4-2 4-10h3zm17-4l5 8-3 2-3-5-4 6-3-2 5-9h3z" />
                  </svg>
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Climbing</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Built for rugged trails and steep ascents, delivering sharp focal clarity and hands-free confidence when exploring after sunset.
                </p>
              </div>

              {/* Hunting */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-16 h-16 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 64 64" fill="currentColor" className="w-14 h-14">
                    <path d="M32 8a22 22 0 100 44 22 22 0 000-44zm0 4a18 18 0 110 36 18 18 0 010-36zm-8 4l3 6-4 3 3 3c1.8-1.2 3.8-1.8 6-1.8s4.2.6 6 1.8l3-3-4-3 3-6 2 1-2 6 4 3-2 4c1.2 1.8 2 4 2 6.2 0 5.5-4.5 10-10 10s-10-4.5-10-10c0-2.2.8-4.4 2-6.2l-2-4 4-3-2-6 2-1zm8 15a3 3 0 100 6 3 3 0 000-6z" />
                  </svg>
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Hunting</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Focused high-candela reach lets you scan distant terrain accurately in low-light conditions without compromising battery life.
                </p>
              </div>
            </div>
          </section>

          {/* More Features Section */}
          <section className="mb-16 py-6">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                More Features
              </h3>
              <div className="w-10 h-0.5 bg-[#f3c26b] mx-auto rounded-full" />
              <p className="text-xs sm:text-sm text-slate-400">
                Precision-engineered components built for maximum brightness, distance, and all-weather reliability.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {/* Cree Led */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-16 h-16 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-14 h-14">
                    <path d="M24 44h16M26 50h12M28 54h8" />
                    <path d="M24 44c0-5-6-9-6-18a14 14 0 1128 0c0 9-6 13-6 18" />
                    <text x="32" y="30" textAnchor="middle" fill="currentColor" stroke="none" fontSize="9" fontWeight="800">LED</text>
                    <path d="M32 6v4M14 14l3 3M50 14l-3 3M8 28h4M52 28h4" />
                  </svg>
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Cree Led</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  High-efficiency LED chips deliver intense, crisp illumination with superior lumen output and low heat generation.
                </p>
              </div>

              {/* Long Range */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-16 h-16 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className="w-14 h-14">
                    <circle cx="32" cy="32" r="4" fill="currentColor" />
                    <path d="M23 23a13 13 0 000 18M41 23a13 13 0 010 18" />
                    <path d="M16 16a23 23 0 000 32M48 16a23 23 0 010 32" />
                  </svg>
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Long Range</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Precision optical reflectors project a focused beam up to 1,000+ meters for clear visibility across wide open terrain.
                </p>
              </div>

              {/* Durable Battery */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-16 h-16 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="w-14 h-14">
                    <path d="M18 46c-4-4-5-12-2-19l6-11c1.5-2.5 5-2 6 0.5l1 3.5-4 7 6 1c3-4 9-5 14-2 5 3 7 10 3 16-3 4-9 6-16 6H24c-2.5 0-4.5-0.8-6-2z" />
                    <path d="M30 34c2-2 6-2 8 0" />
                  </svg>
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Durable Battery</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  High-capacity 18650 lithium-ion cells with smart protection ICs ensure long runtime and 1,000+ recharge cycles.
                </p>
              </div>

              {/* Resistance */}
              <div className="flex flex-col items-center text-center px-4 py-6 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-16 h-16 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" className="w-14 h-14">
                    <path d="M32 8l18 7v15c0 12-7.5 21.5-18 26-10.5-4.5-18-14-18-26V15l18-7z" />
                    <path d="M32 20c-4.5 6-7 10-7 13.5a7 7 0 0014 0C39 30 36.5 26 32 20z" />
                  </svg>
                </div>
                <h4 className="font-bold text-white text-lg mb-2">Resistance</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Sealed aircraft-grade aluminum housing resists corrosion, heavy rain, dust, and accidental drops in harsh environments.
                </p>
              </div>
            </div>
          </section>

          {/* User Guide & Battery Maintenance */}
          <section className="mb-16 py-6">
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
              <p className="text-xs font-bold text-[#f3c26b] uppercase tracking-widest">
                User Guide &amp; Tips
              </p>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Getting the Best from Your Device
              </h3>
              <div className="w-10 h-0.5 bg-[#f3c26b] mx-auto rounded-full" />
              <p className="text-xs sm:text-sm text-slate-400 pt-1">
                Follow these simple steps to maximize battery lifespan, brightness, and long-term durability.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Step 01 */}
              <div className="flex flex-col items-center text-center px-6 py-7 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-14 h-14 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <HiLightningBolt className="text-4xl" />
                </div>
                <span className="text-[11px] font-bold text-[#f3c26b] uppercase tracking-widest mb-1">
                  Step 01
                </span>
                <h4 className="font-bold text-white text-lg mb-2">Initial Battery Priming</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Charge your device fully for 4–6 hours before the first expedition. Check that all 4 LED indicators remain steadily lit.
                </p>
              </div>

              {/* Step 02 */}
              <div className="flex flex-col items-center text-center px-6 py-7 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-14 h-14 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <HiSparkles className="text-4xl" />
                </div>
                <span className="text-[11px] font-bold text-[#f3c26b] uppercase tracking-widest mb-1">
                  Step 02
                </span>
                <h4 className="font-bold text-white text-lg mb-2">Multi-Mode Switching</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Press the silicone switch to cycle between Ultra-Bright, Power-Saver, and Strobe modes. Long-press for SOS emergency beacon.
                </p>
              </div>

              {/* Step 03 */}
              <div className="flex flex-col items-center text-center px-6 py-7 rounded-2xl bg-[#16181d]/60 border border-[#282c35] hover:border-[#f3c26b]/40 transition group">
                <div className="w-14 h-14 mb-4 flex items-center justify-center text-[#f3c26b] group-hover:scale-110 transition-transform duration-300">
                  <HiCheckCircle className="text-4xl" />
                </div>
                <span className="text-[11px] font-bold text-[#f3c26b] uppercase tracking-widest mb-1">
                  Step 03
                </span>
                <h4 className="font-bold text-white text-lg mb-2">Long-Term Storage</h4>
                <p className="text-xs text-slate-400 leading-relaxed">
                  If storing during off-season, recharge the device once every 3 months to preserve lithium cell health and prevent deep discharge.
                </p>
              </div>
            </div>
          </section>
          {/* Product Videos & Demos Section */}
          {videos.length > 0 && (
            <div id="videos-section" className="mb-16 scroll-mt-28">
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
                    <Link
                      to={`/category/${cat.slug}`}
                      className="hover:text-[#f3c26b] transition text-left"
                    >
                      {cat.name}
                    </Link>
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
