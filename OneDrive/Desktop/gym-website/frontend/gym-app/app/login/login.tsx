"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      setError("Bitte gib eine gueltige E-Mail-Adresse ein.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: normalizedEmail,
          password,
        }),
      });

      let data: { detail?: string; access_token?: string } = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        setError(data?.detail || "Login fehlgeschlagen.");
        return;
      }

      if (data.access_token) {
        localStorage.setItem("access_token", data.access_token);
        router.push("/profile");
        return;
      }

      setError("Kein Token vom Server erhalten.");
    } catch {
      setError("Backend nicht erreichbar. Bitte starte den Server auf Port 8000.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <div className="w-full max-w-md bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-2">Login</h1>
        <p className="text-gray-300 text-center mb-6">
          Melde dich an, um dein Fitnesskonto zu verwalten.
        </p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Email-Adresse</label>
            <input
              type="email"
              placeholder="deine@email.de"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Passwort</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
            />
          </div>

          {error && (
            <p className="text-sm text-red-400" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 transition rounded-xl py-3 font-semibold"
          >
            {loading ? "Einloggen..." : "Einloggen"}
          </button>
        </form>
        <button
          onClick={() => router.push("/registering")}
          className="w-full bg-gray-600 hover:bg-gray-700 transition rounded-xl py-3 font-semibold mt-4"
        >
          Noch kein Konto? Jetzt registrieren
        </button>
      </div>
    </main>
  );
}