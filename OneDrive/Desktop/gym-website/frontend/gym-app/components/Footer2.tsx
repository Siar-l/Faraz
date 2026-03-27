import Image from "next/image";
import Link from "next/link";


export function Footer2() {
    return (
        <footer className="text-white py-8 px-4 mt-8 md:px-6">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-8">
                <div className="flex flex-col gap-8">
                    
  
                   <div>
                        <h2 className="text-xl font-bold">Foto:</h2>
                        <a href="https://unsplash.com/@johnsmith" className="hover:text-red-500 transition">Max Mustermann</a> (KI-generierte)
                    </div>

                    <div className="flex flex-col items-start text-sm md:text-base">
                        <span className="text-sm">Gym-Strasse 123,</span>
                        <span className="text-sm">12345 Musterstadt</span>
                    </div>
                </div>

                <div className="flex flex-col gap-6 md:gap-8 md:text-right">
                    <div>
                        <h2 className="text-lg md:text-xl font-bold">
                        <a href="https://www.powerfitgym.com/jobs" className="hover:text-red-500 transition">Offene Stellen</a>
                        </h2>
                    </div>
                    <div>
                        <h2 className="text-lg md:text-xl font-bold">
                        <a href="https://www.powerfitgym.com/privacy" className="hover:text-red-500 transition">Datenschutz</a>
                        </h2>
                    </div>
                </div>
            </div>
            <div className="flex justify-center mt-6">
                <Link href="/"><Image src="/logo.png" alt="PowerFit Gym" width={80} height={80} /></Link>
            </div>

            <div className="text-center text-xs text-gray-500 mt-6">
                <p>&copy; {new Date().getFullYear()} PowerFit Gym. All rights reserved.</p>
            </div>
            
        </footer>
    );
}