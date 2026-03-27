
export function Trainers() {
    const trainers = [
        {
            name: "Max Mustermann",
            specialty: "Krafttraining",
            experience: "10 Jahre Erfahrung",
            image: "/trainer-max.png",
            imagePosition: "center 20%",
            description: "Max ist ein erfahrener Personal Trainer, der sich auf Krafttraining spezialisiert hat. Er hilft seinen Kunden, ihre Muskelmasse zu erhöhen und ihre Kraft zu verbessern."
        },
        {
            name: "Anna Müller",
            specialty: "Cardio & Ausdauer",
            experience: "8 Jahre Erfahrung",
            image: "/trainer-anna.png",
            imagePosition: "center 18%",
            description: "Anna ist ein passionierter Trainer, der sich auf Cardio und Ausdauer spezialisiert hat. Sie unterstützt ihre Kunden dabei, ihre Kondition zu verbessern und ihr Wohlbefinden zu steigern."
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {trainers.map((trainer, index) => (
                <div key={index} className="bg-neutral-900 p-6 rounded-lg">
                    <img
                        src={trainer.image}
                        alt={trainer.name}
                        className="w-full h-72 md:h-96 object-cover rounded-md mb-4"
                        style={{ objectPosition: trainer.imagePosition }}
                    />
                    <h3 className="text-xl font-bold mb-2">{trainer.name}</h3>
                    <p className="text-red-500 font-semibold mb-2">{trainer.specialty}</p>
                    <p className="text-gray-400">{trainer.experience}</p>
                    <p className="text-sm md:text-base text-gray-300">{trainer.description}</p>
                </div>
            ))}
        </div>
    );
}
