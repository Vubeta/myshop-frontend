import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import productApi from "../api/productApi.ts";
import type { Product } from "../types/Product";

export default function ProductList() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    const loadData = () => {
        setLoading(true);
        setError(""); // Reset lỗi khi bắt đầu tải lại dữ liệu
        productApi.getAll()
            .then(res => setProducts(res.data))
            .catch(err => {
                console.error("Lỗi load sản phẩm:", err);
                setError("Không thể tải dữ liệu sản phẩm.");
            })
            .finally(() => setLoading(false)); // Đảm bảo loading sẽ dừng dù thành công hay lỗi
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleDelete = async (id: number) => {
        if (window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
            try {
                await productApi.delete(id);
                loadData(); // Reload list sau khi xóa
            } catch (err) {
                console.error("Lỗi khi xóa sản phẩm:", err);
                alert("Xóa sản phẩm thất bại.");
            }
        }
    };

    return (
        <div className="container">
            <h1>Danh sách sản phẩm</h1>

            <Link to="/add" className="btn btn-primary">+ Thêm sản phẩm</Link>

            {/* Hiển thị loading khi đang tải */}
            {loading && <div className="spinner">Đang tải...</div>}

            {/* Hiển thị thông báo lỗi nếu có */}
            {error && <div className="alert alert-danger">{error}</div>}

            {/* Hiển thị bảng chỉ khi có sản phẩm */}
            {products.length > 0 ? (
                <table border={1} cellPadding="10" style={{ marginTop: "20px" }}>
                    <thead>
                    <tr>
                        <th>ID</th><th>Tên</th><th>Giá</th><th>Hình</th><th></th>
                    </tr>
                    </thead>

                    <tbody>
                    {products.map(p => (
                        <tr key={p.id}>
                            <td>{p.id}</td>
                            <td>{p.name}</td>
                            <td>{p.price.toLocaleString()}</td>
                            <td>
                                <img src={p.imageUrl} width="80" alt={p.name} />
                            </td>
                            <td>
                                <Link to={`/edit/${p.id}`} className="btn btn-warning">
                                    Sửa
                                </Link>

                                <button
                                    className="btn btn-danger"
                                    style={{ marginLeft: "10px" }}
                                    onClick={() => handleDelete(p.id)}
                                >
                                    Xóa
                                </button>
                            </td>
                        </tr>
                    ))}
                    </tbody>

                </table>
            ) : (
                !loading && <div>Không có sản phẩm nào để hiển thị.</div> // Hiển thị khi không có sản phẩm
            )}
        </div>
    );
}
