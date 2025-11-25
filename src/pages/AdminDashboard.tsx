import { useEffect, useState } from "react";
import axiosClient from "../api/axiosClient";
import { Link } from "react-router-dom";

interface Product {
    id: number;
    name: string;
    price: number;
    imageUrl: string;
}

export default function AdminDashboard() {
    const [products, setProducts] = useState<Product[]>([]);

    const load = () => {
        axiosClient.get("/products").then(res => setProducts(res.data));
    };

    useEffect(() => {
        load();
    }, []);

    const handleDelete = (id: number) => {
        if (confirm("Xóa sản phẩm?")) {
            axiosClient.delete(`/admin/products/${id}`).then(() => load());
        }
    };

    return (
        <div className="p-6">
            <div className="flex justify-between mb-4">
                <h1 className="text-xl font-bold">Quản lý sản phẩm</h1>
                <Link to="/admin/products/add" className="bg-green-500 text-white px-4 py-2 rounded">
                    + Thêm sản phẩm
                </Link>
            </div>

            <table className="w-full border">
                <thead>
                <tr className="bg-gray-100">
                    <th className="p-2">ID</th>
                    <th className="p-2">Tên</th>
                    <th className="p-2">Giá</th>
                    <th className="p-2">Thao tác</th>
                </tr>
                </thead>
                <tbody>
                {products.map(p => (
                    <tr key={p.id} className="border-b">
                        <td className="p-2">{p.id}</td>
                        <td className="p-2">{p.name}</td>
                        <td className="p-2">{p.price.toLocaleString()} đ</td>
                        <td className="p-2">
                            <Link to={`/admin/edit/${p.id}`} className="text-blue-500 mr-2">Sửa</Link>
                            <button className="text-red-500" onClick={() => handleDelete(p.id)}>
                                Xóa
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    );
}
