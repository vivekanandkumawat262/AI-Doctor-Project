import {
  FaUserDoctor,
  FaUser,
  FaCalendarDays,
  FaFileMedical,
  FaTriangleExclamation
} from "react-icons/fa6";

export default function DashboardPreview() {
  return (
    <section className="py-24 bg-white">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h1 className="text-4xl font-bold">

            Doctor Dashboard

          </h1>

          <p className="text-gray-600 mt-4">

            A modern dashboard that helps doctors review AI-assisted consultations efficiently.

          </p>

        </div>

        <div className="mt-16 grid lg:grid-cols-3 gap-8">

          {/* Sidebar */}

          <div className="bg-slate-900 text-white rounded-2xl p-6">

            <h2 className="text-2xl font-bold mb-8">

              Dashboard

            </h2>

            <div className="space-y-5">

              <div className="flex items-center gap-3">
                <FaUserDoctor />
                Overview
              </div>

              <div className="flex items-center gap-3">
                <FaUser />
                Patients
              </div>

              <div className="flex items-center gap-3">
                <FaCalendarDays />
                Appointments
              </div>

              <div className="flex items-center gap-3">
                <FaFileMedical />
                Reports
              </div>

            </div>

          </div>

          {/* Main */}

          <div className="lg:col-span-2 space-y-6">

            {/* Top Cards */}

            <div className="grid md:grid-cols-3 gap-5">

              <div className="bg-blue-50 rounded-xl p-6">

                <h3 className="text-gray-500">

                  Today's Patients

                </h3>

                <p className="text-4xl font-bold mt-2">

                  28

                </p>

              </div>

              <div className="bg-green-50 rounded-xl p-6">

                <h3 className="text-gray-500">

                  AI Summaries

                </h3>

                <p className="text-4xl font-bold mt-2">

                  21

                </p>

              </div>

              <div className="bg-red-50 rounded-xl p-6">

                <h3 className="text-gray-500">

                  High Priority

                </h3>

                <p className="text-4xl font-bold mt-2">

                  4

                </p>

              </div>

            </div>

            {/* Patient Card */}

            <div className="bg-white shadow-xl rounded-xl p-8 border">

              <div className="flex justify-between">

                <div>

                  <h2 className="text-2xl font-semibold">

                    Rahul Sharma

                  </h2>

                  <p className="text-gray-500">

                    Age : 32

                  </p>

                </div>

                <div className="flex items-center gap-2 text-red-600">

                  <FaTriangleExclamation />

                  Medium Risk

                </div>

              </div>

              <hr className="my-6" />

              <div>

                <h3 className="font-semibold text-lg">

                  AI Summary

                </h3>

                <p className="text-gray-600 mt-3">

                  Patient reports fever, sore throat, mild cough, and fatigue
                  for the past three days.

                </p>

              </div>

              <div className="mt-6">

                <h3 className="font-semibold text-lg">

                  Suggested Next Step

                </h3>

                <p className="text-gray-600 mt-3">

                  Clinical evaluation recommended. Consider rapid influenza or
                  COVID testing based on current guidelines and local protocols.
                </p>

              </div>

              <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700">

                Review Consultation

              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}