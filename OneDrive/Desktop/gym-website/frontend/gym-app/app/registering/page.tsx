"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisteringPage() {
  const router = useRouter();
  const [Vorname, setName] = useState("");
  const [Nachname, setNachname] = useState("");
  const [Geburtsdatum, setGeburtsdatum] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [plan, setPlan] = useState("Basic");
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const planOptions = ["Basic", "Premium", "Elite"];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");
    setLoading(true);

    if (!Vorname.trim() || !Nachname.trim()) {
      setErrorMessage("Bitte gib einen gueltigen Vor- und Nachnamen ein.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:8000/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          Vorname,
          Nachname,
          Geburtsdatum,
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrorMessage(data?.detail || "Registrierung fehlgeschlagen.");
        return;
      }

      // Speichere den Benutzer für später (optional, wenn Login-Token vorhanden ist)
      const loginResponse = await fetch("http://127.0.0.1:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      if (!loginResponse.ok) {
        setErrorMessage(
          "Registrierung erfolgreich, aber automatischer Login fehlgeschlagen. Bitte manuell einloggen."
        );
        setLoading(false);
        return;
      }

      const loginData = await loginResponse.json();
      if (!loginData?.access_token) {
        setErrorMessage("Login-Token fehlt. Bitte manuell einloggen.");
        setLoading(false);
        return;
      }

      // Speichere das JWT-Token
      localStorage.setItem("access_token", loginData.access_token);

      setSuccessMessage(
        `Erfolgreich registriert. Willkommen ${Vorname}! Plan: ${plan}`
      );
      setName("");
      setNachname("");
      setGeburtsdatum("");
      setEmail("");
      setPassword("");
      setPlan("Basic");

      // Redirect zur Zahlungs- und Vertragsseite nach kurzer Verzögerung
      setTimeout(() => {
        router.push("/payment-contract");
      }, 1500);
    } catch {
      setErrorMessage("Backend nicht erreichbar. Bitte Server auf Port 8000 starten.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-28 md:px-6 md:py-40">
      <div className="w-full max-w-lg bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-2">Registrierung</h1>
        <p className="text-gray-300 text-center mb-6">
          Waehle dein Angebot und registriere dich direkt.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm mb-2">Vorname</label>
            <input
              type="text"
              value={Vorname}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
              placeholder="Max"
            />
          </div>

         

          <div>
            <label className="block text-sm mb-2">Nachname</label>
            <input
              type="text"
              value={Nachname}
              onChange={(e) => setNachname(e.target.value)}
              required
              className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
              placeholder="Mustermann"
            />
          </div>

           <div>
            <label className="block text-sm mb-2">Geburtsdatum</label>
            <input
              type="date"
              value={Geburtsdatum}
              onChange={(e) => setGeburtsdatum(e.target.value)}
              className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">E-Mail</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
              placeholder="deine@email.com"
            />
          </div>

          <div>
            <label className="block text-sm mb-2">Angebot</label>
            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 text-white outline-none focus:border-red-500"
            >
              {planOptions.map((option) => (
                <option key={option} value={option} className="text-black">
                  {option}
                </option>
              ))}
            </select>
          </div>

          {successMessage && (
            <p className="text-sm text-green-400" role="status">
              {successMessage}
            </p>
          )}

          {errorMessage && (
            <p className="text-sm text-red-400" role="alert">
              {errorMessage}
            </p>
          )}

          <div>
            <label className="block text-sm mb-2">Passwort</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 hover:bg-red-700 transition rounded-xl py-3 font-semibold"
          >
            {loading ? "Registriere..." : "Jetzt registrieren"}
          </button>
        </form>
      </div>
    </main>
  );
}
