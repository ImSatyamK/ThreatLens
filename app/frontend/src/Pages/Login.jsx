import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../Components/auth/AuthLayout";

function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); //for showing error on screen
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    setError("");
    navigate("/dashboard"); // TODO: baad mein yahan API call aayegi
  };

  return (
    <AuthLayout>
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm bg-gray-950 border border-gray-800 rounded-xl shadow-lg p-8"
      >
        <h2 className="text-lg font-semibold text-center text-white mb-1">
          Welcome Back To ThreatLens
        </h2>
        <p className="text-sm text-gray-400 text-center mb-6">Log in to continue</p>

        <div className="flex flex-col gap-1 mb-4">
          <label className="text-xs text-gray-400">Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            required
            className="bg-gray-900 text-white border border-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-col gap-1 mb-6">
          <label className="text-xs text-gray-400">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="bg-gray-900 text-white border border-gray-700 rounded-lg px-3 py-2 text-sm w-full pr-9 focus:outline-none focus:border-blue-500"
            />
            <span
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-sm cursor-pointer select-none"
            >
              {showPassword ? "🙈" : "👁️"}
            </span>
          </div>
        </div>

        {error && <p className="text-red-400 text-xs text-center mb-3">{error}</p>}

        <button
          type="submit"
          className="w-full cursor-pointer bg-blue-600 text-white font-semibold text-sm py-2 rounded-lg hover:bg-blue-500 transition"
        >
          Login
        </button>

        <div className="flex items-center gap-3 my-5">
          <div className="flex-1 h-px bg-gray-800"></div>
          <span className="text-xs text-gray-500">or</span>
          <div className="flex-1 h-px bg-gray-800"></div>
        </div>

        <p className="text-sm text-gray-400 text-center">
          New here?{" "}
          <Link to="/signup" className="text-blue-400 font-medium">
            Create Account
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
}

export default Login;