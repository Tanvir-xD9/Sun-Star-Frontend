import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { HiArrowLeft, HiShoppingCart, HiStar, HiCheck } from "react-icons/hi";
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
        console.error(err);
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
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
        <h2 className="text-xl font-bold text-gray-800">Product Not Found</h2>
        <Link to="/" className="mt-4 text-blue-600 font-medium hover:underline">
          Return to Sunstar Store
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600 transition mb-6"
        >
          <HiArrowLeft /> Back to Products
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden grid grid-cols-1 md:grid-cols-2 gap-8 p-6 sm:p-8">
          {/* Images */}
          <div>
            <div className="aspect-square bg-gray-50 rounded-xl overflow-hidden border border-gray-200">
              <img
                src={getImageUrl(selectedImage || product.thumbnail || "/logo.png")}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
            {product.images?.length > 0 && (
              <div className="flex gap-3 mt-4">
                {product.images.map((img) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(img.url)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition ${
                      selectedImage === img.url ? "border-blue-600" : "border-gray-200"
                    }`}
                  >
                    <img src={getImageUrl(img.url)} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details */}
          <div className="flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2.5 py-1 rounded">
                {product.category?.name || "General"}
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mt-3">
                {product.title}
              </h1>
              {product.sku && (
                <p className="text-xs text-gray-400 mt-1">SKU: {product.sku}</p>
              )}

              {/* Price */}
              <div className="mt-4 flex items-baseline gap-3">
                {product.discountPrice ? (
                  <>
                    <span className="text-3xl font-extrabold text-gray-900">
                      ৳{product.discountPrice}
                    </span>
                    <span className="text-lg text-gray-400 line-through">
                      ৳{product.price}
                    </span>
                  </>
                ) : (
                  <span className="text-3xl font-extrabold text-gray-900">
                    ৳{product.price}
                  </span>
                )}
              </div>

              {/* Stock */}
              <div className="mt-4 flex items-center gap-2">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    product.stock > 0 ? "bg-green-500" : "bg-red-500"
                  }`}
                ></span>
                <span className="text-xs font-semibold text-gray-600">
                  {product.stock > 0
                    ? `In Stock (${product.stock} units available)`
                    : "Currently Out of Stock"}
                </span>
              </div>

              {/* Description */}
              <div className="mt-6 border-t border-gray-100 pt-6">
                <h3 className="text-sm font-bold text-gray-800 uppercase tracking-wider mb-2">
                  Product Overview
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {product.description || "No specific details provided for this item."}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 border-t border-gray-100 pt-6 flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3.5 py-2 hover:bg-gray-100 text-gray-600 font-bold"
                >
                  -
                </button>
                <span className="px-4 py-2 text-sm font-semibold text-gray-800">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-3.5 py-2 hover:bg-gray-100 text-gray-600 font-bold"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={product.stock <= 0}
                className="flex-1 w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-semibold py-3 px-6 rounded-lg transition shadow-md flex items-center justify-center gap-2"
              >
                <HiShoppingCart className="text-lg" />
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
