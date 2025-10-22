// src/api/products.ts
import axios from "axios";
import type { Product, GetProductsParams, ApiResult } from "../types/product";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:4000/api";

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

/// API функції з обробкою помилок
export const getProducts = async (
  params?: GetProductsParams
): Promise<ApiResult<Product[]>> => {
  try {
    const { data } = await api.get<Product[]>("/products", { params });
    return { data };
  } catch (error: unknown) {
    const message =
      axios.isAxiosError(error) && error.response?.data
        ? (error.response.data as { message?: string }).message || error.message
        : (error as Error).message;
    return { error: message };
  }
};

export const getProductById = async (
  id: string
): Promise<ApiResult<Product>> => {
  try {
    const { data } = await api.get<Product>(`/products/${id}`);
    return { data };
  } catch (error: unknown) {
    const message =
      axios.isAxiosError(error) && error.response?.data
        ? (error.response.data as { message?: string }).message || error.message
        : (error as Error).message;
    return { error: message };
  }
};
