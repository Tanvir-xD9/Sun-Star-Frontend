import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { HiArrowLeft, HiShoppingCart, HiShieldCheck, HiSparkles, HiCheckCircle } from "react-icons/hi";
import api from "../../config/api";
import useCartStore from "../../store/cartStore";
import showToast from "../../utils/toast";
import { getImageUrl } from "../../utils/getImageUrl";

const ProductDetail = () => {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCartStore();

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
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, quantity);
    showToast(`Added ${quantity} x ${product.title} to your cart!`, "success");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#0c0d10] flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-[#f3c26b]"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0c0d10] text-white flex flex-col items-center justify-center p-4">
        <h2 className="text-xl font-bold text-slate-200">Product Not Found</h2>
        <Link to="/" className="mt-4 text-[#f3c26b] font-medium hover:underline">
          Return to Sunstar Store
        </Link>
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
    <div className="min-h-screen bg-[#0c0d10] text-slate-100 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-[#f3c26b] transition mb-6"
        >
          <HiArrowLeft /> Back to Products Catalog
        </Link>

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

            {/* Actions: Quantity + Add to Cart */}
            <div className="mt-8 border-t border-[#282c35] pt-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center bg-[#0f1013] border border-[#282c35] rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-3 hover:bg-[#282c35] text-slate-300 font-bold transition"
                >
                  -
                </button>
                <span className="px-5 py-3 text-sm font-bold text-white min-w-[3rem] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-3 hover:bg-[#282c35] text-slate-300 font-bold transition"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-1 w-full bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] disabled:opacity-50 text-slate-950 font-extrabold py-3.5 px-6 rounded-xl transition shadow-lg shadow-[#f3c26b]/10 flex items-center justify-center gap-2"
              >
                <HiShoppingCart className="text-xl" />
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
