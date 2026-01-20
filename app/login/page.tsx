"use client";
import { useState } from "react";
const url = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";

export default function Home() {
    return (
        <div className="bg-red-50 text-gray-900 flex flex-col min-h-screen">
            <main className="flex-1 flex flex-col items-center justify-center">
                <section className="container mx-auto px-4 py-20 flex flex-col items-center">
                    <h1 className="text-4xl font-extrabold mb-6 text-red-700 text-center">
                        Connexion à Nasflix
                    </h1>
                    <p className="mb-8 text-lg text-gray-700 max-w-xl text-center">
                        Connectez-vous pour accéder à votre espace Nasflix, gérer vos favoris ou consulter vos recommandations.
                    </p>
                    <Login />
                </section>
            </main>
        </div>
    );
}

function Login() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [message, setMessage] = useState("");

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setMessage(""); // Reset error message on new submit attempt
        try {
            const res = await fetch(`${url}/login`, {
                method: "post",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            const response = await res.json();
            if (res.status === 200) {
                sessionStorage.setItem("token", response["token"]);
                window.location.href = "/home";
            } else {
                setMessage("Email ou mot de passe incorrect");
            }
        } catch (error) {
            console.error(error);
            setMessage("Une erreur est survenue lors de la connexion");
        }
    };

    const isFormValid = Object.values(formData).every((val) => val.trim() !== "");
    return (
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md flex flex-col items-center">
            <h2 className="text-2xl font-bold mb-5 text-red-700 text-center">Se connecter à Nasflix</h2>
            
            {message && (
                <div className="w-full mb-4 px-4 py-3 bg-red-100 border border-red-400 text-red-700 rounded relative text-center" role="alert">
                    <span className="block sm:inline">{message}</span>
                </div>
            )}

            <form className="space-y-5 w-full" onSubmit={handleSubmit}>
                <div>
                    <label className="block font-medium mb-1 text-gray-700">Email</label>
                    <input
                        type="email"
                        name="email"
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring focus:ring-red-200 outline-none"
                        required
                    />
                </div>
                <div>
                    <label className="block font-medium mb-1 text-gray-700">Mot de passe</label>
                    <input
                        type="password"
                        name="password"
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded-lg p-3 focus:ring focus:ring-red-200 outline-none"
                        required
                    />
                </div>
                <button
                    type="submit"
                    disabled={!isFormValid}
                    className="px-6 py-3 bg-red-600 text-white rounded-full w-full font-semibold shadow hover:bg-red-700 transition disabled:opacity-50"
                >
                    Se connecter
                </button>
            </form>
            <div className="mt-6 w-full flex flex-col items-center">
                <a href="/register" className="text-gray-500 mb-2">Pas encore de compte ?</a>
            </div>
        </div>
    );
}
