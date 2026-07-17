import { FaUser, FaRobot } from "react-icons/fa6";

export default function ChatDemo() {

    return (

        <section className="py-24 bg-slate-100">

            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-4xl font-bold text-center">

                    AI Consultation Demo

                </h1>

                <p className="text-center text-gray-600 mt-4">

                    Here's how an AI-assisted consultation may look.

                </p>

                <div className="mt-16 max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-8 space-y-6">

                    {/* Patient */}

                    <div className="flex gap-4">

                        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center">

                            <FaUser />

                        </div>

                        <div className="bg-blue-100 rounded-xl px-5 py-4">

                            I have had a fever for three days.

                        </div>

                    </div>

                    {/* AI */}

                    <div className="flex gap-4 justify-end">

                        <div className="bg-green-100 rounded-xl px-5 py-4 max-w-lg">

                            I'm sorry you're feeling unwell. Could you tell me your highest recorded temperature and whether you have a cough, sore throat, or difficulty breathing?

                        </div>

                        <div className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center">

                            <FaRobot />

                        </div>

                    </div>

                    {/* Patient */}

                    <div className="flex gap-4">

                        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center">

                            <FaUser />

                        </div>

                        <div className="bg-blue-100 rounded-xl px-5 py-4">

                            My temperature reached 102°F. I also have a sore throat and mild cough.

                        </div>

                    </div>

                    {/* AI */}

                    <div className="flex gap-4 justify-end">

                        <div className="bg-green-100 rounded-xl px-5 py-4 max-w-lg">

                            Thank you. I'll prepare a structured summary for the healthcare professional and identify information that may help during your consultation. This is not a diagnosis.
                        </div>

                        <div className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center">

                            <FaRobot />

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

}