import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import productApi from "../api/productApi";  // Sử dụng productApi thay vì fetch
import type { ProductBase } from "../types/Product";

export default function AddProduct() {
    const nav = useNavigate();

    const [product, setProduct] = useState<ProductBase>({
        name: "",
        description: "",
        price: 0,
        imageUrl: "",
        category: "",
        available: true
    });

    const [loading, setLoading] = useState(false);  // Thêm state loading
    const [error, setError] = useState<string>("");  // Thêm state để hiển thị lỗi

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value, type } = e.target;

        // Khai báo biến checked, chỉ lấy nếu là input checkbox
        const checked = (e.target as HTMLInputElement).checked;

        setProduct(prev => ({
            ...prev,
            [name]: type === "checkbox"
                ? checked
                : name === "price"
                    ? Number(value)
                    : value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Kiểm tra giá trị của trường "price" không phải là số âm
        if (product.price <= 0) {
            setError("Giá sản phẩm phải lớn hơn 0.");
            return;
        }

        setLoading(true);
        setError("");  // Reset lỗi

        try {
            await productApi.create(product);  // Sử dụng productApi để tạo sản phẩm
            nav("/");  // Chuyển hướng về trang chính sau khi thêm sản phẩm
        } catch (err) {
            console.error("Lỗi khi thêm sản phẩm:", err);
            setError("Không thể thêm sản phẩm. Vui lòng thử lại.");
        } finally {
            setLoading(false);  // Dừng trạng thái loading khi kết thúc
        }
    };

    return (
        <div className="container">
            <h1>Thêm sản phẩm</h1>

            {/* Hiển thị lỗi nếu có */}
            {error && <div className="alert alert-danger">{error}</div>}

            <form onSubmit={handleSubmit}>
                <input
                    name="name"
                    placeholder="Tên sản phẩm"
                    value={product.name}
                    onChange={handleChange}
                    required
                />
                <br /><br />
                <textarea
                    name="description"
                    placeholder="Mô tả sản phẩm"
                    value={product.description || ""}
                    onChange={handleChange}
                />
                <br /><br />
                <input
                    name="price"
                    type="number"
                    placeholder="Giá sản phẩm"
                    value={product.price}
                    onChange={handleChange}
                    required
                />
                <br /><br />
                <input
                    name="imageUrl"
                    placeholder="Link hình ảnh"
                    value={product.imageUrl}
                    onChange={handleChange}
                    required
                />
                <br /><br />
                <input
                    name="category"
                    placeholder="Danh mục sản phẩm"
                    value={product.category || ""}
                    onChange={handleChange}
                />
                <br /><br />

                <button
                    type="submit"
                    className="btn btn-success"
                    disabled={loading}  // Disable button khi đang load
                >
                    {loading ? "Đang lưu..." : "Lưu sản phẩm"}
                </button>
            </form>
        </div>
    );
}
