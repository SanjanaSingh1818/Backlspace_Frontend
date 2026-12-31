import { apiBaseUrl } from "../../lib/apiBase";
import { useEffect, useMemo, useState } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Lock, Mail } from "lucide-react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

type AdminLoginProps = {
  onLoginSuccess?: () => void;
};

export default function AdminLogin({ onLoginSuccess }: AdminLoginProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Parallax animation
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [viewport, setViewport] = useState({ width: 1920, height: 1080 });
  const rotateX = useTransform(mouseY, [0, viewport.height], [10, -10]);
  const rotateY = useTransform(mouseX, [0, viewport.width], [-10, 10]);

  useEffect(() => {
    const readViewport = () =>
      setViewport({ width: window.innerWidth, height: window.innerHeight });

    readViewport();

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", readViewport);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", readViewport);
    };
  }, [mouseX, mouseY]);

  // Fixed once per mount - previously these were re-randomised on every
  // keystroke, so the background shapes jumped around while typing.
  const shapes = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        top: `${(i * 37) % 95}%`,
        left: `${(i * 53) % 95}%`,
        duration: 8 + ((i * 7) % 5),
      })),
    []
  );

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await axios.post(`${apiBaseUrl}/api/admin/login`, {
        email,
        password,
      });

      if (res.data.success && res.data.token) {
        localStorage.setItem("adminToken", res.data.token);
        // Flip the parent into its authenticated state BEFORE navigating.
        // /admin and /admin/dashboard render the same component, so the route
        // change alone does not remount it - without this the dashboard only
        // appeared after a manual refresh.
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

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 pt-28 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* Animated background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-red-900/10 via-red-700/10 to-transparent"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      {/* Floating geometric shapes */}
      {shapes.map((shape, i) => (
        <motion.div
          key={i}
          aria-hidden="true"
          className="absolute w-14 h-14 border border-red-600/30 rounded-xl"
          style={{
            top: shape.top,
            left: shape.left,
            rotateX,
            rotateY,
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 360],
            opacity: [0.4, 0.9, 0.4],
          }}
          transition={{
            duration: shape.duration,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Compact Glassmorphism Form */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-xs bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6"
      >
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#F66A13] to-[#F66A13] rounded-full mb-3 shadow-md">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white mb-1">Admin Login</h2>
          <p className="text-gray-400 text-xs">Backspace Dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-3">
          {/* Email */}
          <div>
            <label htmlFor="admin-email" className="block text-xs font-semibold text-gray-300 mb-1">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                id="admin-email"
                type="email"
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-8 pr-2 py-1.5 bg-white/10 text-white placeholder-gray-400 border border-gray-600 rounded-md focus:ring-1 focus:ring-[#f66a13] text-xs"
                placeholder="admin@backspace.co.in"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label htmlFor="admin-password" className="block text-xs font-semibold text-gray-300 mb-1">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                id="admin-password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-8 pr-2 py-1.5 bg-white/10 text-white placeholder-gray-400 border border-gray-600 rounded-md focus:ring-1 focus:ring-[#f66a13] text-xs"
                placeholder="********"
              />
            </div>
          </div>

          {error && <p className="text-[#F66A13] text-xs">{error}</p>}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            className="w-full bg-gradient-to-r from-[#F66A13] to-[#F66A13] hover:from-[#F66A13] hover:to-[#EC6009] text-white font-semibold py-1.5 rounded-md transition-all duration-300 text-xs shadow-md hover:shadow-red-500/20 disabled:opacity-50"
          >
            {loading ? "Signing in..." : "Sign In"}
          </motion.button>

          <p className="text-center text-[10px] text-gray-400 mt-2">
            Don&rsquo;t have an account?{" "}
            <Link to="/admin-signup" className="text-[#F8833A] hover:text-[#F66A13] font-medium">
              Sign Up
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
