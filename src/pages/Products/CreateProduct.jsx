import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { HiUpload } from "react-icons/hi";
import CustomModal from "../../components/CustomModal";
import useProducts from "../../hooks/useProducts";
import useCategory from "../../hooks/useCategory";

const CreateProduct = ({ open, setOpen, selectedProduct, onSuccess }) => {
  const { createProduct, updateProduct, loading } = useProducts();
  const { categories, getCategories } = useCategory();

  const [formData, setFormData] = useState({
    title: "",
    sku: "",
    categoryId: "",
    price: "",
    discountPrice: "",
    stock: "10",
    description: "",
    isFeatured: false,
    isActive: true,
  });

  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);

  useEffect(() => {
    getCategories();
  }, [getCategories]);

  useEffect(() => {
    if (selectedProduct) {
      setFormData({
        title: selectedProduct.title || "",
        sku: selectedProduct.sku || "",
        categoryId: selectedProduct.categoryId ? String(selectedProduct.categoryId) : "",
        price: selectedProduct.price !== undefined ? String(selectedProduct.price) : "",
        discountPrice:
          selectedProduct.discountPrice !== null && selectedProduct.discountPrice !== undefined
            ? String(selectedProduct.discountPrice)
            : "",
        stock: selectedProduct.stock !== undefined ? String(selectedProduct.stock) : "0",
        description: selectedProduct.description || "",
        isFeatured: Boolean(selectedProduct.isFeatured),
        isActive: selectedProduct.isActive !== undefined ? Boolean(selectedProduct.isActive) : true,
      });
      if (selectedProduct.thumbnail) {
        setPreviews([selectedProduct.thumbnail]);
      } else {
        setPreviews([]);
      }
      setImages([]);
    } else {
      setFormData({
        title: "",
        sku: "",
        categoryId: "",
        price: "",
        discountPrice: "",
        stock: "10",
        description: "",
        isFeatured: false,
        isActive: true,
      });
      setImages([]);
      setPreviews([]);
    }
  }, [selectedProduct, open]);

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages(files);
    const newPreviews = files.map((file) => URL.createObjectURL(file));
    setPreviews(newPreviews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast.error("Product title is required.");
      return;
    }
    if (!formData.price) {
      toast.error("Price is required.");
      return;
    }

    const data = new FormData();
    data.append("title", formData.title);
    data.append("sku", formData.sku);
    data.append("categoryId", formData.categoryId);
    data.append("price", formData.price);
    data.append("discountPrice", formData.discountPrice);
    data.append("stock", formData.stock);
    data.append("description", formData.description);
    data.append("isFeatured", formData.isFeatured);
    data.append("isActive", formData.isActive);

    if (selectedProduct) {
      if (images.length > 0) {
        data.append("thumbnail", images[0]);
      }
      res = await updateProduct(selectedProduct.id, data);
    } else {
      images.forEach((file) => {
        data.append("images", file);
      });
      res = await createProduct(data);
    }

    if (res?.success) {
      toast.success(
        selectedProduct ? "Product updated successfully!" : "Product created successfully!"
      );
      handleClose();
      if (onSuccess) onSuccess();
    } else {
      toast.error(res?.message || "Operation failed.");
    }
  };

  return (
    <CustomModal
      open={open}
      setOpen={handleClose}
      header={selectedProduct ? "Edit Product" : "Create Product"}
      width="w-[95vw] sm:w-[65vw] lg:w-[50vw]"
      closedBy="escape"
    >
      <form onSubmit={handleSubmit} className="space-y-4 max-h-[75vh] overflow-y-auto px-1 pr-2">
        {/* Title & SKU */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="sm:col-span-2">
            <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Product Title *
            </label>
            <input
              required
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. Rechargeable Zoomable Flashlight"
              value={formData.title}
              onChange={handleChange}
              name="title"
            />
          </div>
          <div>
            <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              SKU / Code
            </label>
            <input
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="e.g. SUN-101"
              value={formData.sku}
              onChange={handleChange}
              name="sku"
            />
          </div>
        </div>

        {/* Category, Price, Discount, Stock */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Category
            </label>
            <select
              name="categoryId"
              value={formData.categoryId}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Price (৳) *
            </label>
            <input
              type="number"
              step="0.01"
              required
              name="price"
              placeholder="0.00"
              value={formData.price}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Sale Price (৳)
            </label>
            <input
              type="number"
              step="0.01"
              name="discountPrice"
              placeholder="Discount"
              value={formData.discountPrice}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Stock
            </label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
            Description
          </label>
          <textarea
            rows={3}
            name="description"
            className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Product details, battery specifications, dimensions..."
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        {/* Image Upload Area */}
        <div>
          <label className="block mb-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
            Product Photos
          </label>
          <div className="border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-xl p-4 text-center hover:border-blue-500 transition relative bg-gray-50/50 dark:bg-slate-800/50">
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            <HiUpload className="mx-auto text-2xl text-gray-400 mb-1" />
            <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
              Click or drag photos to upload
            </p>
          </div>

          {previews.length > 0 && (
            <div className="flex gap-2.5 mt-3 overflow-x-auto pb-1">
              {previews.map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt="preview"
                  className="w-16 h-16 rounded-lg object-cover border border-gray-200 dark:border-slate-700 shadow-sm"
                />
              ))}
            </div>
          )}
        </div>

        {/* Active & Featured Flags */}
        <div className="flex items-center gap-6 pt-1">
          <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive}
              onChange={handleChange}
              className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4"
            />
            Active (Visible in Store)
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
              className="rounded text-blue-600 focus:ring-blue-500 h-4 w-4"
            />
            Featured Item
          </label>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3 pt-3 border-t border-gray-100 dark:border-slate-700">
          <button
            type="button"
            onClick={handleClose}
            className="rounded-xl border border-gray-300 dark:border-slate-600 px-5 py-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-slate-700 transition"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={loading}
            className="rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-50 px-6 py-2 text-sm text-white font-semibold shadow-sm transition"
          >
            {loading ? "Saving..." : selectedProduct ? "Update Product" : "Create Product"}
          </button>
        </div>
      </form>
    </CustomModal>
  );
};

export default CreateProduct;
