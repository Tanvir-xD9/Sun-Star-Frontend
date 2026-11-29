import { useState, useCallback } from "react";
import api from "../config/api";

export const useProducts = () => {
  const [loading, setLoading] = useState(false);
  const [products, setProducts] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async (params = {}) => {
    setLoading(true);
    setError(null);
    try {
      const res = await api.get("/api/products", { params });
      if (res.data.success) {
        setProducts(res.data.data.products);
        setTotal(res.data.data.total);
        setTotalPages(res.data.data.totalPages);
      }
      return res.data;
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to load products");
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const createProduct = async (formData) => {
    setLoading(true);
    try {
      const res = await api.post("/api/products", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return { success: true, data: res.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Failed to create product",
      };
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = async (id, formData) => {
    setLoading(true);
    try {
      const res = await api.put(`/api/products/${id}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      return { success: true, data: res.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Failed to update product",
      };
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    setLoading(true);
    try {
      const res = await api.delete(`/api/products/${id}`);
      return { success: true, data: res.data };
    } catch (err) {
      return {
        success: false,
        message: err.response?.data?.message || "Failed to delete product",
      };
    } finally {
      setLoading(false);
    }
  };

  return {
    products,
    total,
    totalPages,
    loading,
    error,
    fetchProducts,
    createProduct,
    updateProduct,
    deleteProduct,
  };
};

export default useProducts;
