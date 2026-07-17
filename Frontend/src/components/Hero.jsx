import { Link } from "react-router-dom";
import {
  FaArrowRight,
  FaRobot,
  FaUserDoctor,
  FaHospital,
} from "react-icons/fa6";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-cyan-50 min-h-[90vh] flex items-center">

      <div className="max-w-7xl mx-auto px-6">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left */}

          <div>

            {/* Badge */}

            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 px-4 py-2 rounded-full font-medium">

              <FaRobot />

              AI Powered Healthcare Platform

            </div>

            <h1 className="mt-8 text-5xl lg:text-7xl font-extrabold leading-tight">

              The Future of

              <span className="text-blue-600">
                {" "}Healthcare{" "}
              </span>

              Begins With AI

            </h1>

            <p className="mt-8 text-lg text-gray-600 leading-8 max-w-2xl">

              Empowering patients, doctors, hospitals and researchers with
              intelligent clinical assistance, AI diagnosis support,
              appointment management and secure medical records.

            </p>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-5">

              <Link
                to="/register"
                className="bg-blue-600 hover:bg-blue-700 transition text-white px-8 py-4 rounded-xl flex items-center gap-3 font-semibold shadow-lg"
              >

                Get Started

                <FaArrowRight />

              </Link>

              <Link
                to="/login"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white transition px-8 py-4 rounded-xl font-semibold"
              >

                Login

              </Link>

            </div>

          

          </div>

          {/* Right */}

          <div className="relative">

            <img
              src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=900"
              alt="AI Doctor"
              className="rounded-3xl shadow-2xl"
            />

            {/* Floating Card */}

            <div className="absolute -bottom-10 -left-10 bg-white rounded-2xl shadow-2xl p-6 hidden lg:block">

              <div className="flex items-center gap-4">

                <div className="bg-green-100 p-4 rounded-xl">

                  <FaUserDoctor
                    className="text-green-600 text-3xl"
                  />

                </div>

                <div>

                  <h3 className="font-bold text-lg">
                    AI Clinical Assistant
                  </h3>

                  <p className="text-gray-500">
                    Supporting doctors with intelligent insights
                  </p>

                </div>

              </div>

            </div>

            {/* Floating Card */}

            <div className="absolute top-10 -right-10 bg-white rounded-2xl shadow-xl p-5 hidden lg:block">

              <div className="flex items-center gap-3">

                <FaHospital
                  className="text-blue-600 text-2xl"
                />

                <div>

                  <h4 className="font-semibold">
                    Hospital Ready
                  </h4>

                  <p className="text-gray-500 text-sm">
                    Multi-role Platform
                  </p>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}