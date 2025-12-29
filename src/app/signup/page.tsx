"use client";

import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function SignupPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    async function onSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);
        setLoading(true);
        try {
            await createUserWithEmailAndPassword(auth, email, password);
            router.push("/app");
        } catch (err: any) {
            setError(err?.message ?? "No se pudo crear la cuenta");
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="min-h-screen flex items-center justify-center p-6">
            <form onSubmit={onSubmit} className="w-full max-w-md space-y-4 rounded-xl border p-6">
                <h1 className="text-2xl font-semibold">Crear cuenta</h1>

                <input className="w-full rounded-md border p-3" type="email" placeholder="Correo"
                    value={email} onChange={(e) => setEmail(e.target.value)} required />

                <input className="w-full rounded-md border p-3" type="password" placeholder="Contraseña (mín. 6)"
                    value={password} onChange={(e) => setPassword(e.target.value)} required />

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button disabled={loading} className="w-full rounded-md border p-3 font-medium" type="submit">
                    {loading ? "Creando..." : "Crear"}
                </button>

                <p className="text-sm">
                    ¿Ya tienes cuenta? <Link className="underline" href="/login">Inicia sesión</Link>
                </p>
            </form>
        </main>
    );
}
