import React, { useState } from "react";
import { HiEye, HiEyeOff, HiLockClosed, HiUser, HiPhone, HiBadgeCheck, HiArrowLeft } from "react-icons/hi";
import { Link, useNavigate } from "react-router-dom";
import useRegistration from "../../hooks/useRegistration";
import showToast from "../../utils/toast";
import sunstarLogo from "../../assets/SunStarLogo.png";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { register, loading, error } = useRegistration();

  const [formData, setFormData] = useState({
    name: "",
    userName: "",
    password: "",
    contact: "",
    role: "ADMIN",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.userName.trim() || !formData.password.trim()) {
      showToast("Please fill in all required fields", "error");
      return;
    }

    const res = await register(formData);
    if (res?.success) {
      showToast("Account created successfully! Please sign in.", "success");
      navigate("/login");
    } else {
      showToast(res?.data?.message || error || "Registration failed", "error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden font-sans">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Card */}
      <div className="w-full max-w-5xl bg-slate-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-800/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
        
        {/* Left Side: Brand & Benefits */}
        <div className="lg:col-span-5 bg-gradient-to-br from-indigo-800 via-blue-800 to-slate-900 p-8 sm:p-12 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>

          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-200 hover:text-white transition group"
            >
              <HiArrowLeft className="group-hover:-translate-x-1 transition duration-200" /> Back to Store
            </Link>

            <div className="mt-8">
              <img
                src={sunstarLogo}
                alt="Sunstar Logo"
                className="w-16 h-16 object-contain mb-4 drop-shadow-lg"
              />
              <div className="inline-block bg-white/10 backdrop-blur-md border border-white/15 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase mb-4 text-blue-200">
                Join Sunstar
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Create Account
              </h1>
              <p className="text-blue-100/90 text-sm mt-3 leading-relaxed">
                Set up merchant, moderator, or administration credentials for the store.
              </p>
            </div>
          </div>

          <div className="mt-12 space-y-3">
            <div className="flex items-center gap-3 text-xs text-blue-100">
              <HiBadgeCheck className="text-blue-400 text-lg shrink-0" />
              <span>Full inventory & product catalog control</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-blue-100">
              <HiBadgeCheck className="text-blue-400 text-lg shrink-0" />
              <span>Role-based access security</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-blue-100">
              <HiBadgeCheck className="text-blue-400 text-lg shrink-0" />
              <span>Direct management of Sunstar categories</span>
            </div>

            <p className="text-xs text-blue-200/50 pt-4">
              © {new Date().getFullYear()} Sunstar Platform.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-slate-900">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Account Details
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Enter your profile information to proceed.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                    <HiUser className="text-lg" />
                  </span>
                  <input
                    type="text"
                    required
                    name="name"
                    placeholder="e.g. Tanvir Ahmed"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-slate-800/80 text-white placeholder-slate-500 rounded-xl border border-slate-700/80 pl-10 pr-4 py-2.5 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition"
                  />
                </div>
              </div>

              {/* Username & Role Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Username *
                  </label>
                  <input
                    type="text"
                    required
                    name="userName"
                    placeholder="e.g. admin"
                    value={formData.userName}
                    onChange={handleChange}
                    className="w-full bg-slate-800/80 text-white placeholder-slate-500 rounded-xl border border-slate-700/80 px-4 py-2.5 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                    Role
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full bg-slate-800/80 text-white rounded-xl border border-slate-700/80 px-3 py-2.5 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition cursor-pointer"
                  >
                    <option value="ADMIN" className="bg-slate-900">ADMIN</option>
                    <option value="MODERATOR" className="bg-slate-900">MODERATOR</option>
                    <option value="REPORTER" className="bg-slate-900">REPORTER</option>
                  </select>
                </div>
              </div>

              {/* Contact Number */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Contact Number
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                    <HiPhone className="text-lg" />
                  </span>
                  <input
                    type="text"
                    name="contact"
                    placeholder="e.g. +880 18XXXXXXXX"
                    value={formData.contact}
                    onChange={handleChange}
                    className="w-full bg-slate-800/80 text-white placeholder-slate-500 rounded-xl border border-slate-700/80 pl-10 pr-4 py-2.5 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1.5">
                  Password *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                    <HiLockClosed className="text-lg" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    name="password"
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-slate-800/80 text-white placeholder-slate-500 rounded-xl border border-slate-700/80 pl-10 pr-11 py-2.5 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-500 hover:text-slate-300 transition"
                  >
                    {showPassword ? <HiEyeOff className="text-lg" /> : <HiEye className="text-lg" />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-600/30 transition duration-200 text-sm tracking-wide"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              {/* Login Link */}
              <div className="text-center pt-3 border-t border-slate-800 text-sm text-slate-400">
                Already registered?{" "}
                <Link
                  to="/login"
                  className="text-blue-400 hover:text-blue-300 font-semibold transition"
                >
                  Sign In
                </Link>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;
