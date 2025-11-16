import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import productApi from "../api/productApi.ts";
import type { ProductBase } from "../types/Product";

export default function EditProduct() {
    const { id } = useParams();
    const nav = useNavigate();

    const [product, setProduct] = useState<ProductBase | null>(null);

    useEffect(() => {
        if (id) {
            productApi.getById(Number(id))
                .then(res => {
                    // bỏ id, chỉ lấy ProductBase để update dùng đúng type
                    const { id, ...rest } = res.data;
                    setProduct(rest);
                })
                .catch(err => console.error("Lỗi load sản phẩm:", err));
        }
    }, [id]);

    if (!product) return <p>Đang tải...</p>;

    const handleChange = (e: React.ChangeEvent<any>) => {
        const { name, value, type, checked } = e.target;

        setProduct(prev => ({
            ...prev!,
            [name]:
                type === "checkbox"
                    ? checked
                    : name === "price"
                        ? Number(value)
                        : value
        }));
    };

    const handleSave = async (e: React.FormEvent) => {
        e.preventDefault();

        await productApi.update(Number(id), product);
        nav("/");
    };

    return (
        <div className="container">
            <h1>Chỉnh sửa sản phẩm #{id}</h1>

            <form onSubmit={handleSave}>
                <input name="name" value={product.name} onChange={handleChange} />
                <br /><br />

                <textarea
                    name="description"
                    value={product.description || ""}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    name="price"
                    type="number"
                    value={product.price}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    name="imageUrl"
                    value={product.imageUrl}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    name="category"
                    value={product.category || ""}
                    onChange={handleChange}
                />
                <br /><br />

                <input
                    type="checkbox"
                    name="available"
                    checked={product.available ?? true}
                    onChange={handleChange}
                />
                Còn hàng?
                <br /><br />

                <button className="btn btn-primary">Lưu thay đổi</button>
            </form>
        </div>
    );
}
