import FeatureCard from "./FeatureCard";

import {
    FaRobot,
    FaUserDoctor,
    FaNotesMedical,
    FaCalendarCheck,
    FaFileMedical,
    FaShieldHeart
} from "react-icons/fa6";

export default function Features() {

    const features = [

        {
            icon: <FaRobot className="text-blue-600" />,
            title: "AI Consultation",
            description:
                "Intelligent AI collects symptoms and assists in preliminary clinical assessment."
        },

        {
            icon: <FaUserDoctor className="text-green-600" />,
            title: "Doctor Dashboard",
            description:
                "Doctors can review, edit, and approve AI-generated recommendations."
        },

        {
            icon: <FaNotesMedical className="text-red-500" />,
            title: "Medical History",
            description:
                "Store and access patient history, medications, allergies, and previous visits."
        },

        {
            icon: <FaCalendarCheck className="text-purple-600" />,
            title: "Appointments",
            description:
                "Book appointments and manage doctor schedules effortlessly."
        },

        {
            icon: <FaFileMedical className="text-orange-500" />,
            title: "Medical Reports",
            description:
                "Upload and manage lab reports, prescriptions, and diagnostic documents."
        },

        {
            icon: <FaShieldHeart className="text-pink-500" />,
            title: "Secure Healthcare",
            description:
                "Patient information is protected with modern authentication and encryption."
        }

    ];

    return (

        <section className="py-24 bg-gray-50">

            <div className="max-w-7xl mx-auto px-6">

                <h1 className="text-4xl font-bold text-center">

                    Features

                </h1>

                <p className="text-center text-gray-600 mt-4">

                    Everything needed to build a modern AI-powered healthcare platform.

                </p>

                <div className="grid md:grid-cols-3 gap-10 mt-16">

                    {features.map((feature, index) => (

                        <FeatureCard
                            key={index}
                            icon={feature.icon}
                            title={feature.title}
                            description={feature.description}
                        />

                    ))}

                </div>

            </div>

        </section>

    )

}