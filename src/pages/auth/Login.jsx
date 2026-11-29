import React, { useState } from "react";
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
    <div className="min-h-screen bg-[#0c0d10] flex items-center justify-center p-4 sm:p-6 lg:p-8 relative overflow-hidden font-sans">
      {/* Warm Gold Ambient Glows */}
      <div className="absolute top-1/4 -left-20 w-[30rem] h-[30rem] bg-[#f3c26b]/10 rounded-full blur-[130px] pointer-events-none"></div>
      <div className="absolute bottom-1/4 -right-20 w-[30rem] h-[30rem] bg-[#f3c26b]/10 rounded-full blur-[130px] pointer-events-none"></div>

      {/* Main Container Card */}
      <div className="w-full max-w-5xl bg-[#16181d] rounded-3xl shadow-2xl border border-[#282c35] overflow-hidden grid grid-cols-1 lg:grid-cols-12 relative z-10">
        
        {/* Left Side: Brand & Showcase */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#1f2229] via-[#16181d] to-[#0f1013] border-b lg:border-b-0 lg:border-r border-[#282c35] p-8 sm:p-12 flex flex-col justify-between text-white relative overflow-hidden">
          {/* Subtle Radial Element */}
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
                Authorized Merchant Portal
              </div>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight text-white">
                SUNSTAR
              </h1>
              <p className="text-slate-300 text-sm mt-3 leading-relaxed">
                Japanese Standard Rechargeable Lighting & Power Solutions.
              </p>
            </div>
          </div>

          <div className="mt-12 space-y-4">
            <div className="p-4 rounded-2xl bg-[#0f1013] border border-[#282c35] flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#f3c26b]/15 text-[#f3c26b] flex items-center justify-center font-bold text-lg">
                ⚡
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-white">Secure Store Control</h4>
                <p className="text-[11px] text-slate-400">Manage products, stock levels, and store categories.</p>
              </div>
            </div>

            <p className="text-xs text-slate-500 text-center">
              © {new Date().getFullYear()} Sunstar Platform. All rights reserved.
            </p>
          </div>
        </div>

        {/* Right Side: Form */}
        <div className="lg:col-span-7 p-8 sm:p-12 flex flex-col justify-center bg-[#16181d]">
          <div className="max-w-md w-full mx-auto">
            <div className="mb-8">
              <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                Welcome Back
              </h2>
              <p className="text-slate-400 text-sm mt-1.5">
                Sign in with your administrator credentials to access your dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Username Input */}
              <div>
                <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">
                  Username
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <HiUser className="text-lg" />
                  </span>
                  <input
                    type="text"
                    required
                    placeholder="e.g. admin"
                    value={userName}
                    onChange={(e) => setUsername(e.target.value)}
                    className="w-full bg-[#0f1013] text-white placeholder-slate-500 rounded-xl border border-[#282c35] pl-10 pr-4 py-3 text-sm focus:border-[#f3c26b] focus:ring-2 focus:ring-[#f3c26b]/20 outline-none transition"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                    Password
                  </label>
                  <a
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      showToast("Default credentials: admin / admin123. Contact administrator for assistance.", "info");
                    }}
                    className="text-xs text-[#f3c26b] hover:text-[#fbe6ba] font-medium transition"
                  >
                    Forgot password?
                  </a>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                    <HiLockClosed className="text-lg" />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-[#0f1013] text-white placeholder-slate-500 rounded-xl border border-[#282c35] pl-10 pr-11 py-3 text-sm focus:border-[#f3c26b] focus:ring-2 focus:ring-[#f3c26b]/20 outline-none transition"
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

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full mt-2 bg-gradient-to-r from-[#fbe6ba] to-[#f3c26b] hover:from-[#f3c26b] hover:to-[#caa043] disabled:opacity-50 text-slate-950 font-black py-3.5 rounded-xl shadow-lg shadow-[#f3c26b]/20 transition duration-200 text-sm tracking-wide cursor-pointer"
              >
                {loading ? "Authenticating..." : "Sign In to Dashboard"}
              </button>

              {/* Portal Security Notice */}
              <div className="text-center pt-4 border-t border-[#282c35] text-xs text-slate-500">
                <span>Internal Staff & Management Access Only</span>
              </div>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Login;
