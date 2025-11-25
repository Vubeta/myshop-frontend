import {Navigate, Outlet} from "react-router-dom";

export default function PrivateRoute() {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    // Chưa đăng nhập → về login
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Có token nhưng không phải ADMIN → chặn
    if (role !== "ADMIN") {
        return <Navigate to="/" replace />;
    }

    return <Outlet />; 
}
