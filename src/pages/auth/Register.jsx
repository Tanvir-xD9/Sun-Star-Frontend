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
    <div className="min-h-screen bg-[#0c0d10] flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden font-sans">
      {/* Warm Gold Ambient Glows */}
      <div className="absolute top-1/4 -right-20 w-[30rem] h-[30rem] bg-[#f3c26b]/10 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -left-20 w-[30rem] h-[30rem] bg-[#f3c26b]/10 rounded-full blur-[130px] pointer-events-none"></div>

      {/* Main Container Card */}
      <div className="w-full max-w-5xl bg-[#16181d] rounded-3xl shadow-2xl border border-[#282c35] overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
        
        {/* Left Side: Brand & Benefits */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#1f2229] via-[#16181d] to-[#0f1013] border-b lg:border-b-0 lg:border-r border-[#282c35] p-8 sm:p-12 flex flex-col justify-between text-white relative overflow-hidden">
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-[#f3c26b]/10 rounded-full blur-2xl pointer-events-none"></div>

          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 hover:text-[#f3c26b] transition group"
            >
              <HiArrowLeft className="group-hover:-translate-x-1 transition duration-200" /> Back to Store
            </Link>

            <div className="mt-8">
              <img
                src={sunstarLogo}
                alt="Sunstar Logo"
                className="w-16 h-16 object-contain mb-4 drop-shadow-lg"
              />
              <div className="inline-block bg-[#f3c26b]/10 border border-[#f3c26b]/25 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase mb-4 text-[#f3c26b]">
                Authorized Onboarding
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight text-white">
                Create Account
              </h1>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                Set up merchant, moderator, or administration credentials for the store.
              </p>
            </div>
          </div>

          <div className="mt-12 space-y-3">
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <HiBadgeCheck className="text-[#f3c26b] text-lg shrink-0" />
              <span>Full inventory & product catalog control</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <HiBadgeCheck className="text-[#f3c26b] text-lg shrink-0" />
              <span>Role-based access security</span>
            </div>
            <div className="flex items-center gap-3 text-xs text-slate-300">
              <HiBadgeCheck className="text-[#f3c26b] text-lg shrink-0" />
              <span>Direct management of Sunstar categories</span>
            </div>

            <p className="text-xs text-slate-500 pt-4">
              © {new Date().getFullYear()} Sunstar Platform. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-[#16181d]">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Account Details
              </h2>
              <p className="text-slate-400 text-sm mt-1">
                Enter your profile information to proceed.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Full Name *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <HiUser className="text-lg" />
                  </span>
                  <input
                    type="text"
                    required
                    name="name"
                    placeholder="e.g. Tanvir Ahmed"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-[#0f1013] text-white placeholder-slate-500 rounded-xl border border-[#282c35] pl-10 pr-4 py-2.5 text-sm focus:border-[#f3c26b] focus:ring-2 focus:ring-[#f3c26b]/20 outline-none transition"
                  />
                </div>
              </div>

              {/* Username & Role Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                    Username *
                  </label>
                  <input
                    type="text"
                    required
                    name="userName"
                    placeholder="e.g. admin"
                    value={formData.userName}
                    onChange={handleChange}
                    className="w-full bg-[#0f1013] text-white placeholder-slate-500 rounded-xl border border-[#282c35] px-4 py-2.5 text-sm focus:border-[#f3c26b] focus:ring-2 focus:ring-[#f3c26b]/20 outline-none transition"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                    Role
                  </label>
                  <select
                    name="role"
                    value={formData.role}
                    onChange={handleChange}
                    className="w-full bg-[#0f1013] text-white rounded-xl border border-[#282c35] px-3 py-2.5 text-sm focus:border-[#f3c26b] focus:ring-2 focus:ring-[#f3c26b]/20 outline-none transition cursor-pointer"
                  >
                    <option value="ADMIN" className="bg-[#16181d]">ADMIN</option>
                    <option value="MODERATOR" className="bg-[#16181d]">MODERATOR</option>
                    <option value="REPORTER" className="bg-[#16181d]">REPORTER</option>
                  </select>
                </div>
              </div>

              {/* Contact Number */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Contact Number
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <HiPhone className="text-lg" />
                  </span>
                  <input
                    type="text"
                    name="contact"
                    placeholder="e.g. +880 18XXXXXXXX"
                    value={formData.contact}
                    onChange={handleChange}
                    className="w-full bg-[#0f1013] text-white placeholder-slate-500 rounded-xl border border-[#282c35] pl-10 pr-4 py-2.5 text-sm focus:border-[#f3c26b] focus:ring-2 focus:ring-[#f3c26b]/20 outline-none transition"
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-1.5">
                  Password *
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <HiLockClosed className="text-lg" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    name="password"
                    placeholder="Create a strong password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full bg-[#0f1013] text-white placeholder-slate-500 rounded-xl border border-[#282c35] pl-10 pr-11 py-2.5 text-sm focus:border-[#f3c26b] focus:ring-2 focus:ring-[#f3c26b]/20 outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-white transition"
                  >
                    {showPassword ? <HiEyeOff className="text-lg" /> : <HiEye className="text-lg" />}
                  </button>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-3 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] disabled:opacity-50 text-slate-950 font-black py-3.5 rounded-xl shadow-lg shadow-[#f3c26b]/20 transition duration-200 text-sm tracking-wide cursor-pointer"
              >
                {loading ? "Creating Account..." : "Create Account"}
              </button>

              {/* Login Link */}
              <div className="text-center pt-3 border-t border-[#282c35] text-sm text-slate-400">
                Already registered?{" "}
                <Link
                  to="/login"
                  className="text-[#f3c26b] hover:text-[#fbe6ba] font-bold transition"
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
