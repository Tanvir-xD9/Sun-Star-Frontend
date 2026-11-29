import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { HiUpload, HiX } from "react-icons/hi";
import CustomModal from "../../components/CustomModal";
import useProducts from "../../hooks/useProducts";
import useCategory from "../../hooks/useCategory";
import { getImageUrl } from "../../utils/getImageUrl";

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

  // Array of File objects selected by the user
  const [selectedFiles, setSelectedFiles] = useState([]);
  // Array of preview URLs or existing image URLs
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

      // Populate existing images from product.images or product.thumbnail
      const existing = [];
      if (selectedProduct.images && selectedProduct.images.length > 0) {
        selectedProduct.images.forEach((img) => existing.push(getImageUrl(img.url)));
      } else if (selectedProduct.thumbnail) {
        existing.push(getImageUrl(selectedProduct.thumbnail));
      }
      setPreviews(existing);
      setSelectedFiles([]);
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
      setSelectedFiles([]);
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
    if (!files.length) return;

    const remainingSlots = 5 - (selectedProduct ? 0 : selectedFiles.length);
    if (files.length > remainingSlots && !selectedProduct) {
      toast.warning(`You can upload at most 5 photos. Adding the first ${remainingSlots}.`);
    }

    const filesToAdd = files.slice(0, remainingSlots > 0 ? remainingSlots : 5);
    const newFilePreviews = filesToAdd.map((file) => ({
      url: URL.createObjectURL(file),
      file,
    }));

    if (selectedProduct) {
      // In edit mode, replace or append new files
      setSelectedFiles(filesToAdd);
      setPreviews(newFilePreviews.map((p) => p.url));
    } else {
      setSelectedFiles((prev) => [...prev, ...filesToAdd].slice(0, 5));
      setPreviews((prev) => [...prev, ...newFilePreviews.map((p) => p.url)].slice(0, 5));
    }
  };

  const handleRemovePhoto = (index) => {
    setPreviews((prev) => prev.filter((_, i) => i !== index));
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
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

    let res;
    if (selectedProduct) {
      if (selectedFiles.length > 0) {
        data.append("thumbnail", selectedFiles[0]);
        selectedFiles.forEach((file) => {
          data.append("images", file);
        });
      }
      res = await updateProduct(selectedProduct.id, data);
    } else {
      selectedFiles.forEach((file) => {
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
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#f3c26b]"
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
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#f3c26b]"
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
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#f3c26b]"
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
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#f3c26b]"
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
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#f3c26b]"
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
              className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#f3c26b]"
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
            className="w-full rounded-xl border border-gray-300 dark:border-slate-700 bg-white dark:bg-slate-800 px-3.5 py-2.5 text-sm outline-none focus:ring-2 focus:ring-[#f3c26b]"
            placeholder="Product details, battery specifications, lumens, dimensions..."
            value={formData.description}
            onChange={handleChange}
          />
        </div>

        {/* Image Upload Area (1 to 5 Photos) */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-semibold text-gray-700 dark:text-gray-300 uppercase tracking-wider">
              Product Photos (Up to 5)
            </label>
            <span className="text-xs text-gray-500 font-medium">
              {previews.length} / 5 uploaded
            </span>
          </div>

          {previews.length < 5 && (
            <div className="border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-xl p-4 text-center hover:border-[#f3c26b] transition relative bg-gray-50/50 dark:bg-slate-800/50">
              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <HiUpload className="mx-auto text-2xl text-gray-400 mb-1" />
              <p className="text-xs font-medium text-gray-700 dark:text-gray-300">
                Click or drag up to 5 photos to upload
              </p>
              <p className="text-[11px] text-gray-400 mt-0.5">
                First photo will be used as the primary catalog thumbnail
              </p>
            </div>
          )}

          {previews.length > 0 && (
            <div className="grid grid-cols-5 gap-3 mt-3">
              {previews.map((src, index) => (
                <div key={index} className="relative group aspect-square rounded-xl overflow-hidden border border-gray-200 dark:border-slate-700 bg-black/5 shadow-sm">
                  <img
                    src={src}
                    alt={`Product preview ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                  {index === 0 && (
                    <span className="absolute bottom-1 left-1 bg-[#f3c26b] text-slate-950 text-[9px] font-black px-1.5 py-0.5 rounded shadow">
                      COVER
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemovePhoto(index)}
                    className="absolute top-1 right-1 p-1 rounded-full bg-red-600/90 text-white opacity-0 group-hover:opacity-100 transition shadow hover:bg-red-700"
                    title="Remove photo"
                  >
                    <HiX className="text-xs" />
                  </button>
                </div>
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
              className="rounded text-amber-500 focus:ring-amber-400 h-4 w-4"
            />
            Active (Visible in Store)
          </label>

          <label className="flex items-center gap-2 cursor-pointer text-xs font-medium text-gray-700 dark:text-gray-300">
            <input
              type="checkbox"
              name="isFeatured"
              checked={formData.isFeatured}
              onChange={handleChange}
              className="rounded text-amber-500 focus:ring-amber-400 h-4 w-4"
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
            className="rounded-xl bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] disabled:opacity-50 px-6 py-2 text-sm text-slate-950 font-bold shadow-md transition"
          >
            {loading ? "Saving..." : selectedProduct ? "Update Product" : "Create Product"}
          </button>
        </div>
      </form>
    </CustomModal>
  );
};

export default CreateProduct;
