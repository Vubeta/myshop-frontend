import axiosClient from "./axiosClient";
import type { Product, ProductBase } from "../types/Product";

const productApi = {
    getAll: () => axiosClient.get<Product[]>("/products"),

    getById: (id: number) =>
        axiosClient.get<Product>(`/products/${id}`),

    create: (data: ProductBase) =>
        axiosClient.post<Product>("/admin/products", data),

    update: (id: number, data: ProductBase) =>
        axiosClient.put<Product>(`/admin/products/${id}`, data),

    delete: (id: number) =>
        axiosClient.delete<void>(`/admin/products/${id}`)
};

export default productApi;
