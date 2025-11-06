import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Login() {
    const [username, setUser] = useState("");
    const [password, setPass] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await axios.post("http://localhost:5000/login", {
                username,
                password,
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem("username", username);

            alert("Login success!");

            navigate("/"); 
        } catch (err) {
            alert(err.response?.data?.error || "Login failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4 dark:text-white">
            <form
                onSubmit={handleSubmit}
                className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 w-full max-w-md "
            >
                <h2 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-white">
                    Login
                </h2>

                <div className="flex flex-col space-y-4">
                    <input
                        type="text"
                        placeholder="Username"
                        onChange={(e) => setUser(e.target.value)}
                        required
                        className="w-full p-3 rounded-xl border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white"
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        onChange={(e) => setPass(e.target.value)}
                        required
                        className="w-full p-3 rounded-xl border dark:border-gray-700 bg-gray-50 dark:bg-gray-900 dark:text-white"
                    />

                    <button
                        type="submit"
                        className="mt-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl"
                    >
                        Login
                    </button>
                </div>

                <p className="text-center text-gray-600 dark:text-gray-400 mt-4 text-sm">
                    ยังไม่มีบัญชี?{" "}
                    <Link to="/register" className="text-blue-600 hover:underline">
                        สมัครสมาชิก
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default Login;
