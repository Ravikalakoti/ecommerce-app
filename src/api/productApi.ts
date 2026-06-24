import axios from "axios";
import type { Product } from "../types";

const BASE_URL = "https://fakestoreapi.com";

// Saare products laane ke liye
export const getAllProducts = async (): Promise<Product[]> => {
  const response = await axios.get<Product[]>(`${BASE_URL}/products`);
  return response.data;
};

// Single product detail ke liye
export const getProductById = async (id: string): Promise<Product> => {
  const response = await axios.get<Product>(`${BASE_URL}/products/${id}`);
  return response.data;
};

// Categories laane ke liye (filter ke liye chahiye)
export const getCategories = async (): Promise<string[]> => {
  const response = await axios.get<string[]>(`${BASE_URL}/products/categories`);
  return response.data;
};

// Category-wise products
export const getProductsByCategory = async (category: string): Promise<Product[]> => {
  const response = await axios.get<Product[]>(`${BASE_URL}/products/category/${category}`);
  return response.data;
};