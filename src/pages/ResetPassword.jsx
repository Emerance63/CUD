import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { resetPasswordRequest, forgotPasswordRequest } from "../services/authService";

function ResetPassword() {
  const [form, setForm] = useState({ otp: "", newPassword: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const email = location.state?.email;

  useEffect(() => {
    if (!email) navigate("/forgot-password");
  }, [email]);

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (form.newPassword.length < 6) return setError("Password must be at least 6 characters.");
    if (form.newPassword !== form.confirmPassword) return setError("Passwords do not match.");
    setLoading(true);
    try {
      await resetPasswordRequest(email, form.otp, form.newPassword);
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.response?.data?.error || "Failed to reset password. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setMessage("");
    try {
      await forgotPasswordRequest(email);
      setMessage("A new OTP has been sent to your email.");
    } catch (err) {
      setError(err.response?.data?.error || "Failed to resend OTP.");
    }
  };

  return (
    <main className="mx-auto mt-12 max-w-md px-6">
      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900">Reset password</h2>
        <p className="mt-2 text-sm text-gray-600">
          Enter the OTP sent to <span className="font-semibold">{email}</span> and your new password.
        </p>

        {error && <p className="mt-4 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
        {message && <p className="mt-4 rounded bg-green-50 px-3 py-2 text-sm text-green-700">{message}</p>}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            OTP Code
            <input name="otp" type="text" maxLength={6} value={form.otp}
              onChange={(e) => setForm(f => ({ ...f, otp: e.target.value.replace(/\D/g, "") }))}
              placeholder="6-digit OTP" required
              className="rounded border border-gray-300 px-4 py-2 text-center text-xl tracking-widest font-normal focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            New Password
            <input name="newPassword" type="password" value={form.newPassword} onChange={handleChange} required
              className="rounded border border-gray-300 px-4 py-2 font-normal focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            Confirm New Password
            <input name="confirmPassword" type="password" value={form.confirmPassword} onChange={handleChange} required
              className="rounded border border-gray-300 px-4 py-2 font-normal focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </label>
          <button type="submit" disabled={loading}
            className="rounded bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
            {loading ? "Resetting..." : "Reset Password"}
          </button>
        </form>

        <p className="mt-5 text-sm text-gray-600">
          Didn't receive the OTP?{" "}
          <button onClick={handleResend} className="font-semibold text-blue-600 hover:underline">Resend OTP</button>
        </p>
      </section>
    </main>
  );
}

export default ResetPassword;
