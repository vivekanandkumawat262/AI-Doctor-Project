import {
  FaUser,
  FaUserDoctor,
  FaRobot,
  FaHospital,
  FaDatabase,
  FaShieldHalved,
} from "react-icons/fa6";

const modules = [
  {
    title: "Patient Portal",
    icon: <FaUser className="text-4xl text-blue-600" />,
    desc: "Manage appointments, reports, prescriptions, and AI conversations.",
  },
  {
    title: "Doctor Portal",
    icon: <FaUserDoctor className="text-4xl text-green-600" />,
    desc: "Review AI summaries, monitor patients, and provide treatment plans.",
  },
  {
    title: "AI Assistant",
    icon: <FaRobot className="text-4xl text-purple-600" />,
    desc: "Collect symptoms and prepare structured clinical summaries.",
  },
  {
    title: "Hospital Dashboard",
    icon: <FaHospital className="text-4xl text-red-600" />,
    desc: "Manage doctors, departments, appointments, and analytics.",
  },
  {
    title: "Medical Records",
    icon: <FaDatabase className="text-4xl text-orange-600" />,
    desc: "Securely store patient history, reports, prescriptions, and scans.",
  },
  {
    title: "Privacy & Security",
    icon: <FaShieldHalved className="text-4xl text-cyan-600" />,
    desc: "Role-based access, encrypted records, and secure authentication.",
  },
];

export default function PlatformOverview() {
  return (
    <section className="py-24 bg-slate-100">

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <h2 className="text-4xl font-bold">
            One Platform. Complete Healthcare Workflow.
          </h2>

          <p className="mt-5 text-gray-600 max-w-3xl mx-auto">
            Designed for patients, doctors, hospitals, and administrators with
            AI integrated throughout the healthcare journey.
          </p>

        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16">

          {modules.map((item) => (
            <div
              key={item.title}
              className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 transition duration-300"
            >
              {item.icon}

              <h3 className="text-2xl font-semibold mt-6">
                {item.title}
              </h3>

              <p className="mt-4 text-gray-600">
                {item.desc}
              </p>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}