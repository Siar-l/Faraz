import Link from "next/link";
import Image from "next/image";

export function Footer() {
    return (
        <footer className="text-white py-8 px-4 mt-12 md:px-6 md:mt-16">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6" >
                <div className="text-center md:text-left">
                    <h2 className="text-lg md:text-xl font-bold">PowerFit Gym</h2>
                    <p className="text-sm text-gray-400 mt-1">Build strength. Stay consistent.
                        <Link href="/">
                            <Image src="/Logo.png" alt="PowerFit Gym" width={70} height={70} className="mx-auto md:mx-0" />
                        </Link>
                    </p>
                </div>

                <div className="hover:text-red-500 transition flex flex-col items-center md:flex-row gap-3 text-base md:text-lg">
                    <a href= "#" className="hover:text-red-500 transition flex  text-center gap-2">Adresse</a>
                    
                    <div className="flex flex-col items-center text-center">
                    <span className="text-sm text-gray-400">Gym-Strasse 123, </span>
                    <span className="text-sm text-gray-400">12345 Musterstadt</span>
                    </div>
                </div>
                <div className="hover:text-red-500 transition flex flex-col items-center md:flex-row gap-3 text-base md:text-lg">   
                    <a href= "#" className="hover:text-red-500 transition">Öffnungszeiten</a>
                    <div className="flex flex-col items-center md:items-start">
                    <span className="text-sm text-gray-400">Mo-Fr: 6:00 - 22:00,</span>
                    <span className="text-sm text-gray-400">Sa-So: 8:00 - 20:00</span>
                    </div>
                </div>
            </div>

            <div className="text-center text-xs text-gray-500 mt-6">
                <p>&copy; {new Date().getFullYear()} PowerFit Gym. All rights reserved.</p>
            </div>
        </footer>
    );
}