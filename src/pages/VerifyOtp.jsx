import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { verifyOtpRequest, sendOtpRequest } from "../services/authService";

function VerifyOtp() {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const [expired, setExpired] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email;

  useEffect(() => {
    if (!email) navigate("/register");
  }, [email]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (otp.length !== 6) {
      setError("Please enter a valid 6-digit OTP.");
      return;
    }

    setLoading(true);
    try {
      await verifyOtpRequest(email, otp);
      navigate("/login", { replace: true });
    } catch (err) {
      console.error("OTP verify error:", err.response?.data);
      const msg = err.response?.data?.message || err.response?.data?.error || "Invalid OTP. Please try again.";
      const isExpired = msg.toLowerCase().includes("expir");
      setExpired(isExpired);
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setMessage("");
    setOtp("");
    setExpired(false);
    setResending(true);
    try {
      await sendOtpRequest(email);
      setMessage("A new OTP has been sent to your email.");
    } catch (err) {
      const msg = err.response?.data?.message || err.response?.data?.error || "Failed to resend OTP.";
      setError(msg);
    } finally {
      setResending(false);
    }
  };

  return (
    <main className="mx-auto mt-12 max-w-md px-6">
      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900">Verify your email</h2>
        <p className="mt-2 text-sm text-gray-600">
          We sent a 6-digit OTP to <span className="font-semibold">{email}</span>. Enter it below to activate your account.
        </p>

        {error && (
          <div className="mt-4 rounded bg-red-50 px-3 py-2 text-sm text-red-700">
            <p>{error}</p>
            {expired && (
              <button
                onClick={handleResend}
                disabled={resending}
                className="mt-2 font-semibold underline disabled:opacity-50"
              >
                {resending ? "Sending..." : "Click here to resend a new OTP"}
              </button>
            )}
          </div>
        )}
        {message && (
          <p className="mt-4 rounded bg-green-50 px-3 py-2 text-sm text-green-700">{message}</p>
        )}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            OTP Code
            <input
              type="text"
              maxLength={6}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
              placeholder="Enter 6-digit OTP"
              required
              className="rounded border border-gray-300 px-4 py-2 text-center text-xl tracking-widest font-normal focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
          </label>

          <button
            type="submit"
            disabled={loading || expired}
            className="rounded bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Verifying..." : "Verify OTP"}
          </button>
        </form>

        <p className="mt-5 text-sm text-gray-600">
          Didn't receive the code?{" "}
          <button
            onClick={handleResend}
            disabled={resending}
            className="font-semibold text-blue-600 hover:underline disabled:opacity-50"
          >
            {resending ? "Sending..." : "Resend OTP"}
          </button>
        </p>
      </section>
    </main>
  );
}

export default VerifyOtp;
