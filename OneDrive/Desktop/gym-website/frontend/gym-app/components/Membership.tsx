

import Link from "next/link";

export function Membership() {
   const plans = [
    {
        name: "Basic",
        price: "29,99€",
        features: ["Gym Zugaang"],
    },
    {
        name: "Premium",
        price: "39,99€",
        features: ["Gym Zugaang", "Personal Training", "Spa-Zugang"],
        Highlight: true,

    },
    {
        name: "Elite",
        price: "49,99€",
        features: ["Gym Zugaang", "Personal Training", "Spa-Zugang", "Nutritionberatung"]
    },
];
    return (
        <section id="membership" className="py-12 px-4 text-center md:py-16 md:px-6">
            <h2 className="mb-4 text-2xl font-bold md:text-4xl">Mitgliedschaftsoptionen</h2>

            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-3 md:gap-8">
                {plans.map((plan) => (
                                <Link
                                    key={plan.name}
                                    href="/registering"
                                    className={`bg-gray-800 p-6 rounded-lg shadow-lg block transition hover:-translate-y-1 hover:shadow-2xl 
                ${plan.Highlight 
                ? "border-white md:scale-105 bg-neutral-900"
                : "border-neutral-800"
                                    }`}
                                >
                
                <h3 className="text-xl md:text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-2xl md:text-3xl font-bold mb-4">{plan.price}</p>
                
                <ul className="space-y-2">
                {plan.features.map((feature, idx) => (
                                <li key={idx} className="flex items-center">
                                    <span className="text-green-500 mr-2">✓</span>
                                    <span>{feature}</span>
                                </li>
                            ))}
                        </ul>
                        
                    </Link>
                ))}
            </div>
        </section>

    );
}