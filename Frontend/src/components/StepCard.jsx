export default function StepCard({ number, title, description }) {
    return (
        <div className="relative bg-white shadow-lg rounded-xl p-8 hover:shadow-2xl transition-all duration-300">

            <div className="absolute -top-5 left-6 w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold">

                {number}

            </div>

            <h2 className="mt-6 text-2xl font-semibold">

                {title}

            </h2>

            <p className="mt-4 text-gray-600">

                {description}

            </p>

        </div>
    );
}