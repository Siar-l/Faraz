import Kurse from "./kurse";

export default function Page() {
    return (
        <main className="min-h-screen bg-gray-950 text-white flex flex-col">
            <div className="container mx-auto px-4 pt-28 md:pt-52">
                <h1 className="text-2xl md:text-4xl font-bold mb-6 md:mb-8">Unsere Kurse</h1>
                <Kurse />
            </div>
        </main>
    );
}