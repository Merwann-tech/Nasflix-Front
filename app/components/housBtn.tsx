"use client";
import { useState } from "react";
import { createPortal } from "react-dom";
import { Plus, X } from "lucide-react";

export default function HouseButton() {
    const [isOpen, setIsOpen] = useState(false);
    const [houseName, setHouseName] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!houseName.trim()) return;

        setIsLoading(true);
        try {
            const backendUrl =
                process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000";
            const token = localStorage.getItem("token");
            if (!token) throw new Error("No token found");
            const response = await fetch(backendUrl + "/houses", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`,
                },
                body: JSON.stringify({ name: houseName }),
            });

            if (response.ok) {
                setHouseName("");
                setIsOpen(false);
            }
        } catch (error) {
            console.error("Error creating house:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const modal = isOpen ? (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-9999 p-4">
            <div className="bg-[#181818] rounded-md p-8 w-full max-w-md relative">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-white">Nouvelle Maison</h2>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-gray-400 hover:text-white transition"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        value={houseName}
                        onChange={(e) => setHouseName(e.target.value)}
                        placeholder="Nom de la maison"
                        className="w-full bg-[#333] text-white px-4 py-3 rounded-md mb-6 focus:outline-none focus:ring-2 focus:ring-red-600"
                        autoFocus
                    />
                    <div className="flex gap-3 justify-end">
                        <button
                            type="button"
                            onClick={() => setIsOpen(false)}
                            className="px-6 py-2 text-white bg-gray-600 rounded-md hover:bg-gray-700 transition"
                        >
                            Annuler
                        </button>
                        <button
                            type="submit"
                            disabled={isLoading || !houseName.trim()}
                            className="px-6 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? "Création..." : "Créer"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    ) : null;

    return (
        <>
            <div className="mt-auto">
                <button
                    onClick={() => setIsOpen(true)}
                    className="flex items-center gap-3 text-gray-400 hover:text-white w-full p-2 rounded hover:bg-gray-800 transition"
                >
                    <div className="w-6 h-6 border-2 border-gray-500 border-dashed rounded flex items-center justify-center">
                        <Plus className="w-3 h-3" />
                    </div>
                    <span className="font-medium text-sm">House +</span>
                </button>
            </div>

            {typeof document !== "undefined" && createPortal(modal, document.body)}
        </>
    );
}
