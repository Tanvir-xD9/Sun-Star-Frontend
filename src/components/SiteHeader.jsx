import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  HiChevronDown,
  HiChevronRight,
  HiMenu,
  HiPhone,
  HiSearch,
  HiX,
} from "react-icons/hi";
import { FaFacebookF, FaYoutube, FaWhatsapp } from "react-icons/fa";
import useProducts from "../hooks/useProducts";
import useCategory from "../hooks/useCategory";
import { getImageUrl } from "../utils/getImageUrl";
import sunstarLogo from "../assets/SunStarLogo.png";
import { childrenOf, pathTo, topLevel } from "../utils/categoryTree";

// A dropdown list of sub-categories; ones with their own sub-categories fly out to the right.
// shortcut: a 4th menu level would open together with the 3rd, fine while the catalog is 3 levels deep.
const SubMenu = ({ categories, items }) => (
  <div className="w-60 rounded-xl bg-[#16181d] border border-[#282c35] shadow-2xl shadow-black/50 py-2">
    {items.map((sub) => {
      const subs = childrenOf(categories, sub.id);
      return (
        <div key={sub.id} className="relative group/sub">
          <Link
            to={`/category/${sub.slug}`}
            className="flex items-center justify-between gap-2 px-4 py-2.5 text-xs text-slate-300 hover:text-[#f3c26b] hover:bg-[#1f222a] hover:pl-5 transition-all duration-200"
          >
            <span>{sub.name}</span>
            {subs.length > 0 && <HiChevronRight className="text-sm opacity-60" />}
          </Link>
          {subs.length > 0 && (
            <div className="absolute left-full top-0 pl-1 opacity-0 invisible -translate-x-2 group-hover/sub:opacity-100 group-hover/sub:visible group-hover/sub:translate-x-0 transition-all duration-200 ease-out">
              <SubMenu categories={categories} items={subs} />
            </div>
          )}
        </div>
      );
    })}
  </div>
);

// The store's top bar and category menu, shared by every public page.
const SiteHeader = () => {
  const { products, fetchProducts } = useProducts();
  const { categories, getCategories } = useCategory();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const moreRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  // The whole catalogue, for search suggestions and the menu dropdowns.
  useEffect(() => {
    fetchProducts({ page: 1, limit: 200 });
  }, [fetchProducts]);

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

  const isHome = pathname === "/" || pathname === "/shop";
  const roots = topLevel(categories);
  // The open category and its parents, so the right top-level item lights up.
  const currentSlug = pathname.startsWith("/category/") ? pathname.slice(10) : null;
  const activeIds = pathTo(categories, categories?.find((c) => c.slug === currentSlug)).map((c) => c.id);

  // Every category, sub-categories indented under their parent.
  const nested = (items, depth = 0) =>
    items.flatMap((cat) => [{ cat, depth }, ...nested(childrenOf(categories, cat.id), depth + 1)]);

  // On the home page scroll to the footer; elsewhere go home and jump there.
  const goToContact = () => {
    setIsMenuOpen(false);
    const el = document.getElementById("contact-section");
    if (el) el.scrollIntoView({ behavior: "smooth" });
    else navigate("/#contact-section");
  };

  const goHome = () => {
    setIsMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const query = search.trim().toLowerCase();
  const matched = query
    ? (products || [])
        .filter((p) => p.title?.toLowerCase().includes(query))
        .sort((a, b) => a.title.localeCompare(b.title))
    : [];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-xl border-b border-sky-500/20 shadow-lg shadow-black/40 text-white">
      {/* Tier 1: logo, search, socials, inquiry */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 md:py-3.5 flex flex-wrap md:flex-nowrap items-center justify-between gap-3 md:gap-4">
        <Link to="/" onClick={goHome} className="flex items-center gap-3 group shrink-0">
          <img
            src={sunstarLogo}
            alt="Sunstar Logo"
            className="h-10 w-auto object-contain drop-shadow-md group-hover:scale-105 transition duration-300"
          />
          <div>
            <div className="flex items-center gap-1">
              <span className="text-2xl font-black tracking-wider text-sunstar-gold">SUNSTAR</span>
              <span className="text-[10px] text-sunstar-gold font-bold">®</span>
            </div>
            <p className="text-[10px] uppercase font-bold tracking-[0.2em] text-sunstar-gold -mt-1">
              Japan Technology
            </p>
          </div>
        </Link>

        <div
          className="order-last md:order-none basis-full md:basis-auto flex-1 max-w-2xl w-full relative"
          ref={searchRef}
        >
          <input
            type="text"
            placeholder="Search for products..."
            value={search}
            onFocus={() => setIsSearchOpen(true)}
            onChange={(e) => {
              setSearch(e.target.value);
              setIsSearchOpen(true);
            }}
            className="w-full bg-[#16181d] text-white placeholder-slate-400 rounded-full border border-[#282c35] pl-5 pr-12 py-2.5 text-sm outline-none focus:border-[#f3c26b] focus:ring-2 focus:ring-[#f3c26b]/20 shadow-inner transition"
          />
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search"
            className="absolute right-1.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#f3c26b]/15 hover:bg-[#f3c26b] text-[#f3c26b] hover:text-slate-950 flex items-center justify-center transition cursor-pointer"
          >
            <HiSearch className="text-base" />
          </button>

          {isSearchOpen && query !== "" && (
            <div className="absolute left-1/2 -translate-x-1/2 top-full mt-2 w-[92vw] max-w-5xl rounded-2xl bg-[#0f1013] border border-[#282c35] shadow-2xl z-50 max-h-[70vh] overflow-y-auto">
              {matched.length === 0 ? (
                <div className="px-6 py-6 text-sm text-slate-400 text-center">
                  No matching products found.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
                  {matched.map((prod) => (
                    <Link
                      key={prod.id}
                      to={`/product/${prod.slug}`}
                      onClick={() => {
                        setIsSearchOpen(false);
                        setSearch("");
                      }}
                      className="flex items-start gap-4 p-4 border-b border-r border-[#282c35]/70 hover:bg-[#16181d] transition group"
                    >
                      <img
                        src={getImageUrl(prod.thumbnail || prod.images?.[0]?.url)}
                        alt={prod.title}
                        className="w-16 h-16 rounded-lg object-contain bg-white/5 border border-[#282c35] shrink-0"
                      />
                      <span className="text-sm font-medium text-slate-200 group-hover:text-[#f3c26b] line-clamp-3 leading-snug">
                        {prod.title}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <div className="flex items-center gap-4 shrink-0">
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

          <button
            type="button"
            onClick={goToContact}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] text-slate-950 text-xs font-extrabold shadow-md shadow-[#f3c26b]/15 transition cursor-pointer"
            title="Contact & Dealer Inquiry"
          >
            <HiPhone className="text-sm shrink-0" />
            <span className="hidden sm:inline">Inquire</span>
          </button>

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

      {/* Phone / tablet menu */}
      {isMenuOpen && (
        <nav className="lg:hidden border-t border-[#282c35] bg-[#0f1013] max-h-[70vh] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-col text-sm font-bold uppercase tracking-wider">
            <Link
              to="/"
              onClick={goHome}
              className={`py-3 border-b border-[#282c35]/60 ${isHome ? "text-[#f3c26b]" : "text-slate-300"}`}
            >
              Home
            </Link>
            {nested(roots).map(({ cat, depth }) => (
              <Link
                key={cat.id}
                to={`/category/${cat.slug}`}
                onClick={() => setIsMenuOpen(false)}
                style={{ paddingLeft: depth * 16 }}
                className={`py-3 border-b border-[#282c35]/60 hover:text-[#f3c26b] transition flex items-center justify-between ${
                  depth > 0 ? "text-xs normal-case font-semibold" : ""
                } ${pathname === `/category/${cat.slug}` ? "text-[#f3c26b]" : depth > 0 ? "text-slate-400" : "text-slate-300"}`}
              >
                <span>{depth > 0 ? `– ${cat.name}` : cat.name}</span>
                <HiChevronRight className="text-base opacity-60" />
              </Link>
            ))}
            <Link
              to="/videos"
              onClick={() => setIsMenuOpen(false)}
              className={`py-3 border-b border-[#282c35]/60 ${pathname === "/videos" ? "text-[#f3c26b]" : "text-slate-300"}`}
            >
              Videos
            </Link>
            <button
              type="button"
              onClick={goToContact}
              className="py-3 text-left text-slate-300 hover:text-[#f3c26b] uppercase cursor-pointer"
            >
              Contact
            </button>
          </div>
        </nav>
      )}

      {/* Tier 2: desktop category menu */}
      <div className="hidden lg:block bg-[#0f1013]/90 border-t border-[#282c35] backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-nowrap items-center justify-start gap-1 xl:gap-2 py-2.5 text-xs uppercase font-bold tracking-wider">
          <Link
            to="/"
            onClick={goHome}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 ${
              isHome
                ? "text-slate-950 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] font-black shadow-md shadow-[#f3c26b]/20"
                : "text-slate-300 hover:text-[#f3c26b] hover:bg-[#16181d]"
            }`}
          >
            HOME
          </Link>

          {roots.slice(0, 5).map((cat, index) => {
            const subs = childrenOf(categories, cat.id);
            const isActive = activeIds.includes(cat.id);
            return (
              // The 5th category only fits on extra-wide screens; it is always under MORE too.
              <div key={cat.id} className={`relative group ${index === 4 ? "hidden 2xl:block" : ""}`}>
                <Link
                  to={`/category/${cat.slug}`}
                  className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all duration-200 flex items-center gap-1 hover:text-[#f3c26b] hover:bg-[#16181d] ${
                    isActive ? "text-[#f3c26b] bg-[#16181d]" : "text-slate-300"
                  }`}
                >
                  <span>{cat.name}</span>
                  {subs.length > 0 && (
                    <HiChevronDown className="text-[10px] opacity-60 group-hover:rotate-180 transition-transform duration-200" />
                  )}
                </Link>

                {subs.length > 0 && (
                  <div className="absolute left-0 top-full pt-2 z-50 normal-case tracking-normal font-semibold opacity-0 invisible translate-y-2 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200 ease-out">
                    <SubMenu categories={categories} items={subs} />
                  </div>
                )}
              </div>
            );
          })}

          {roots.length > 4 && (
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
                  {nested(roots).map(({ cat, depth }) => (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.slug}`}
                      onClick={() => setIsMoreOpen(false)}
                      style={{ paddingLeft: 16 + depth * 14 }}
                      className={`block pr-4 py-2 text-xs hover:text-[#f3c26b] hover:bg-[#1f222a] transition ${
                        depth > 0 ? "normal-case text-slate-400" : "text-slate-300"
                      }`}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          )}

          <Link
            to="/videos"
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition hover:text-[#f3c26b] ${
              pathname === "/videos" ? "text-[#f3c26b]" : "text-slate-400"
            }`}
          >
            VIDEOS
          </Link>

          <button
            type="button"
            onClick={goToContact}
            className="px-3 py-1.5 rounded-lg whitespace-nowrap text-slate-400 hover:text-[#f3c26b] transition cursor-pointer"
          >
            CONTACT
          </button>
        </div>
      </div>
    </header>
  );
};

export default SiteHeader;
