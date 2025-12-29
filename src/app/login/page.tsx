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
        } catch (err: any) {
            setError("Credenciales incorrectas o usuario no existe");
        }
    };

    return (
        <main className="p-6 flex justify-center">
            <form
                onSubmit={handleLogin}
                className="border p-6 w-[400px] rounded-lg space-y-4"
            >
                <h1 className="text-xl font-semibold">Iniciar sesión</h1>

                {error && <p className="text-red-500 text-sm">{error}</p>}

                <input
                    type="email"
                    placeholder="Correo"
                    className="w-full p-2 rounded bg-black border"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    className="w-full p-2 rounded bg-black border"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button className="w-full border rounded p-2">Entrar</button>

                <p className="text-sm">
                    ¿No tienes cuenta?
                    <Link href="/signup" className="ml-1 underline">
                        Crear cuenta
                    </Link>
                </p>
            </form>
        </main>
    );
}
