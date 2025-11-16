import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";

// Components quản lý sản phẩm
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";
import EditProduct from "./components/EditProduct";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Trang khách xem */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />

                {/* Trang admin */}
                <Route path="/admin" element={<AdminDashboard />} />

                {/* CRUD Sản phẩm */}
                <Route path="/admin/products" element={<ProductList />} />
                <Route path="/admin/products/add" element={<AddProduct />} />
                <Route path="/admin/products/edit/:id" element={<EditProduct />} />

            </Routes>
        </BrowserRouter>
    );
}
