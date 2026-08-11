import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/auth";
import { Lock, Mail, User } from "lucide-react";

const inputClass =
  "w-full border border-slate-300 rounded-xl pl-12 pr-4 py-3.5 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400 transition";

const Register = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await registerUser(formData);
      navigate("/login");
    } catch (err) {
      console.error(err.response?.data || err.message);
      const data = err.response?.data;
      const firstFieldError = data && typeof data === "object" ? Object.values(data)[0] : null;
      const detail = Array.isArray(firstFieldError) ? firstFieldError[0] : firstFieldError;
      setError(detail || "Registration failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
      <div className="w-full max-w-md">

        <div className="text-center mb-6">
          <div className="inline-flex w-14 h-14 rounded-xl bg-blue-950 items-center justify-center text-2xl mb-3">
            🛢️
          </div>
          <h1 className="font-heading text-xl font-semibold text-slate-900">GOYAL POLYMER</h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-xl border border-slate-200 rounded-3xl p-8 w-full"
        >
          <h2 className="text-2xl font-bold text-center text-slate-900">
            Create an Account
          </h2>
          <p className="text-center text-slate-500 mt-2 mb-8">
            Register to request quotes and track your orders
          </p>

          <div className="relative mb-4">
            <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              name="username"
              placeholder="Username"
              value={formData.username}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="relative mb-4">
            <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          <div className="relative mb-6">
            <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className={inputClass}
              required
            />
          </div>

          {error && (
            <p className="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3.5 rounded-xl font-semibold transition shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 focus-visible:ring-offset-2 disabled:opacity-60"
          >
            {submitting ? "Creating account..." : "Register"}
          </button>

          <p className="text-center text-slate-500 mt-6">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-900 font-semibold hover:text-orange-600 transition">
              Login
            </Link>
          </p>
        </form>

      </div>
    </div>
  );
};

export default Register;
