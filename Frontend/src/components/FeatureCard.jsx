export default function FeatureCard({ icon, title, description }) {

    return (

        <div className="bg-white rounded-xl shadow-lg p-8 hover:-translate-y-2 transition duration-300">

            <div className="text-5xl">

                {icon}

            </div>

            <h2 className="mt-5 text-2xl font-bold">

                {title}

            </h2>

            <p className="mt-4 text-gray-600">

                {description}

            </p>

        </div>

    )

}