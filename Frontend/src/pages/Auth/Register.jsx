import RegisterForm from "../../components/auth/RegisterForm";
import { Link } from "react-router-dom";
import { FaArrowLeft, FaHouse } from "react-icons/fa6";
import logo from "../../assets/logo.png";
export default function Register() {
    return (
        <div className="min-h-screen bg-slate-100 flex items-center justify-center px-6">

            <div className="grid lg:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden max-w-6xl w-full">

                {/* Left Side */}

                <div className="hidden lg:flex flex-col justify-center bg-blue-700 text-white p-16">

                    <Link
                        to="/"
                        className="absolute top-8 left-8 flex items-center gap-3"
                    >

                        <img
                            src={logo}
                            alt="Logo"
                            className="w-10 h-10"
                        />

                        <span className="text-2xl font-bold text-blue-600">
                            AI Clinical Assistant
                        </span>

                    </Link>
                    <h1 className="text-5xl font-bold">
                        Join AI Clinical Assistant
                    </h1>

                    <p className="mt-6 text-lg leading-8">
                        Create your account to access AI-powered healthcare services,
                        appointments, and medical records.
                    </p>

                </div>

                {/* Right Side */}

                <div className="p-10 md:p-16">

                    <h2 className="text-4xl font-bold">
                        Create Account
                    </h2>

                    <p className="mt-2 text-gray-500">
                        Register to continue.
                    </p>

                    <div className="mt-10">

                        <RegisterForm />

                    </div>

                </div>

            </div>

        </div>
    );
}