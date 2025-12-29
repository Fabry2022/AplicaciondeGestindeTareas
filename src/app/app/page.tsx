"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function AppPage() {
    const router = useRouter();
    const { user, loading } = useAuth();

    useEffect(() => {
        if (!loading && !user) router.replace("/login");
    }, [loading, user, router]);

    if (loading) return <p className="p-6">Cargando...</p>;
    if (!user) return null;

    return (
        <main className="p-6 space-y-4">
            <h1 className="text-2xl font-semibold">Dashboard</h1>
            <p className="text-sm text-gray-500">Sesión: {user.email}</p>

            <button
                className="rounded-md border px-4 py-2"
                onClick={async () => {
                    await signOut(auth);
                    router.push("/login");
                }}
            >
                Cerrar sesión
            </button>
        </main>
    );
}

