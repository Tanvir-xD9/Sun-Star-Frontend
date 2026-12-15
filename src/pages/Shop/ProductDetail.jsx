import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {
  HiArrowRight,
  HiChevronRight,
  HiEye,
  HiPhone,
  HiShieldCheck,
  HiSparkles,
  HiCheckCircle,
} from "react-icons/hi";
import { FaWhatsapp } from "react-icons/fa";
import api from "../../config/api";
import { getImageUrl } from "../../utils/getImageUrl";
import useProducts from "../../hooks/useProducts";
import SiteHeader from "../../components/SiteHeader";

const ProductDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const {
    products: relatedRaw,
    loading: relatedLoading,
    fetchProducts: fetchRelated,
  } = useProducts();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const res = await api.get(`/api/products/${slug}`);
        if (res.data.success) {
          setProduct(res.data.data);
          setSelectedImage(res.data.data.thumbnail);
        }
      } catch (err) {
        console.error("Fetch product error:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
    window.scrollTo({ top: 0 });
  }, [slug]);

  // Related products: same category only.
  const categoryId = product?.categoryId;
  useEffect(() => {
    if (categoryId) fetchRelated({ page: 1, limit: 9, categoryId });
  }, [categoryId, fetchRelated]);

  const related = categoryId
    ? (relatedRaw || []).filter((p) => p.id !== product?.id).slice(0, 8)
    : [];

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0c0d10] flex flex-col">
        <SiteHeader />
        <div className="flex-1 flex items-center justify-center">
          <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#f3c26b]"></div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0c0d10] text-white flex flex-col">
        <SiteHeader />
        <div className="flex-1 flex flex-col items-center justify-center p-4">
          <h2 className="text-xl font-bold text-slate-200">Product Not Found</h2>
          <Link to="/" className="mt-4 text-[#f3c26b] font-medium hover:underline">
            Return to Sunstar Store
          </Link>
        </div>
      </div>
    );
  }

  // Combine product.thumbnail and product.images into a unified gallery array
  const gallery = [];
  if (product.thumbnail) {
    gallery.push({ id: "thumb", url: product.thumbnail });
  }
  if (product.images && product.images.length > 0) {
    product.images.forEach((img) => {
      if (img.url !== product.thumbnail) {
        gallery.push(img);
      }
    });
  }

  return (
    <div className="min-h-screen bg-[#0c0d10] text-slate-100">
      <SiteHeader />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Breadcrumb */}
        <nav className="flex flex-wrap items-center gap-1.5 text-xs sm:text-sm text-slate-400 mb-6">
          <Link to="/" className="hover:text-[#f3c26b] transition">Home</Link>
          {product.category && (
            <>
              <HiChevronRight className="opacity-60" />
              <Link
                to={`/category/${product.category.slug}`}
                className="hover:text-[#f3c26b] transition"
              >
                {product.category.name}
              </Link>
            </>
          )}
          <HiChevronRight className="opacity-60" />
          <span className="text-slate-200 line-clamp-1">{product.title}</span>
        </nav>

        {/* Product Card Container */}
        <div className="bg-[#16181d] rounded-3xl shadow-2xl border border-[#282c35] overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10">
          {/* Images Section (Left 6 cols) */}
          <div className="lg:col-span-6 space-y-4">
            {/* Main Showcase Image */}
            <div className="aspect-square bg-[#0f1013] rounded-2xl overflow-hidden border border-[#282c35] flex items-center justify-center relative group">
              <img
                src={getImageUrl(selectedImage || product.thumbnail || "/SunStarLogo.png")}
                alt={product.title}
                className="w-full h-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
              />
              {product.discountPrice && (
                <span className="absolute top-4 left-4 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] text-slate-950 text-xs font-black px-3 py-1 rounded-full shadow-lg">
                  SPECIAL OFFER
                </span>
              )}
            </div>

            {/* Thumbnail Strip (1 to 5 Photos) */}
            {gallery.length > 1 && (
              <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-none">
                {gallery.map((img, idx) => (
                  <button
                    key={img.id || idx}
                    type="button"
                    onClick={() => setSelectedImage(img.url)}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 bg-[#0f1013] transition ${
                      selectedImage === img.url
                        ? "border-[#f3c26b] shadow-md shadow-[#f3c26b]/20 scale-105"
                        : "border-[#282c35] opacity-60 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={getImageUrl(img.url)}
                      alt={`View ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Section (Right 6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div>
              {/* Category & Japan Tech Tag */}
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#f3c26b] uppercase tracking-widest bg-[#f3c26b]/15 px-3 py-1 rounded-full border border-[#f3c26b]/30">
                  {product.category?.name || "Flashlight"}
                </span>
                <span className="text-[11px] font-semibold text-slate-400 flex items-center gap-1">
                  <HiSparkles className="text-[#f3c26b]" /> Japan Standard
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mt-4 leading-tight">
                {product.title}
              </h1>

              {product.sku && (
                <p className="text-xs text-slate-400 mt-1.5 font-mono">
                  MODEL / SKU: <span className="text-slate-200">{product.sku}</span>
                </p>
              )}

              {/* Price & Savings */}
              <div className="mt-5 flex items-baseline gap-3">
                {product.discountPrice ? (
                  <>
                    <span className="text-3xl sm:text-4xl font-black text-white">
                      ৳{product.discountPrice}
                    </span>
                    <span className="text-lg text-slate-500 line-through">
                      ৳{product.price}
                    </span>
                    <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                      Save ৳{Math.round(product.price - product.discountPrice)}
                    </span>
                  </>
                ) : (
                  <span className="text-3xl sm:text-4xl font-black text-white">
                    ৳{product.price}
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="mt-4 flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    product.stock > 0 ? "bg-emerald-400" : "bg-red-500"
                  }`}
                ></span>
                <span className="text-xs font-semibold text-slate-300">
                  {product.stock > 0
                    ? `In Stock (${product.stock} units available)`
                    : "Currently Out of Stock"}
                </span>
              </div>

              {/* Product Overview & Description */}
              <div className="mt-6 border-t border-[#282c35] pt-6">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                  Product Overview & Specifications
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line">
                  {product.description ||
                    "Engineered with Japanese standard technology for high lumens, long-lasting rechargeable battery cells, and weather-resistant durability."}
                </p>
              </div>

              {/* Feature Highlights */}
              <div className="grid grid-cols-2 gap-3 mt-6 text-xs text-slate-300">
                <div className="flex items-center gap-2 bg-[#0f1013] p-2.5 rounded-xl border border-[#282c35]">
                  <HiCheckCircle className="text-[#f3c26b] text-base shrink-0" />
                  <span>High Lumen Output</span>
                </div>
                <div className="flex items-center gap-2 bg-[#0f1013] p-2.5 rounded-xl border border-[#282c35]">
                  <HiShieldCheck className="text-[#f3c26b] text-base shrink-0" />
                  <span>100% Genuine Sunstar</span>
                </div>
              </div>
            </div>

            {/* Dealer Inquiry & Contact Actions */}
            <div className="mt-8 border-t border-[#282c35] pt-6 space-y-3">
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <a
                  href={`https://wa.me/8801800786782?text=${encodeURIComponent(
                    `Hello Sunstar, I would like to inquire about: ${product.title}${product.sku ? ` (SKU: ${product.sku})` : ""}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] text-slate-950 font-extrabold py-3.5 px-6 rounded-xl transition shadow-lg shadow-[#f3c26b]/15 flex items-center justify-center gap-2 text-sm"
                >
                  <FaWhatsapp className="text-lg" />
                  Inquire on WhatsApp
                </a>

                <a
                  href="tel:+8801800786782"
                  className="sm:w-auto bg-[#0f1013] hover:bg-[#1f2229] border border-[#282c35] hover:border-[#f3c26b]/60 text-white font-bold py-3.5 px-6 rounded-xl transition flex items-center justify-center gap-2 text-sm"
                >
                  <HiPhone className="text-[#f3c26b] text-lg" />
                  Call Dealer
                </a>
              </div>
              <p className="text-[11px] text-slate-400 text-center sm:text-left">
                Interested in wholesale or retail availability? Reach us at{" "}
                <span className="text-[#f3c26b] font-semibold">+880 1800-SUNSTAR (786782)</span>.
              </p>
            </div>
          </div>
        </div>

        {/* Related Products (same category) */}
        {product.category && (
          <section className="mt-12">
            <div className="flex items-end justify-between gap-4 border-b border-[#282c35] mb-6">
              <h2 className="relative pb-3 text-sm sm:text-base font-bold uppercase tracking-wide text-[#f3c26b]">
                Related Products
                <span className="absolute left-0 right-0 -bottom-px h-0.5 rounded-full bg-[#f3c26b]" />
              </h2>
              <Link
                to={`/category/${product.category.slug}`}
                className="pb-3 text-xs sm:text-sm font-semibold text-slate-400 hover:text-[#f3c26b] transition inline-flex items-center gap-1"
              >
                View all {product.category.name} <HiArrowRight />
              </Link>
            </div>

            {relatedLoading ? (
              <div className="flex justify-center py-12">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#f3c26b]"></div>
              </div>
            ) : related.length === 0 ? (
              <p className="text-sm text-slate-400 py-8 text-center bg-[#16181d] rounded-2xl border border-[#282c35]">
                No other products in {product.category.name} yet.
              </p>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-6">
                {related.map((p) => (
                  <Link
                    key={p.id}
                    to={`/product/${p.slug}`}
                    className="bg-[#16181d] rounded-2xl border border-[#282c35] hover:border-[#f3c26b]/50 overflow-hidden shadow-sm hover:shadow-xl hover:shadow-[#f3c26b]/5 transition-all duration-300 flex flex-col group"
                  >
                    <div className="relative aspect-square bg-[#0f1013] overflow-hidden">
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
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[11px] font-bold text-[#f3c26b] uppercase tracking-wider">
                          {p.category?.name}
                        </span>
                        <h3 className="font-semibold text-white text-sm mt-0.5 line-clamp-1 group-hover:text-[#f3c26b] transition">
                          {p.title}
                        </h3>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        {p.discountPrice ? (
                          <div className="flex items-baseline gap-1.5">
                            <span className="font-bold text-white text-base">৳{p.discountPrice}</span>
                            <span className="text-xs text-slate-500 line-through">৳{p.price}</span>
                          </div>
                        ) : (
                          <span className="font-bold text-white text-base">৳{p.price}</span>
                        )}
                        <span className="p-2 rounded-xl bg-[#282c35] group-hover:bg-[#f3c26b] text-[#f3c26b] group-hover:text-slate-950 transition shadow-sm">
                          <HiEye className="text-lg" />
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
