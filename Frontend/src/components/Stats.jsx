export default function Stats() {

    const stats = [
        {
            number: "24/7",
            title: "AI Assistance"
        },
        {
            number: "100%",
            title: "Secure Records"
        },
        {
            number: "50+",
            title: "Medical Services"
        },
        {
            number: "10K+",
            title: "Future Users"
        }
    ];

    return (

        <section className="bg-white py-20">

            <div className="max-w-7xl mx-auto px-6">

                <div className="grid grid-cols-2 md:grid-cols-4 gap-10">

                    {stats.map((item, index) => (

                        <div
                            key={index}
                            className="text-center p-8 rounded-xl shadow-lg hover:shadow-2xl transition"
                        >

                            <h2 className="text-4xl font-bold text-blue-600">

                                {item.number}

                            </h2>

                            <p className="mt-3 text-gray-600">

                                {item.title}

                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </section>

    )

}