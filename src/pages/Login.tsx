import { useState } from "react";
import axiosClient from "../api/axiosClient";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const [username, setUser] = useState<string>("");
    const [password, setPass] = useState<string>("");
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const res = await axiosClient.post("/auth/login", { username, password });
            localStorage.setItem("token", res.data.token);
            localStorage.setItem("role", res.data.role);
            navigate("/admin");
        } catch (err) {
            alert("Sai thông tin!");
        }
    };

    return (
        <div className="h-screen flex items-center justify-center">
            <div className="p-6 border rounded shadow w-80">
                <h2 className="text-xl font-bold mb-4">Admin Login</h2>

                <input
                    className="border w-full p-2 mb-2"
                    placeholder="Username"
                    onChange={(e) => setUser(e.target.value)}
                />
                <input
                    className="border w-full p-2 mb-2"
                    type="password"
                    placeholder="Password"
                    onChange={(e) => setPass(e.target.value)}
                />

                <button
                    className="bg-blue-500 text-white py-2 px-4 rounded w-full"
                    onClick={handleLogin}
                >
                    Login
                </button>
            </div>
        </div>
    );
}
