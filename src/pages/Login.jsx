import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const destination = location.state?.from?.pathname || "/";

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form);
      navigate(destination, { replace: true });
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.message || "Login failed.";
      // if email not verified, redirect to verify-otp
      if (msg.toLowerCase().includes("verif")) {
        navigate("/verify-otp", { state: { email: form.email } });
        return;
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="mx-auto mt-12 max-w-md px-6">
      <section className="rounded-lg border border-gray-200 bg-white p-6 shadow-sm">
        <h2 className="text-2xl font-bold text-gray-900">Welcome back</h2>
        <p className="mt-2 text-sm text-gray-600">Sign in to manage your stories.</p>

        {error && <p className="mt-4 rounded bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            Email
            <input name="email" type="email" value={form.email} onChange={handleChange} required
              className="rounded border border-gray-300 px-4 py-2 font-normal focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </label>
          <label className="flex flex-col gap-1 text-sm font-medium text-gray-700">
            Password
            <input name="password" type="password" value={form.password} onChange={handleChange} required
              className="rounded border border-gray-300 px-4 py-2 font-normal focus:outline-none focus:ring-2 focus:ring-blue-400" />
          </label>
          <div className="text-right">
            <Link to="/forgot-password" className="text-sm text-blue-600 hover:underline">Forgot password?</Link>
          </div>
          <button type="submit" disabled={loading}
            className="rounded bg-blue-600 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50">
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-5 text-sm text-gray-600">
          New here?{" "}
          <Link to="/register" className="font-semibold text-blue-600 hover:underline">Create an account</Link>
        </p>
      </section>
    </main>
  );
}

export default Login;
