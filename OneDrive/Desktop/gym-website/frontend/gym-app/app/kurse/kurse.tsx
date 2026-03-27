

export default function Kurse() {
    const kurse = [
        {
            name: "Krafttraining",
            description: "Verbessern Sie Ihre Muskelmasse und Kraft mit unseren individuellen Krafttraining-Programmen."
        },
        {
            name: "Cardio & Ausdauer",
            description: "Steigern Sie Ihre Kondition und Ihr Wohlbefinden mit unseren Cardio- und Ausdauer-Kursen."
        }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {kurse.map((kurs, index) => (
                <div key={index} className="bg-neutral-900 p-6 rounded-lg">
                    <h3 className="text-xl font-bold mb-2">{kurs.name}</h3>
                    <p className="text-gray-300">{kurs.description}</p>
                </div>
            ))}
        </div>
    );
}
