"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function PaymentContractPage() {
  const router = useRouter();
  const [bankName, setBankName] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [iban, setIban] = useState("");
  const [bic, setBic] = useState("");
  const [contractAccepted, setContractAccepted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage("");
    setErrorMessage("");

    if (!contractAccepted) {
      setErrorMessage("Bitte akzeptieren Sie den Vertrag.");
      return;
    }

    const normalizedIban = iban.replace(/\s+/g, "").toUpperCase();
    if (normalizedIban.length < 15) {
      setErrorMessage("Bitte gib eine gueltige IBAN ein.");
      return;
    }

    setLoading(true);

    try {
      // Hole das JWT-Token aus dem localStorage
      const token = localStorage.getItem("access_token");
      
      if (!token) {
        setErrorMessage("Authentifizierung erforderlich. Bitte melden Sie sich an.");
        setTimeout(() => router.push("/login"), 800);
        return;
      }

      // Sende Bankdaten zum Backend mit Authentifizierung
      const response = await fetch("http://127.0.0.1:8000/auth/payment", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          bank_name: bankName,
          account_holder: accountHolder,
          iban: normalizedIban,
          bic,
          contract_accepted: contractAccepted,
        }),
      });

      let data: { detail?: string } = {};
      try {
        data = await response.json();
      } catch {
        data = {};
      }

      if (!response.ok) {
        if (response.status === 401) {
          localStorage.removeItem("access_token");
          setErrorMessage("Sitzung abgelaufen. Bitte erneut einloggen.");
          setTimeout(() => router.push("/login"), 800);
          return;
        }
        setErrorMessage(data?.detail || "Fehler beim Speichern der Bankdaten.");
        return;
      }

      setSuccessMessage("Bankdaten und Vertrag erfolgreich gespeichert!");
      
      // Redirect nach erfolgreichem Speichern
      setTimeout(() => {
        router.push("/profile");
      }, 2000);
    } catch {
      setErrorMessage("Backend nicht erreichbar. Bitte versuchen Sie es später.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center px-4 py-28 md:px-6 md:py-40">
      <div className="w-full max-w-lg bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-xl">
        <h1 className="text-3xl font-bold text-center mb-2">
          Bankdaten & Vertrag
        </h1>
        <p className="text-gray-300 text-center mb-6">
          Gib deine Bankdaten ein und unterschreibe den Vertrag.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Bankdaten Sektion */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
            <h2 className="text-lg font-semibold mb-4">Bankdaten</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm mb-2">Kontoinhaber</label>
                <input
                  type="text"
                  value={accountHolder}
                  onChange={(e) => setAccountHolder(e.target.value)}
                  required
                  className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
                  placeholder="Max Mustermann"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">Bankname</label>
                <input
                  type="text"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  required
                  className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
                  placeholder="z.B. Deutsche Bank"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">IBAN</label>
                <input
                  type="text"
                  value={iban}
                  onChange={(e) => setIban(e.target.value.toUpperCase())}
                  required
                  className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
                  placeholder="DE89370400440532013000"
                />
              </div>

              <div>
                <label className="block text-sm mb-2">BIC (Swift-Code)</label>
                <input
                  type="text"
                  value={bic}
                  onChange={(e) => setBic(e.target.value.toUpperCase())}
                  className="w-full rounded-xl px-4 py-3 bg-white/5 border border-white/10 outline-none focus:border-red-500"
                  placeholder="COBADEDDXXX"
                />
              </div>
            </div>
          </div>

          {/* Vertrag Sektion */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 mb-6">
            <h2 className="text-lg font-semibold mb-4">Mitgliedsvertrag</h2>
            <div className="bg-white/5 rounded-lg p-4 mb-4 max-h-48 overflow-y-auto text-sm text-gray-300 border border-white/10">
              <p className="mb-3">
                <strong>Allgemeine Geschäftsbedingungen der Fitnessstudio Mitgliedschaft</strong>
              </p>
              <p className="mb-2">
                1. Der Mitgliedschaftsvertrag wird ab dem Datum der Unterzeichnung wirksam.
              </p>
              <p className="mb-2">
                2. Die monatliche Gebühr wird am ersten Tag des Monats eingezogen.
              </p>
              <p className="mb-2">
                3. Die Kündigungsfrist beträgt einen Monat zum Ende eines Kalendermonats.
              </p>
              <p className="mb-2">
                4. Der Mitglied verpflichtet sich, die Hausordnung einzuhalten.
              </p>
              <p className="mb-2">
                5. Alle Geräte und Einrichtungen sind schonend zu behandeln.
              </p>
              <p>
                6. Der Anbieter behält sich das Recht vor, Gebühren mit zweimonatiger Frist zu erhöhen.
              </p>
            </div>

            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={contractAccepted}
                onChange={(e) => setContractAccepted(e.target.checked)}
                className="w-5 h-5 accent-red-600"
              />
              <span className="text-sm">
                Ich akzeptiere die Allgemeinen Geschäftsbedingungen und unterschreibe den Vertrag.
              </span>
            </label>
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

          <button
            type="submit"
            disabled={loading || !contractAccepted}
            className="w-full bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition rounded-xl py-3 font-semibold"
          >
            {loading ? "Wird verarbeitet..." : "Bankdaten speichern & Vertrag unterschreiben"}
          </button>
        </form>
      </div>
    </main>
  );
}
