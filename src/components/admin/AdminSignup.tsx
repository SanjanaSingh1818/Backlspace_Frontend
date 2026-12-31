import { apiBaseUrl } from "../../lib/apiBase";
import { useState, useEffect } from "react";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Lock, Mail } from "lucide-react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

// Fixed positions - randomising these inside render made the shapes jump
// around on every keystroke.
const SHAPES = Array.from({ length: 10 }, (_, i) => ({
  top: `${(i * 37) % 95}%`,
  left: `${(i * 53) % 95}%`,
}));

export default function AdminSignup() {
  const [email, setEmail] = useState("");
  const [secretKey, setSecretKey] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const ADMIN_SECRET = "Sanju1";

  // ✅ Mouse-based parallax motion
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [0, window.innerHeight], [10, -10]);
  const rotateY = useTransform(mouseX, [0, window.innerWidth], [-10, 10]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (secretKey !== ADMIN_SECRET) {
      setError("❌ Invalid secret key! Unauthorized access.");
      return;
    }
    if (password !== confirmPassword) {
      setError("❌ Passwords do not match!");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${apiBaseUrl}/api/admin/register`, {
        email,
        password,
        secretKey,
      });

      if (res.data.success) {
        setMessage("✅ Admin registered successfully!");
        setTimeout(() => navigate("/admin"), 1500);
      } else {
        setError(res.data.message || "Signup failed. Please try again.");
      }
    } catch (err: any) {
      setError(err.response?.data?.message || "Error registering admin.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center px-4 pt-28 overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white">
      {/* 🔹 Animated background gradient */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-red-900/10 via-red-700/10 to-transparent"
        animate={{
          backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      />

      {/* 🔹 Floating geometric shapes with parallax motion */}
      {SHAPES.map((shape, i) => (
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
            duration: 8 + Math.random() * 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* 🔹 Compact Glassmorphism Form Card */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-xs bg-white/10 backdrop-blur-md border border-white/20 rounded-xl shadow-xl p-6"
      >
        <div className="text-center mb-4">
          <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#f77423] to-[#f66a13] rounded-full mb-3 shadow-md">
            <Lock className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-xl font-bold text-white mb-1">Admin Sign Up</h2>
          <p className="text-gray-400 text-xs">Backspace Dashboard</p>
        </div>

        <form onSubmit={handleSignup} className="space-y-3">
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Email
            </label>
            <div className="relative">
              <Mail className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-8 pr-2 py-1.5 bg-white/10 text-white placeholder-gray-400 border border-gray-600 rounded-md focus:ring-1 focus:ring-[#f66a13] focus:border-transparent text-xs"
                placeholder="admin@backspace.co.in"
              />
            </div>
          </div>

          {/* Secret Key */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Secret Key
            </label>
            <input
              type="text"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              required
              className="w-full px-2 py-1.5 bg-white/10 text-white placeholder-gray-400 border border-gray-600 rounded-md focus:ring-1 focus:ring-[#f66a13] text-xs"
              placeholder="Enter admin key"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-2 py-1.5 bg-white/10 text-white placeholder-gray-400 border border-gray-600 rounded-md focus:ring-1 focus:ring-[#f66a13] text-xs"
              placeholder="••••••••"
            />
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-gray-300 mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
              className="w-full px-2 py-1.5 bg-white/10 text-white placeholder-gray-400 border border-gray-600 rounded-md focus:ring-1 focus:ring-red-500 text-xs"
              placeholder="Re-enter password"
            />
          </div>

          {error && <p className="text-[#F66A13] text-xs">{error}</p>}
          {message && <p className="text-green-400 text-xs">{message}</p>}

          <motion.button
            type="submit"
            disabled={loading}
            whileHover={{ scale: 1.05 }}
            className="w-full bg-gradient-to-r from-[#f77423] to-[#F66A13] hover:from-[#F66A13] hover:to-[#EC6009] text-white font-semibold py-1.5 rounded-md transition-all duration-300 text-xs shadow-md hover:shadow-red-500/20 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Sign Up"}
          </motion.button>

          <p className="text-center text-[10px] text-gray-400 mt-2">
            Already an admin?{" "}
            <Link to="/admin" className="text-[#F8833A] hover:text-[#F66A13] font-medium">
              Sign In
            </Link>
          </p>
        </form>
      </motion.div>
    </div>
  );
}
