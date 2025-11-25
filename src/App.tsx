import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";

// Components quản lý sản phẩm
import ProductList from "./components/ProductList";
import AddProduct from "./components/AddProduct";
import EditProduct from "./components/EditProduct";

// Route bảo vệ
import PrivateRoute from "./components/PrivateRoute";

export default function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Trang khách xem */}
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />

                {/* Trang admin */}
                <Route element={<PrivateRoute />}>
                    <Route path="/admin" element={<AdminDashboard />} />
                </Route>

                {/* CRUD Sản phẩm */}
                <Route element={<PrivateRoute />}>
                    <Route path="/admin/products" element={<ProductList />} />
                    <Route path="/admin/products/add" element={<AddProduct />} />
                    <Route path="/admin/products/edit/:id" element={<EditProduct />} />
                </Route>

            </Routes>
        </BrowserRouter>
    );
}
