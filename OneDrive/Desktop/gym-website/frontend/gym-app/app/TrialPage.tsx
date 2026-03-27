


export function TrialPage() {
    return (
        <main className= "min-h-screen bg-black text-white px-4 py-28 md:px-6 md:py-20">
            <div className = "max-w-3xl mx-auto text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6">Kostenloses Probetraining</h1>

                <p className="text-sm md:text-base text-neutral-400 mb-10">
                    Teste unser Studio, Geräte und Welnessbereich - komplett unverbindlich und kostenlos! Erlebe die Atmosphäre, lerne unser Team kennen und finde heraus,
                     wie wir dir helfen können, deine Fitnessziele zu erreichen. Melde dich jetzt an und starte dein Probetraining!
                </p>
                {/*Formular */}
                <form className="space-y-6 text-left">
                    <input type="text"
                     placeholder="Dein Name"
                     className="w-full p-4 bg-neutral-900 border border-neutral-700 rounded-lg"
                     />
                    <input type="email"
                     placeholder="Deine E-Mail"
                     className="w-full p-4 bg-neutral-900 border border-neutral-700 rounded-lg"
                     />
                    <input type="tel"
                     placeholder="Deine Telefonnummer"
                     className="w-full p-4 bg-neutral-900 border border-neutral-700 rounded-lg" />

                    <button type="submit" className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-4 rounded-lg">
                        Jetzt Probetraining buchen
                    </button>
                </form>
            </div>
        </main>
    );
}