
import { FaCheck } from "react-icons/fa";

export function Studio() {
    return (
        <section className="flex flex-col items-center justify-center py-12 px-4 text-center md:py-16 md:px-6">
            <h2 className="mb-4 text-2xl font-bold md:text-4xl">Unser Studio</h2>
            <p className="mb-8 max-w-3xl text-base text-gray-300 md:text-lg">
                Willkommen bei PowerFit Gym! Unser modernes Fitnessstudio bietet eine breite Palette an Trainingsmöglichkeiten, um deine Fitnessziele zu erreichen. Von hochmodernen Geräten bis hin zu professionellen Trainern – wir haben alles, was du brauchst, um deine Fitnessreise zu starten oder fortzusetzen.
            </p>
            <div className="w-full max-w-6xl flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
                <ul className="space-y-3 text-left text-lg md:text-3xl md:w-1/2">
                    <li className="flex items-center justify-start gap-2">
                        <FaCheck className="text-green-500" size = {20} />
                        <span>Modernste Fitnessgeräte</span>
                    </li>
                    <li className="flex items-center justify-start gap-2">
                        <FaCheck className="text-green-500" size = {20} />
                        <span>Professionelle Trainer</span>
                    </li>
                    <li className="flex items-center justify-start gap-2">
                        <FaCheck className="text-green-500" size = {20} />
                        <span>Vielfältige Kurse</span>
                    </li>
                </ul>

                <img src="/Studio.png" alt="Studio" className="w-full rounded-lg shadow-lg md:w-1/2" />
            </div>
        </section>
    );
}   