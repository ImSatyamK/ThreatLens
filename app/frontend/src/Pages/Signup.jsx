import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../Components/auth/AuthLayout";

const inputClass =
  "w-full bg-gray-900 text-white border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500";

const eyeClass =
  "absolute right-3 top-1/2 -translate-y-1/2 text-sm cursor-pointer select-none";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState(""); //error screen par dikhane ke liye
  const navigate = useNavigate();

  const handleSignup = (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setError("Passwords don't match");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }
    if (!/[A-Z]/.test(password)) {
      setError("Password must have an uppercase letter");
      return;
    }
    if (!/[a-z]/.test(password)) {
      setError("Password must have a lowercase letter");
      return;
    }
    if (!/[0-9]/.test(password)) {
      setError("Password must have a number");
      return;
    }
    if (!/[!@#$%^&*]/.test(password)) {
      setError("Password must have a special character");
      return;
    }

    setError("");
    navigate("/login"); // TODO: baad mein yahan API call aayegi
  };

  return (
    <AuthLayout>
      <form
        onSubmit={handleSignup}
        className="w-full max-w-sm bg-gray-950 border border-gray-800 rounded-xl shadow-lg p-8"
      >
        <h2 className="text-lg font-semibold text-center text-white mb-1">
          Create Your ThreatLens Account
        </h2>
        <p className="text-sm text-gray-400 text-center mb-6">
          Sign up to start monitoring threats
        </p>

        <div className="flex flex-col gap-1 mb-4">
          <label className="text-xs text-gray-400">Full Name</label>
          <input
            type="text"
            placeholder="Your name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1 mb-4">
          <label className="text-xs text-gray-400">Email</label>
          <input
            type="email"
            placeholder="name@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={inputClass}
          />
        </div>

        <div className="flex flex-col gap-1 mb-4">
          <label className="text-xs text-gray-400">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`${inputClass} pr-9`}
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className={eyeClass}
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1 mb-6">
          <label className="text-xs text-gray-400">Confirm Password</label>
          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Re-enter your password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`${inputClass} pr-9`}
            />
            <span
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className={eyeClass}
            >
              {showConfirmPassword ? "🙈" : "👁️"}
            </span>
          </div>
        </div>

        {error && (
          <p className="text-red-400 text-xs text-center mb-3">{error}</p>
        )}

        <button
          type="submit"
          className="w-full cursor-pointer bg-blue-600 text-white font-semibold text-sm py-2 rounded-lg hover:bg-blue-500 transition"
        >
          Sign Up
        </button>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-800"></div>
          <span className="text-xs text-gray-500">or</span>
          <div className="flex-1 h-px bg-gray-800"></div>
        </div>

        <p className="text-sm text-gray-400 text-center">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-400 font-medium">
            Login
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Signup;
