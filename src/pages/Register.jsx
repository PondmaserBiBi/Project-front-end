import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
    const [username, setUser] = useState("");
    const [password, setPass] = useState("");

    const navigate = useNavigate();

    const handleRegister = async (e) => {
        e.preventDefault();

        try {
            await axios.post("http://localhost:5000/register", {
                username,
                password,
            });

            alert("Register success!");
            navigate("/login");
        } catch (err) {
            alert(err.response?.data?.error || "Register failed");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 p-4">
            <form
                onSubmit={handleRegister}
                className="bg-white dark:bg-gray-800 shadow-xl rounded-2xl p-8 w-full max-w-md"
            >
                <h2 className="text-3xl font-bold text-center mb-6 text-gray-800 dark:text-white">
                    Register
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
                        className="mt-2 w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl"
                    >
                        Register
                    </button>
                </div>

                <p className="text-center text-gray-600 dark:text-gray-400 mt-4 text-sm">
                    มีบัญชีอยู่แล้ว?{" "}
                    <Link to="/login" className="text-green-600 hover:underline">
                        เข้าสู่ระบบ
                    </Link>
                </p>
            </form>
        </div>
    );
}

export default Register;
