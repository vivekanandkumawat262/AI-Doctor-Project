import { useState } from "react";
import { FaEnvelope, FaKey, FaLock } from "react-icons/fa6";
import { toast } from "react-hot-toast";

import Input from "../common/Input";
import Button from "../common/Button";

import {
  forgotPassword,
  verifyOTP,
  resetPassword,
} from "../../services/authService";

export default function ForgotPasswordForm() {
  const [step, setStep] = useState(1);

  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    email: "",
    otp: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  //----------------------------------------
  // STEP 1
  //----------------------------------------

  const handleSendOTP = async () => {
    if (!form.email.trim()) {
      toast.error("Email is required");
      return;
    }

    try {
      setLoading(true);

      await forgotPassword({
        email: form.email,
      });

      toast.success("OTP sent successfully");

      setStep(2);
    } catch (err) {
      toast.error(
        err?.response?.data?.detail ||
          "Unable to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  //----------------------------------------
  // STEP 2
  //----------------------------------------

  const handleVerifyOTP = async () => {
    if (!form.otp.trim()) {
      toast.error("Enter OTP");
      return;
    }

    try {
      setLoading(true);

      await verifyOTP({
        email: form.email,
        otp: form.otp,
      });

      toast.success("OTP Verified");

      setStep(3);
    } catch (err) {
      toast.error(
        err?.response?.data?.detail ||
          "Invalid OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  //----------------------------------------
  // STEP 3
  //----------------------------------------

  const handleResetPassword = async () => {
    if (!form.password) {
      toast.error("Password is required");
      return;
    }

    if (form.password.length < 8) {
      toast.error("Minimum 8 characters");
      return;
    }

    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      await resetPassword({
        email: form.email,
        otp: form.otp,
        password: form.password,
      });

      toast.success("Password Updated");

      setStep(4);
    } catch (err) {
      toast.error(
        err?.response?.data?.detail ||
          "Unable to reset password"
      );
    } finally {
      setLoading(false);
    }
  };

  //----------------------------------------

  return (
    <div className="space-y-6">

      {step === 1 && (
        <>
          <Input
            label="Email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="john@example.com"
            icon={<FaEnvelope />}
          />

          <Button
            fullWidth
            loading={loading}
            onClick={handleSendOTP}
          >
            Send OTP
          </Button>
        </>
      )}

      {step === 2 && (
        <>
          <Input
            label="OTP"
            name="otp"
            value={form.otp}
            onChange={handleChange}
            placeholder="Enter OTP"
            icon={<FaKey />}
          />

          <Button
            fullWidth
            loading={loading}
            onClick={handleVerifyOTP}
          >
            Verify OTP
          </Button>
        </>
      )}

      {step === 3 && (
        <>
          <Input
            label="New Password"
            type="password"
            name="password"
            value={form.password}
            onChange={handleChange}
            icon={<FaLock />}
          />

          <Input
            label="Confirm Password"
            type="password"
            name="confirmPassword"
            value={form.confirmPassword}
            onChange={handleChange}
            icon={<FaLock />}
          />

          <Button
            fullWidth
            loading={loading}
            onClick={handleResetPassword}
          >
            Reset Password
          </Button>
        </>
      )}

      {step === 4 && (
        <div className="text-center space-y-5">

          <h2 className="text-3xl font-bold text-green-600">
            Password Updated Successfully
          </h2>

          <p className="text-gray-600">
            You can now login using your new password.
          </p>

          <Button
            fullWidth
            onClick={() => (window.location.href = "/login")}
          >
            Go to Login
          </Button>

        </div>
      )}

    </div>
  );
}