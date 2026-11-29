import React, { useState } from "react";
import { motion } from "framer-motion";
import { HiEye, HiEyeOff, HiLockClosed, HiUser, HiArrowLeft } from "react-icons/hi";
import { Link } from "react-router-dom";
import useLogin from "../../hooks/useLogin";
import showToast from "../../utils/toast";
import sunstarLogo from "../../assets/SunStarLogo.png";

const Login = () => {
  const [userName, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const { login, loading } = useLogin();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!userName.trim() || !password.trim()) {
      showToast("Please enter your username and password", "error");
      return;
    }

    try {
      const res = await login({ userName, password });
      if (res.success) {
        showToast("Welcome back to Sunstar!", "success");
      } else {
        showToast(res?.data?.error || "Invalid username or password", "error");
      }
    } catch (err) {
      console.error(err);
      showToast("Login failed. Please try again.", "error");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden font-sans">
      {/* Background Glow Accents */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none"></div>

      {/* Main Card */}
      <div className="w-full max-w-5xl bg-slate-900/90 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-800/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
        
        {/* Left Side: Brand & Showcase */}
        <div className="lg:col-span-5 bg-gradient-to-br from-blue-700 via-indigo-800 to-slate-900 p-8 sm:p-12 flex flex-col justify-between text-white relative overflow-hidden">
          {/* Subtle Graphic Element */}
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
                Authorized Access
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                SUNSTAR
              </h1>
              <p className="text-blue-100/90 text-sm mt-3 leading-relaxed">
                Rechargeable Lighting, Power & Appliances Engineered with Precision.
              </p>
            </div>
          </div>

          <div className="mt-12 space-y-4">
            <div className="p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-500/30 flex items-center justify-center text-blue-300 font-bold">
                ⚡
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">Direct Catalog Access</h4>
                <p className="text-[11px] text-blue-100/80">Manage products, inventory, and storefront assets.</p>
              </div>
            </div>

            <p className="text-xs text-blue-200/60 text-center">
              © {new Date().getFullYear()} Sunstar Japan Standard. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-slate-900">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Welcome Back
              </h2>
              <p className="text-slate-400 text-sm mt-1.5">
                Sign in to access your Sunstar account and dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Username Input */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Username
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                    <HiUser className="text-lg" />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="Enter your username"
                    value={userName}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-slate-800/80 text-white placeholder-slate-500 rounded-xl border border-slate-700/80 pl-10 pr-4 py-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                    Password
                  </label>
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast("Please contact your system admin to reset credentials.", "info");
                    }}
                    className="text-xs text-blue-400 hover:text-blue-300 font-medium transition"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-500">
                    <HiLockClosed className="text-lg" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-slate-800/80 text-white placeholder-slate-500 rounded-xl border border-slate-700/80 pl-10 pr-11 py-3 text-sm focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition"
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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-50 text-white font-semibold py-3.5 rounded-xl shadow-lg shadow-blue-600/30 transition duration-200 text-sm tracking-wide"
              >
                {loading ? "Authenticating..." : "Sign In"}
              </button>

              {/* Register Redirect */}
              <div className="text-center pt-4 border-t border-slate-800 text-sm text-slate-400">
                Need a new account?{" "}
                <Link
                  to="/register"
                  className="text-blue-400 hover:text-blue-300 font-semibold transition"
                >
                  Create Account
                </Link>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
