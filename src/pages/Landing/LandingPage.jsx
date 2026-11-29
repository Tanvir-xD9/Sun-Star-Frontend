import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
} from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { FaFacebook, FaTwitter, FaWhatsapp, FaYoutube } from "react-icons/fa6";
import {
  FiClock,
  FiMail,
  FiMapPin,
  FiMenu,
  FiPhoneCall,
  FiX,
} from "react-icons/fi";
import InternationalNews from "./NewsPages/InternationalNews";
import LatestNews from "./NewsPages/LatestNews";
import { useNavigate } from "react-router-dom";
import useCategory from "../../hooks/useCategory";
import Navbar from "./Navbar/Navbar";
/* ── MODERN SHADOWS & COLORS (LIGHT-THEME PALETTE) ── */
// const C = {
//   bgDark: "#F8FAFC", // light gray background (halka gray)
//   bgCard: "#ffffff", // white card background
//   bgCardHover: "#ffffff",
//   borderWhite: "rgba(15, 23, 42, 0.06)", // light slate border
//   navy: "#1A3A5F", // primary brand navy
//   navyD: "#0F172A", // deep dark slate text
//   navyL: "#1E293B", // medium slate text
//   primary: "#d4af37", // Emerald green standard buttons
//   primaryHover: "#d4af37",
//   primaryDark: "#10b981",
//   primaryL: "rgba(5, 150, 105, 0.15)",
//   white: "#ffffff",
//   offW: "#F1F5F9",
//   gray: "#64748B", // slate gray for description text
//   grayL: "#E2E8F0", // border gray
//   text: "#0F172A", // main text color
// };

/* ── DYNAMIC BACKGROUND BLOBS ───────────────────────── */
function BackgroundBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {/* Soft Pastel Glow Blob 1 */}
      <motion.div
        animate={{
          x: [0, 60, -40, 0],
          y: [0, -50, 70, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[10%] left-[5%] w-[350px] h-[350px] md:w-[500px] md:h-[500px] rounded-full bg-blue-400/5 blur-[120px]"
      />
      {/* Soft Pastel Glow Blob 2 */}
      <motion.div
        animate={{
          x: [0, -80, 40, 0],
          y: [0, 70, -60, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-[40%] right-[10%] w-[400px] h-[400px] md:w-[600px] md:h-[600px] rounded-full bg-[#d4af37]/5 blur-[130px]"
      />
      {/* Soft Pastel Glow Blob 3 */}
      <motion.div
        animate={{
          x: [0, 50, -50, 0],
          y: [0, 80, 40, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 22,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute bottom-[10%] left-[20%] w-[300px] h-[300px] md:w-[450px] md:h-[450px] rounded-full bg-indigo-400/5 blur-[110px]"
      />
      {/* Soft Dark Tech Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(15,23,42,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(15,23,42,0.015)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_80%,transparent_100%)]" />
    </div>
  );
}

/* ── CUSTOM SECTION ANIMATIONS ───────────────────────── */
// Stagger container
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.05,
    },
  },
};

// Hero Banner Left (Text slides in from left)
const bannerLeftVariants = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.85,
      ease: [0.16, 1, 0.3, 1],
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

const bannerItemVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] },
  },
};

// Hero Banner Right (Image slides in from right)
const bannerRightVariants = {
  hidden: { opacity: 0, x: 100, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
  },
};

// Stats item skew reveal
const statItemVariants = {
  hidden: { opacity: 0, y: 45, skewY: 3 },
  visible: {
    opacity: 1,
    y: 0,
    skewY: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

// How It Works / Steps card (niche theke asbe staggered)
const howCardVariants = {
  hidden: { opacity: 0, y: 70 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

// Features card pop & spring
const featureCardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 85,
      damping: 14,
    },
  },
};

// Subjects card pop & rotate spring
const subjectCardVariants = {
  hidden: { opacity: 0, scale: 0.6, rotate: -3 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  },
};

// Testimonials card slide & tilt
const testimonialCardVariants = {
  hidden: { opacity: 0, y: 40, x: -25 },
  visible: {
    opacity: 1,
    y: 0,
    x: 0,
    transition: { duration: 0.75, ease: [0.16, 1, 0.3, 1] },
  },
};

// Download left-to-right content
const downloadLeftVariants = {
  hidden: { opacity: 0, x: -80 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
};

const downloadRightVariants = {
  hidden: { opacity: 0, x: 80, scale: 0.95 },
  visible: {
    opacity: 1,
    x: 0,
    scale: 1,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
};

/* ── SCROLL ANIMATE-IN WRAPPER ───────────────────────── */
function ScrollReveal({ children, delay = 0, y = 35 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

/* ── SECTION LABEL ──────────────────────────────────── */
function SectionTag({ children }) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      className="inline-block text-xs font-bold bg-[#1A3A5F]/5 text-[#1A3A5F] border border-[#1A3A5F]/15 rounded-full px-4 py-1.5 mb-4 tracking-widest uppercase shadow-sm"
    >
      {children}
    </motion.span>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // const navigate = useNavigate();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };
  const navigate = useNavigate();


  const handleNavClick = (item) => {
    switch (item.type) {
      case "route":
        navigate(item.path);
        break;

      case "category":
        navigate(item.path);
        break;

      case "section": {
        const section = document.getElementById(item.path);

        if (section) {
          section.scrollIntoView({
            behavior: "smooth",
          });
        } else {
          navigate("/", {
            state: {
              scrollTo: item.path,
            },
          });
        }

        break;
      }

      default:
        break;
    }

    setOpen(false);
  };
  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-slate-200/50 shadow-sm py-3"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between">
        {/* LOGO */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="text-2xl font-extrabold text-[#1A3A5F] cursor-pointer"
        >
          Diganta <span className="text-diganta-red">নোয়াখালী</span>
        </motion.div>

        {/* DESKTOP MENU */}

        <Navbar handleNavClick={handleNavClick} />

        {/* DESKTOP ACTIONS */}
        <div className="hidden md:flex items-center gap-3"></div>

        {/* MOBILE TOGGLE */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-[#1A3A5F]"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-6 py-5 flex flex-col gap-4"
          >
            <Navbar
              handleNavClick={(item) => {
                handleNavClick(item);
                setOpen(false);
              }}
              mobile
            />
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
/* ── HERO ───────────────────────────────────────────── */
const featuredNews = [
  {
    title: "নোয়াখালীতে নতুন উন্নয়ন প্রকল্প উদ্বোধন",
    description:
      "নোয়াখালীর উন্নয়নে নতুন সড়ক, শিক্ষা ও স্বাস্থ্য খাতে বড় ধরনের প্রকল্প গ্রহণ করা হয়েছে।",
    category: "জাতীয়",
    time: "১০ মিনিট আগে",
    image:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "আবহাওয়ার পূর্বাভাস: বৃষ্টি বাড়তে পারে",
    description:
      "আগামী ২৪ ঘণ্টায় দেশের বিভিন্ন এলাকায় ভারী বৃষ্টিপাতের সম্ভাবনা রয়েছে।",
    category: "আবহাওয়া",
    time: "৩০ মিনিট আগে",
    image:
      "https://images.unsplash.com/photo-1500674425229-f692875b0ab7?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "শিক্ষাখাতে নতুন নির্দেশনা জারি",
    description: "সরকার নতুন শিক্ষা নীতিতে গুরুত্বপূর্ণ আপডেট দিয়েছে।",
    category: "শিক্ষা",
    time: "১ ঘন্টা আগে",
    image:
      "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?auto=format&fit=crop&w=800&q=80",
  },
];
function Hero() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % featuredNews.length);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const news = featuredNews[index];

  return (
    <section
      id="home"
      className="pt-24 pb-12 md:pt-32 md:pb-16 relative overflow-hidden text-slate-800 z-10"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 grid md:grid-cols-2 gap-16 items-center">
        {/* LEFT SIDE - FEATURED NEWS */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={bannerLeftVariants}
          className="space-y-6 text-left"
        >
          {/* Breaking Tag */}
          <motion.div variants={bannerItemVariants}>
            <span className="inline-block bg-red-200 text-diganta-red text-xs font-bold px-3 py-1 rounded-full">
              ব্রেকিং নিউজ
            </span>

            <h1 className="text-3xl md:text-5xl font-extrabold leading-tight mt-4 text-[#0F172A] transition-all duration-500">
              {news.title}
            </h1>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={bannerItemVariants}
            className="text-base md:text-lg text-slate-600 leading-relaxed max-w-xl transition-all duration-500"
          >
            {news.description}
          </motion.p>

          {/* Meta Info */}
          <motion.div
            variants={bannerItemVariants}
            className="flex items-center gap-4 text-sm text-slate-500"
          >
            <span>📍 {news.category}</span>
            <span>•</span>
            <span>🕒 {news.time}</span>
          </motion.div>

          {/* Buttons */}
          <motion.div
            variants={bannerItemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-2"
          >
            <motion.a
              href="#latest"
              whileHover={{
                scale: 1.05,
              }}
              whileTap={{ scale: 0.95 }}
              className="bg-diganta-red text-white text-center px-8 py-4 rounded-xl font-bold text-lg transition"
            >
              বিস্তারিত পড়ুন
            </motion.a>

            <motion.a
              href="#news"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-transparent border-2 border-diganta-red text-diganta-red text-center px-8 py-4 rounded-xl font-bold text-lg transition"
            >
              সব খবর দেখুন
            </motion.a>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE - IMAGE + HEADLINES */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={bannerRightVariants}
          className="hidden md:block relative justify-self-center w-full max-w-[500px]"
        >
          {/* Glow Background */}
          <div className="absolute -inset-1.5 bg-gradient-to-r from-diganta-red to-diganta-blue rounded-2xl blur-lg opacity-25" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            {/* Featured Image */}
            <img
              src={news.image}
              alt={news.title}
              className="rounded-2xl shadow-xl border border-slate-200 w-full object-cover aspect-[4/3] transition-all duration-500"
            />

            {/* Floating Headlines Card */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 1,
              }}
              className="absolute -bottom-10 left-6 right-6 bg-white border border-slate-100 rounded-xl p-4 shadow-xl"
            >
              <h3 className="text-sm font-bold text-slate-700 mb-2">
                সর্বশেষ খবর
              </h3>

              <ul className="space-y-2 text-sm text-slate-600">
                {featuredNews.map((item, i) => (
                  <li
                    key={i}
                    className={i === index ? "font-bold text-diganta-red" : ""}
                  >
                    • {item.title}
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        </motion.div>
        <div className="flex gap-2 mt-4 justify-center">
          {featuredNews.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-2 w-2 rounded-full transition ${
                i === index ? "bg-diganta-red w-4" : "bg-slate-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── NEWS_GRID ──────────────────────────────────────────── */
const NEWS_GRID = [
  {
    title: "কলকাতার 'সোহরাওয়ার্দী অ্যাভিনিউ' নাম পরিবর্তন নিয়ে বিতর্ক কেন?",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620",
    time: "২ ঘন্টা আগে",
  },
  {
    title: "ইরানের জ্বালানি তেল বিক্রিতে নতুন নিষেধাজ্ঞা",
    image: "https://images.unsplash.com/photo-1504711434969-e33886168f5c",
    time: "৫ ঘন্টা আগে",
  },
  {
    title: "সাত দিনের বৃষ্টির পূর্বাভাস, কী করবে দেশ?",
    image: "https://images.unsplash.com/photo-1500674425229-f692875b0ab7",
    time: "৭ ঘন্টা আগে",
  },
  {
    title: "ব্রিটিশ প্রধানমন্ত্রী স্টারমারের পদত্যাগের গুঞ্জন",
    image: "https://images.unsplash.com/photo-1520975922203-b2a4b3d4f1a4",
    time: "৬ ঘন্টা আগে",
  },
  {
    title: "শিক্ষাখাতে নতুন সংস্কার পরিকল্পনা ঘোষণা",
    image: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f",
    time: "৮ ঘন্টা আগে",
  },
];

function NewsGrid() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10 md:mt-16 max-w-7xl mx-auto px-6 md:px-8">
      {/* LEFT BIG NEWS */}
      <div className="md:col-span-2 space-y-4">
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          <img
            src={NEWS_GRID[0].image}
            className="w-full h-[320px] object-cover"
          />
          <div className="absolute bottom-0 bg-gradient-to-t from-black/70 to-transparent p-5 w-full text-white">
            <h2 className="text-xl font-bold">{NEWS_GRID[0].title}</h2>
            <p className="text-sm mt-1">{NEWS_GRID[0].time}</p>
          </div>
        </div>

        {/* SECOND BIG CARD */}
        <div className="relative rounded-xl overflow-hidden shadow-lg">
          <img
            src={NEWS_GRID[1].image}
            className="w-full h-[220px] object-cover"
          />
          <div className="absolute bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 w-full text-white">
            <h2 className="text-lg font-semibold">{NEWS_GRID[1].title}</h2>
            <p className="text-xs mt-1">{NEWS_GRID[1].time}</p>
          </div>
        </div>
      </div>

      {/* RIGHT SMALL LIST */}
      <div className="space-y-4">
        {NEWS_GRID.slice(2).map((news, i) => (
          <div
            key={i}
            className="flex gap-3 bg-white rounded-lg shadow-sm p-3 hover:shadow-md transition"
          >
            <img
              src={news.image}
              className="w-20 h-20 object-cover rounded-md"
            />
            <div>
              <h3 className="text-sm font-semibold line-clamp-2">
                {news.title}
              </h3>
              <p className="text-xs text-slate-500 mt-1">{news.time}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Stats() {
  return (
    <section className="relative py-8 md:py-10 border-y border-slate-200/60 bg-gradient-to-r from-slate-50 via-slate-100/50 to-slate-50 z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-2 md:grid-cols-5 gap-6 md:gap-4 justify-center"
        >
          {STATS.map((s, i) => (
            <motion.div
              key={s.label}
              variants={statItemVariants}
              whileHover={{ y: -5, scale: 1.03 }}
              className="text-center p-6 rounded-2xl bg-white border border-slate-200/50 shadow-md"
            >
              <div className="text-3xl md:text-4xl font-black text-[#1A3A5F] tracking-tight">
                <Counter value={s.val} suffix={s.suffix} />
              </div>
              <div className="text-xs md:text-sm text-slate-500 mt-2 font-semibold tracking-wide uppercase">
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ── CONTACT US ─────────────────────────────────────── */
function ContactUs() {
  const contactInfo = [
    {
      icon: <FiMapPin size={22} />,
      title: "অফিস ঠিকানা",
      detail: "Diganta Nowakhali Office, Maijdee, Noakhali, Bangladesh",
      color: "bg-red-500/10 text-red-600",
    },
    {
      icon: <FiPhoneCall size={22} />,
      title: "হেল্পলাইন",
      detail: "+880 1900-NEWS-01 / +880 1700-NEWS-02",
      color: "bg-[#0F172A]/10 text-[#0F172A]",
    },
    {
      icon: <FiMail size={22} />,
      title: "ইমেইল",
      detail: "news@digantanowakhali.com / info@digantanowakhali.com",
      color: "bg-amber-500/10 text-amber-600",
    },
    {
      icon: <FiClock size={22} />,
      title: "সম্পাদকীয় সময়",
      detail: "সকাল ৯:০০ - রাত ৯:০০ (প্রতিদিন)",
      color: "bg-emerald-500/10 text-emerald-600",
    },
  ];

  return (
    <section
      id="contact-us"
      className="relative py-12 md:py-16 bg-white text-slate-800 z-10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* HEADER */}
        <div className="text-center mb-10 max-w-xl mx-auto">
          <span className="inline-block bg-red-200 text-red-600 text-xs font-bold px-3 py-1 rounded-full">
            যোগাযোগ
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight mt-3">
            আমাদের সাথে যোগাযোগ করুন
          </h2>

          <p className="text-base md:text-lg text-slate-500 mt-4 leading-relaxed">
            সংবাদ, বিজ্ঞাপন বা রিপোর্ট জমা দিতে আমাদের অফিসে যোগাযোগ করুন।
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-10 items-center">
          {/* LEFT SIDE - CONTACT INFO */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-6 space-y-5"
          >
            {contactInfo.map((item) => (
              <motion.div
                key={item.title}
                whileHover={{ x: 6, scale: 1.01 }}
                className="flex gap-5 items-center p-5 rounded-2xl border border-slate-200/60 bg-slate-50/50 hover:bg-white hover:shadow-lg transition-all"
              >
                <div
                  className={`w-12 h-12 min-w-12 rounded-xl flex items-center justify-center font-bold ${item.color}`}
                >
                  {item.icon}
                </div>

                <div className="text-left">
                  <h4 className="text-base font-bold text-[#0F172A]">
                    {item.title}
                  </h4>
                  <p className="text-sm text-slate-600 mt-1 font-medium">
                    {item.detail}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* RIGHT SIDE - NEWS OFFICE SUPPORT CARD */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="md:col-span-6 flex justify-center relative"
          >
            {/* background glow */}
            <div className="absolute w-[280px] h-[280px] rounded-full bg-red-500/10 blur-[60px] -z-10" />
            <div className="absolute w-[180px] h-[180px] rounded-full bg-amber-400/10 blur-[40px] -z-10" />

            <div className="w-full max-w-[400px] bg-slate-50 border border-slate-200/80 rounded-3xl p-8 text-center shadow-xl relative">
              {/* icon */}
              <div className="relative w-20 h-20 bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-red-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <FiPhoneCall size={34} />
              </div>

              <h3 className="text-xl font-extrabold text-[#0F172A] mb-2">
                নিউজ ডেস্ক সহায়তা
              </h3>

              <p className="text-sm text-slate-500 leading-relaxed max-w-[260px] mx-auto mb-6">
                আপনার এলাকার সংবাদ, অভিযোগ বা গুরুত্বপূর্ণ তথ্য আমাদের নিউজ
                টিমকে জানান।
              </p>

              <motion.a
                href="tel:+8801900000000"
                whileHover={{
                  scale: 1.05,
                  background: "#0F172A",
                  boxShadow: "0 8px 20px rgba(15,23,42,0.2)",
                }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-3 bg-[#0F172A] text-white font-bold text-sm px-6 py-3.5 rounded-xl transition-all"
              >
                <FiPhoneCall size={16} />
                কল করুন: নিউজ ডেস্ক
              </motion.a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialMedia() {
  const socials = [
    {
      name: "Facebook",
      link: "https://facebook.com/",
      desc: "সর্বশেষ সংবাদ ও আপডেট পেতে ফলো করুন",
      color: "bg-blue-500/10 text-blue-600",
      icon: <FaFacebook size={22} />,
    },
    {
      name: "YouTube",
      link: "https://youtube.com",
      desc: "ভিডিও নিউজ ও রিপোর্ট দেখুন",
      color: "bg-red-500/10 text-red-600",
      icon: <FaYoutube size={22} />,
    },
    {
      name: "WhatsApp Channel",
      link: "https://whatsapp.com",
      desc: "তাৎক্ষণিক ব্রেকিং নিউজ পান",
      color: "bg-green-500/10 text-green-600",
      icon: <FaWhatsapp size={22} />,
    },
    {
      name: "Twitter / X",
      link: "https://twitter.com",
      desc: "লাইভ আপডেট ও ট্রেন্ডিং নিউজ",
      color: "bg-slate-900/10 text-slate-800",
      icon: <FaTwitter size={22} />,
    },
  ];

  return (
    <section
      id="social-media"
      className="py-14 md:py-20 bg-white text-slate-800"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        {/* HEADER */}
        <div className="text-center mb-12">
          <span className="inline-block bg-red-100 text-red-600 text-xs font-bold px-3 py-1 rounded-full">
            সামাজিক মাধ্যম
          </span>

          <h2 className="text-3xl md:text-5xl font-extrabold mt-3 text-[#0F172A]">
            দিগন্ত নোয়াখালীর সাথে যুক্ত থাকুন
          </h2>

          <p className="text-slate-500 mt-4 max-w-xl mx-auto">
            আমাদের সোশ্যাল মিডিয়া প্ল্যাটফর্মগুলোতে যুক্ত থাকুন এবং সর্বশেষ খবর
            সবার আগে পান।
          </p>
        </div>

        {/* GRID */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {socials.map((item) => (
            <a
              key={item.name}
              href={item.link}
              target="_blank"
              rel="noreferrer"
              className="group p-6 rounded-2xl border border-slate-200 bg-slate-50 hover:bg-white hover:shadow-lg transition-all duration-300"
            >
              {/* ICON */}
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${item.color}`}
              >
                {item.icon}
              </div>

              {/* TEXT */}
              <h3 className="text-lg font-bold text-black group-hover:text-diganta-red transition">
                {item.name}
              </h3>

              <p className="text-sm text-slate-500 mt-2 leading-relaxed">
                {item.desc}
              </p>

              <div className="mt-4 text-sm font-semibold text-red-600 opacity-0 group-hover:opacity-100 transition">
                Follow →
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-[#1c1c1c] text-white">
      {/* Top red bar */}
      <div className="bg-diganta-red">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <h2 className="text-3xl font-bold">
            Diganta <span className="font-normal">নোয়াখালী</span>
          </h2>
        </div>
      </div>

      {/* Footer Content */}
      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Top Text */}
        <div className="text-lg font-medium mb-6">
          দ্বিগন্ত নোয়াখালীর ওপর কেন আপনি আস্থা রাখতে পারেন
        </div>

        <div className="border-t border-gray-700 mb-8"></div>

        {/* Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-10 gap-x-8 text-lg font-medium">
          <a href="#" className="hover:underline">
            ব্যবহারের শর্তাবলী
          </a>

          <a href="#" className="hover:underline">
            প্রাইভেসি নীতি
          </a>

          <a href="#" className="hover:underline">
            দ্বিগন্ত নোয়াখালীর সাথে যোগাযোগ করুন
          </a>

          <a href="#" className="hover:underline">
            Do not share or sell my info
          </a>

          <a href="#" className="hover:underline">
            দ্বিগন্ত নোয়াখালীর সম্পর্কে
          </a>

          <a href="#" className="hover:underline">
            কুকিজ
          </a>

          <a href="#" className="hover:underline">
            অন্যান্য ভাষায় দ্বিগন্ত নোয়াখালীর সংবাদ
          </a>
        </div>

        <div className="border-t border-gray-700 mt-8 mb-5"></div>

        {/* Copyright */}
        <p className="text-sm text-gray-300 leading-relaxed">
          © 2026 দ্বিগন্ত নোয়াখালীর বাইরের কোন সাইটের তথ্যের জন্য দ্বিগন্ত
          নোয়াখালীর দায়বদ্ধ নয়। বাইরের লিংক সম্পর্কে দ্বিগন্ত নোয়াখালীর
          দৃষ্টিভঙ্গি সম্পর্কে পড়ুন।
        </p>
      </div>
    </footer>
  );
}

/* ── ROOT LANDING PAGE ──────────────────────────────── */
export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="bg-[#F8FAFC] min-h-screen text-[#0F172A] font-sans antialiased overflow-x-hidden relative selection:bg-diganta-red selection:text-white">
      {/* Scroll indicator bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-diganta-red via-diganta-hover to-diganta-lightGray origin-[0%] z-50 shadow-sm"
      />

      {/* Dynamic Animated Grid/Blobs background */}
      <BackgroundBlobs />

      <div className="relative z-10">
        <Nav />
        <Hero />
        <NewsGrid />

        <InternationalNews id="international" />
        <LatestNews id="latest" />
        <ContactUs />
        <SocialMedia />
        <Footer />
      </div>
    </div>
  );
}
