"use client";

import { useState } from "react";

export default function LoginPage() {
  const [emailOrMobile, setEmailOrMobile] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate login
    setTimeout(() => setIsLoading(false), 1500);
    console.log("Login:", { emailOrMobile, rememberMe });
  };

  const handleGoogleLogin = () => {
    console.log("Continue with Google");
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 py-12 overflow-hidden">
      {/* ── Decorative blobs ── */}
      <div
        className="blob"
        style={{
          width: 450,
          height: 450,
          background: "radial-gradient(circle, #818cf8 0%, #6366f1 100%)",
          top: "-12%",
          left: "-10%",
        }}
      />
      <div
        className="blob"
        style={{
          width: 380,
          height: 380,
          background: "radial-gradient(circle, #22d3ee 0%, #0891b2 100%)",
          bottom: "-8%",
          right: "-6%",
          animationDelay: "-7s",
        }}
      />
      <div
        className="blob"
        style={{
          width: 220,
          height: 220,
          background: "radial-gradient(circle, #c084fc 0%, #a855f7 100%)",
          top: "40%",
          right: "10%",
          opacity: 0.18,
          animationDelay: "-13s",
        }}
      />

      {/* ── Login card ── */}
      <div className="login-card animate-fade-in-up relative z-10 w-full max-w-[420px] px-8 py-10 sm:px-10 sm:py-12">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <div className="logo-container">
            {/* Pearl icon */}
            <svg width="40" height="40" viewBox="0 0 48 48" fill="none">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#06b6d4" />
                  <stop offset="100%" stopColor="#6366f1" />
                </linearGradient>
              </defs>
              <circle cx="24" cy="24" r="18" stroke="url(#logoGrad)" strokeWidth="3" fill="none" />
              <circle cx="24" cy="24" r="8" fill="url(#logoGrad)" opacity="0.8" />
              <circle cx="20" cy="20" r="3" fill="white" opacity="0.7" />
            </svg>
            <span className="text-xs font-semibold text-gray-400 mt-1.5 tracking-wide">
              PEARLTHOUGHT
            </span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-[1.65rem] font-bold text-gray-900 tracking-tight mb-1">
          Login
        </h1>
        <p className="text-sm text-gray-400 mb-7">
          Welcome back! Please enter your details.
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Mobile / Email */}
          <div>
            <label
              htmlFor="emailOrMobile"
              className="block text-[0.82rem] font-semibold text-gray-600 mb-2 tracking-wide uppercase"
            >
              Mobile / Email
            </label>
            <div className="input-wrapper">
              {/* Mail icon */}
              <span className="input-icon">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
              </span>
              <input
                id="emailOrMobile"
                type="text"
                autoComplete="email"
                required
                placeholder="Login with Mobile or Email"
                value={emailOrMobile}
                onChange={(e) => setEmailOrMobile(e.target.value)}
                className="input-field"
              />
            </div>
          </div>

          {/* Remember Me + Forgot Password */}
          <div className="flex items-center justify-between pt-1">
            <label className="checkbox-wrap">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              <span className="text-sm text-gray-600">Remember Me</span>
            </label>
            <a href="#" className="link-forgot">
              Forgot Password
            </a>
          </div>

          {/* Login button */}
          <button
            type="submit"
            className="btn-login"
            disabled={isLoading}
            style={{ opacity: isLoading ? 0.7 : 1 }}
          >
            {isLoading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="12" r="10" stroke="white" strokeWidth="3" opacity="0.3" />
                  <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round" />
                </svg>
                Logging in...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                {/* Login arrow icon */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                  <polyline points="10 17 15 12 10 7" />
                  <line x1="15" y1="12" x2="3" y2="12" />
                </svg>
                Login
              </span>
            )}
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-7">
          <div className="divider-line" />
          <span className="text-xs text-gray-400 font-medium whitespace-nowrap">
            Or login With
          </span>
          <div className="divider-line" />
        </div>

        {/* Google button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          className="google-btn"
        >
          {/* Full-color Google "G" logo */}
          <svg width="20" height="20" viewBox="0 0 48 48">
            <path fill="#FFC107" d="M43.611 20.083H42V20H24v8h11.303c-1.649 4.657-6.08 8-11.303 8-6.627 0-12-5.373-12-12s5.373-12 12-12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 12.955 4 4 12.955 4 24s8.955 20 20 20 20-8.955 20-20c0-1.341-.138-2.65-.389-3.917z" />
            <path fill="#FF3D00" d="M6.306 14.691l6.571 4.819C14.655 15.108 18.961 12 24 12c3.059 0 5.842 1.154 7.961 3.039l5.657-5.657C34.046 6.053 29.268 4 24 4 16.318 4 9.656 8.337 6.306 14.691z" />
            <path fill="#4CAF50" d="M24 44c5.166 0 9.86-1.977 13.409-5.192l-6.19-5.238A11.91 11.91 0 0 1 24 36c-5.202 0-9.619-3.317-11.283-7.946l-6.522 5.025C9.505 39.556 16.227 44 24 44z" />
            <path fill="#1976D2" d="M43.611 20.083H42V20H24v8h11.303a12.04 12.04 0 0 1-4.087 5.571l.003-.002 6.19 5.238C36.971 39.205 44 34 44 24c0-1.341-.138-2.65-.389-3.917z" />
          </svg>
          <span>Continue with Google</span>
        </button>

        {/* Sign Up */}
        <p className="text-center text-sm text-gray-400 mt-8">
          Don&apos;t have an account?{" "}
          <a
            href="#"
            className="font-bold text-cyan-500 hover:text-cyan-600 transition-colors relative"
          >
            Sign Up
          </a>
        </p>
      </div>
    </div>
  );
}
