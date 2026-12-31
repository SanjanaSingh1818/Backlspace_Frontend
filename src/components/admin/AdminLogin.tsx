import { apiBaseUrl } from "../../lib/apiBase";
import { setAdminToken } from "../../lib/adminAuth";
import { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Check, Loader2, Delete } from "lucide-react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import loginArtwork from "../../assets/elegant corridor.jpeg";

type AdminLoginProps = {
  onLoginSuccess?: () => void;
};

export default function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [sendingReset, setSendingReset] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setNotice("");

    try {
      const res = await axios.post(`${apiBaseUrl}/api/admin/login`, {
        email,
        password,
      });

      if (res.data.success && res.data.token) {
        setAdminToken(res.data.token, remember);
        // Flip the parent into its authenticated state BEFORE navigating.
        // /admin and /admin/dashboard render the same component, so the route
        // change alone does not remount it.
        onLoginSuccess?.();
        navigate("/admin/dashboard", { replace: true });
      } else {
        setError(res.data.message || "Invalid credentials");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Login failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleForgotPassword = async () => {
    setError("");
    setNotice("");

    if (!email.trim()) {
      setError("Enter your email address first, then tap Forgot password.");
      return;
    }

    setSendingReset(true);
    try {
      await axios.post(`${apiBaseUrl}/api/admin/forgot-password`, { email });
      // The API always answers the same way, so no account can be probed.
      setNotice("If that account exists, a reset link is on its way.");
    } catch {
      setNotice("If that account exists, a reset link is on its way.");
    } finally {
      setSendingReset(false);
    }
  };

  const fieldClass =
    "w-full border-0 border-b border-gray-300 bg-transparent px-0 py-2 text-[15px] text-gray-900 outline-none transition-colors placeholder:text-gray-300 focus:border-[#F66A13]";

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F3F4F6] px-4 py-10 pt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full max-w-5xl rounded-[28px] bg-white p-3 shadow-[0_24px_70px_-24px_rgba(0,0,0,0.3)] ring-1 ring-black/5"
      >
        <div className="grid md:grid-cols-2">
          {/* Artwork panel */}
          <div className="relative hidden overflow-hidden rounded-[20px] md:block">
            <img
              src={loginArtwork}
              alt="Inside the Backspace coworking space"
              className="h-full w-full object-cover"
              loading="eager"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-[#F66A13]/25" />

            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <p className="text-2xl font-bold leading-snug">
                Work better.
                <br />
                Think bigger.
              </p>
              <p className="mt-2 text-sm text-white/75">
                Noida &middot; Connaught Place, New Delhi
              </p>
            </div>
          </div>

          {/* Form panel */}
          <div className="flex flex-col justify-center px-2 py-10 sm:px-10 md:px-12">
            {/* Brand */}
            <div className="mb-8 flex items-center justify-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-gray-900">
                <Delete className="h-4 w-4 text-white" aria-hidden="true" />
              </span>
              <span className="text-sm font-semibold tracking-tight text-gray-900">
                Back<span className="text-[#F66A13]">space</span>
              </span>
            </div>

            <div className="mb-8 text-center">
              <h1 className="text-[32px] font-bold leading-tight tracking-tight text-gray-900 sm:text-[38px]">
                Welcome Back!
              </h1>
              <p className="mt-2 text-sm text-gray-400">Enter your details below</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              {/* Email */}
              <div>
                <label
                  htmlFor="admin-email"
                  className="mb-1 block text-xs font-medium text-gray-400"
                >
                  Email
                </label>
                <input
                  id="admin-email"
                  type="email"
                  autoComplete="username"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={fieldClass}
                  placeholder="admin@backspacecoworking.com"
                />
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="admin-password"
                  className="mb-1 block text-xs font-medium text-gray-400"
                >
                  Password
                </label>
                <div className="relative">
                  <input
                    id="admin-password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className={`${fieldClass} pr-9`}
                    placeholder={"\u2022".repeat(8)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((previous) => !previous)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-0 top-1/2 -translate-y-1/2 p-1 text-gray-400 transition-colors hover:text-gray-600"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Remember / Forgot */}
              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setRemember((previous) => !previous)}
                  className="flex items-center gap-2 text-gray-600 transition-colors hover:text-gray-900"
                >
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 items-center justify-center rounded border transition-all ${
                      remember
                        ? "border-[#F66A13] bg-[#F66A13] text-white"
                        : "border-gray-300 bg-white"
                    }`}
                  >
                    {remember && <Check className="h-3 w-3" strokeWidth={3} />}
                  </span>
                  <span role="checkbox" aria-checked={remember} tabIndex={-1}>
                    Remember me
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleForgotPassword}
                  disabled={sendingReset}
                  className="text-gray-400 transition-colors hover:text-[#F66A13] disabled:opacity-50"
                >
                  {sendingReset ? "Sending..." : "Forgot password?"}
                </button>
              </div>

              {error && (
                <p className="rounded-lg bg-red-50 px-3 py-2 text-xs text-red-600">
                  {error}
                </p>
              )}

              {notice && (
                <p className="rounded-lg bg-green-50 px-3 py-2 text-xs text-green-700">
                  {notice}
                </p>
              )}

              {/* Primary action */}
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gray-900 to-[#F66A13] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#F66A13]/20 transition-all duration-300 hover:shadow-xl hover:shadow-[#F66A13]/30 disabled:opacity-60"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {loading ? "Signing in..." : "Log in"}
              </button>

              {/* Secondary action */}
              <Link
                to="/"
                className="flex w-full items-center justify-center rounded-full bg-gray-100 py-3.5 text-sm font-semibold text-gray-700 transition-colors hover:bg-gray-200"
              >
                Back to website
              </Link>

              <p className="pt-1 text-center text-xs text-gray-400">
                Don&rsquo;t have an account?{" "}
                <Link
                  to="/admin-signup"
                  className="font-semibold text-gray-900 transition-colors hover:text-[#F66A13]"
                >
                  Sign Up
                </Link>
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
