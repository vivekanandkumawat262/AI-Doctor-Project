import StepCard from "./StepCard";

export default function HowItWorks() {

    const steps = [

        {
            number: "01",
            title: "Patient Registration",
            description:
                "Patients create an account and securely manage their personal and medical information."
        },

        {
            number: "02",
            title: "Describe Symptoms",
            description:
                "Patients answer AI-guided questions about symptoms, medical history, allergies, and medications."
        },

        {
            number: "03",
            title: "AI Clinical Analysis",
            description:
                "The AI organizes the information, highlights possible conditions, and prepares a structured summary."
        },

        {
            number: "04",
            title: "Doctor Review",
            description:
                "A licensed doctor reviews the AI-generated summary, confirms findings, and decides on the next steps."
        }

    ];

    return (

        <section className="py-24 bg-white">

            <div className="max-w-7xl mx-auto px-6">

                <h1 className="text-4xl font-bold text-center">

                    How It Works

                </h1>

                <p className="text-center text-gray-600 mt-4 max-w-2xl mx-auto">

                    Our platform is designed to assist healthcare professionals by collecting patient information, organizing it intelligently, and supporting clinical workflows.

                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mt-16">

                    {steps.map((step) => (

                        <StepCard
                            key={step.number}
                            number={step.number}
                            title={step.title}
                            description={step.description}
                        />

                    ))}

                </div>

            </div>

        </section>

    );
}