"use client";

import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginPage() {
    const router = useRouter();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");

        try {
            await signInWithEmailAndPassword(auth, email, password);
            router.replace("/app");
        } catch {
            setError("Credenciales incorrectas o usuario no existe");
        }
    };

    return (
        <main className="min-h-screen bg-gradient-to-br from-[#1b2149] to-[#4a5dff] flex items-center justify-center px-6">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-2 overflow-hidden w-[1100px]">

                {/* Left Side (Illustration) */}
                <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-indigo-600 to-purple-600 p-10">
                    <img
                        src="https://cdn3d.iconscout.com/3d/premium/thumb/login-security-3d-illustration-download-in-png-blend-fbx-gltf-file-formats--password-access-protection-user-interface-pack-design-development-illustrations-4721327.png"
                        alt="Login Illustration"
                        className="w-[85%]"
                    />
                </div>

                {/* Right Side (Form) */}
                <div className="bg-white p-10 flex flex-col justify-center">
                    <h2 className="text-3xl font-bold mb-2 text-gray-800">
                        Welcome Back
                    </h2>
                    <p className="text-gray-500 mb-6">
                        Login to your account
                    </p>

                    {error && (
                        <p className="text-red-500 text-sm mb-3">{error}</p>
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">

                        <div>
                            <label className="text-sm text-gray-600">Email Address</label>
                            <input
                                type="email"
                                placeholder="example@email.com"
                                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>

                        <div>
                            <label className="text-sm text-gray-600">Password</label>
                            <input
                                type="password"
                                placeholder="Enter your password"
                                className="w-full mt-1 p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>

                        <div className="flex justify-between items-center text-sm">
                            <label className="flex items-center gap-2">
                                <input type="checkbox" /> Remember me
                            </label>
                            <button type="button" className="text-indigo-500 hover:underline">
                                Forgot your password?
                            </button>
                        </div>

                        <button
                            className="w-full bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 rounded-lg shadow"
                        >
                            Login
                        </button>

                        <div className="flex items-center gap-3">
                            <span className="w-full h-px bg-gray-300" />
                            <span className="text-gray-500 text-sm">Or</span>
                            <span className="w-full h-px bg-gray-300" />
                        </div>

                        <button
                            type="button"
                            className="w-full border py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-100"
                        >
                            <img
                                src="https://www.svgrepo.com/show/475656/google-color.svg"
                                className="w-5"
                            />
                            Login with Google
                        </button>

                        <p className="text-sm text-center text-gray-600 mt-3">
                            Don't have an account?
                            <Link href="/signup" className="ml-1 text-indigo-500 hover:underline">
                                Sign up here
                            </Link>
                        </p>

                    </form>
                </div>
            </div>
        </main>
    );
}
