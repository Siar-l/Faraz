"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type ProfileResponse = {
  message: string;
  user: {
    Vorname: string;
    Nachname: string;
    username: string;
    email: string;
  };
};

export default function ProfilePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [profile, setProfile] = useState<ProfileResponse | null>(null);

  useEffect(() => {
    const loadProfile = async () => {
      const token = localStorage.getItem("access_token");

      if (!token) {
        setError("Kein Token gefunden. Bitte zuerst einloggen.");
        setLoading(false);
        return;
      }

      try {
        const response = await fetch("http://127.0.0.1:8000/auth/profile", {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (!response.ok) {
          setError(data?.detail || "Profil konnte nicht geladen werden.");
          setLoading(false);
          return;
        }

        setProfile(data);
      } catch {
        setError("Backend nicht erreichbar. Bitte starte den Server auf Port 8000.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  return (
    <main className="min-h-screen bg-gray-950 text-white px-6 py-60">
      <div className="mx-auto max-w-xl rounded-2xl border border-white/10 bg-white/5 p-8">
        <h1 className="mb-2 text-3xl font-bold">Profil</h1>
        <p className="mb-6 text-gray-300">Deine aktuellen Kontodaten</p>

        {loading && <p>Lade Profil...</p>}

        {!loading && error && (
          <div className="space-y-4">
            <p className="text-red-400">{error}</p>
            <button
              onClick={() => router.push("/login")}
              className="rounded-xl bg-red-600 px-4 py-2 font-semibold hover:bg-red-700"
            >
              Zum Login
            </button>
          </div>
        )}

        {!loading && profile && (
          <div className="space-y-4 rounded-xl border border-white/10 bg-black/20 p-4">
            <p>
              <span className="text-gray-400">Vorname: </span>
              <span className="font-semibold">{profile.user.Vorname}</span>
            </p>
            <p>
              <span className="text-gray-400">Nachname: </span>
              <span className="font-semibold">{profile.user.Nachname}</span>
            </p>
            <p>
              <span className="text-gray-400">E-Mail: </span>
              <span className="font-semibold">{profile.user.email}</span>
            </p>
            <button
              onClick={() => {
                localStorage.removeItem("access_token");
                router.push("/login");
              }}
              className="rounded-xl bg-gray-700 px-4 py-2 font-semibold hover:bg-gray-600"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
