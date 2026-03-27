
import {FaCheck} from "react-icons/fa";
export function Wellness() {
    return (
        <section className="flex flex-col items-center justify-center py-12 px-4 text-center md:py-16 md:px-6">
            
                <h2 className="mb-4 text-2xl font-bold md:text-4xl">Wellness & Erholung</h2>
                <p className="mb-8 max-w-3xl text-base text-gray-300 md:text-lg">
                    Entdecken Sie unsere umfassenden Wellness- und Erholungsmöglichkeiten, die Ihnen helfen, sich physisch und mental zu erholen.
                </p>
                <div className="w-full max-w-6xl flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
                    <ul className="space-y-3 text-left text-lg md:text-3xl md:w-1/2">
                        <li className="flex items-center">
                            <FaCheck className="h-5 w-5 text-green-500 mr-2" />
                            <span>Spa-Bad</span>
                        </li>
                        <li className="flex items-center">
                            <FaCheck className="h-5 w-5 text-green-500 mr-2" />
                            <span>Massagen</span>
                        </li>
                        <li className="flex items-center">
                            <FaCheck className="h-5 w-5 text-green-500 mr-2" />
                            <span>Yoga-Kurse</span>
                        </li>
                    </ul>
                    <img src="/Wellness.png" alt="Wellness" className="w-full rounded-lg shadow-lg md:w-1/2" />

                </div>
            
        </section>
    );
}