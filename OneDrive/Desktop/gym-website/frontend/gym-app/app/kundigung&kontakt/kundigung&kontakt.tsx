

export default function KundigungKontakt() {
    return (
        <section className="text-white">
            <div className="container mx-auto px-0">
                <p className="text-base md:text-lg mb-4">Hier können Sie Ihre Kündigung einreichen oder uns kontaktieren.</p>
                <div className="space-y-6">
                    <div>
                        <h2 className="text-xl md:text-2xl font-semibold mb-2">Kündigung einreichen</h2>

                        <form className="space-y-4">
                            <input type="text" placeholder="Ihr Name" className="w-full p-4 bg-neutral-900 border border-neutral-700 rounded-lg" />

                            <input type="email" placeholder="Ihre E-Mail" className="w-full p-4 bg-neutral-900 border border-neutral-700 rounded-lg" />

                            <textarea placeholder="Grund der Kündigung" className="w-full p-4 bg-neutral-900 border border-neutral-700 rounded-lg h-32"></textarea>
                            <button type="submit" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-lg">
                                Kündigung einreichen
                            </button>
                        </form>
                    </div>  
                </div> 
            </div>
        </section>
    );
}    