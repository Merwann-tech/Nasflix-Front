"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
    return (
        <div className="bg-red-50 text-gray-900 flex flex-col min-h-screen">
            <main className="flex-1 flex flex-col items-center justify-center">
                <section className="container mx-auto px-4 py-20 flex flex-col items-center">
                    <h1 className="text-4xl font-extrabold mb-6 text-red-700 text-center">
                        Inscription à Nasflix
                    </h1>
                    <p className="mb-8 text-lg text-gray-700 max-w-xl text-center">
                        Créez votre compte pour accéder à votre espace Nasflix et découvrir nos contenus exclusifs.
                    </p>
                    <RegisterForm />
                </section>
            </main>
        </div>
    );
}

function RegisterForm() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: "",
        password: "",
        firstname: "",
        lastname: "",
    });
    const [message, setMessage] = useState("");

    const handleChange = (e: { target: { name: string; value: string } }) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e: { preventDefault: () => void }) => {
        e.preventDefault();
        setMessage("");
        const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";

        try {
            const res = await fetch(`${backendUrl}/register`, {
                method: "post",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });
            
            if (res.status === 201) {
                localStorage.setItem("token", (await res.json()).token);
                router.push("/home");
            } else {
                const data = await res.json();
                console.log(res.status);
                if (res.status === 409) {
                    setMessage("Cet email est déjà utilisé.");
                } else if (res.status === 400) {
                    if (data.message === "Password must be at least 8 characters long") {
                        setMessage("Le mot de passe doit contenir au moins 8 caractères.");
                    } else if (data.message === "Invalid email format") {
                        setMessage("Format d'email invalide.");
                    } else if (data.message === "Missing required fields") {
                        setMessage("Veuillez remplir tous les champs obligatoires.");
                    } else {
                        setMessage(data.message || "Erreur dans les données envoyées.");
                    }
                } else if (res.status === 409) {
                    setMessage("Cet email est déjà utilisé.");
                }
                 else {
                    setMessage(data.message || "Erreur lors de l'inscription.");
                }
            }
        } catch {
            setMessage("Une erreur est survenue lors de l'inscription");
        }
    };

    const isFormValid = Object.values(formData).every((val) => val.trim() !== "");
    
    return (
        <div className="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md flex flex-col items-center">
            <h2 className="text-2xl font-bold mb-5 text-red-700 text-center">Créer un compte</h2>
            
            {message && (
                <div className="w-full mb-4 px-4 py-3 bg-red-100 border border-red-400 text-red-700 rounded relative text-center" role="alert">
                    <span className="block sm:inline">{message}</span>
                </div>
            )}

            <form className="space-y-4 w-full" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block font-medium mb-1 text-gray-700">Prénom</label>
                        <input
                            type="text"
                            name="firstname"
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg p-3 focus:ring focus:ring-red-200 outline-none"
                            required
                        />
                    </div>
                    <div>
                        <label className="block font-medium mb-1 text-gray-700">Nom</label>
                        <input
                            type="text"
                            name="lastname"
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded-lg p-3 focus:ring focus:ring-red-200 outline-none"
                            required
                        />
                    </div>
                </div>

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
                    S&apos;inscrire
                </button>
            </form>
            <div className="mt-6 w-full flex flex-col items-center">
                <a href="/login" className="text-gray-500 mb-2">Déjà un compte ? Se connecter</a>
            </div>
        </div>
    );
}
