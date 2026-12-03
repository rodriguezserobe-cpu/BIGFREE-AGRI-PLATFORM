import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import {
  Leaf,
  Eye,
  EyeOff,
  X,
  Sprout,
  Wheat,
  Tractor,
  ChartNoAxesCombined,
} from "lucide-react";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const successMessage = location.state?.message;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const saveLogin = (data) => {
    localStorage.setItem("bigfree_token", data.token);
    localStorage.setItem("bigfree_farmer", JSON.stringify(data.farmer));

    navigate("/dashboard");
  };

  // EMAIL AND PASSWORD LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Login failed.");
      }

      saveLogin(data);
    } catch (err) {
      setError(err.message || "Unable to log in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  // GOOGLE LOGIN
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch("http://localhost:5000/api/auth/google", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          credential: credentialResponse.credential,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Google login failed.");
      }

      saveLogin(data);
    } catch (err) {
      setError(err.message || "Google login failed.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full border border-gray-300 rounded-lg px-3.5 py-2.5 text-sm outline-none focus:border-green-600 focus:ring-2 focus:ring-green-100";

  const labelClass = "block text-xs font-semibold text-gray-700 mb-1";

  return (
    <div className="relative w-full h-screen overflow-hidden bg-white flex">
      {/* CLOSE BUTTON */}
      <Link
        to="/"
        className="absolute top-4 right-4 z-30 w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 flex items-center justify-center text-gray-700 hover:bg-green-50 hover:text-green-700 transition"
        aria-label="Close login"
      >
        <X size={22} />
      </Link>

      {/* LEFT SIDE - LOGIN FORM */}
      <section className="w-full lg:w-1/2 h-full flex items-center justify-center px-5 sm:px-10 py-6">
        <div className="w-full max-w-md">
          {/* LOGO */}
          <div className="flex items-center gap-2.5 mb-7">
            <div className="w-10 h-10 rounded-lg bg-green-700 flex items-center justify-center">
              <Leaf size={23} className="text-white" />
            </div>

            <div>
              <h1 className="text-lg font-extrabold text-green-950">BIGFREE</h1>

              <p className="text-[9px] tracking-[2.5px] font-bold text-green-700">
                AGRI PLATFORM
              </p>
            </div>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900">
            Welcome Back!
          </h2>

          <p className="text-sm text-gray-500 mt-2 mb-7">
            Sign in to manage your farm business.
          </p>

          {/* SUCCESS MESSAGE */}
          {successMessage && (
            <div className="bg-green-50 border border-green-200 text-green-700 rounded-lg p-3 text-sm mb-4">
              {successMessage}
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 rounded-lg p-3 text-sm mb-4">
              {error}
            </div>
          )}

          {/* GOOGLE LOGIN */}
          <div className="flex justify-center mb-6">
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={() => setError("Google login failed.")}
              text="signin_with"
              shape="rectangular"
              width="320"
            />
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-gray-200" />

            <span className="text-[10px] text-gray-400 whitespace-nowrap">
              OR SIGN IN WITH EMAIL
            </span>

            <div className="flex-1 h-px bg-gray-200" />
          </div>

          {/* LOGIN FORM */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className={labelClass}>Email Address</label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                autoComplete="email"
                className={inputClass}
              />
            </div>

            <div>
              <label className={labelClass}>Password</label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  required
                  autoComplete="current-password"
                  className={`${inputClass} pr-11`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-green-700 hover:bg-green-800 disabled:opacity-60 text-white font-bold py-3 rounded-lg text-sm transition"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 mt-7">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="text-green-700 font-bold hover:underline"
            >
              Create Account
            </Link>
          </p>
        </div>
      </section>

      {/* RIGHT SIDE - BRANDING */}
      <section className="hidden lg:flex w-1/2 h-full bg-gradient-to-br from-green-800 via-green-700 to-emerald-500 p-5 xl:p-7 items-center justify-center">
        <div className="relative w-full h-full rounded-3xl overflow-hidden bg-green-950 flex flex-col justify-between p-7 xl:p-10 text-white">
          {/* DECORATIVE BACKGROUND */}
          <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none">
            <div className="absolute w-72 h-72 rounded-full border-[40px] border-green-300 -top-24 -right-20" />

            <div className="absolute w-72 h-72 rounded-full border-[45px] border-green-300 -bottom-32 -left-20" />
          </div>

          {/* BRAND */}
          <div className="relative z-10 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-green-500 flex items-center justify-center">
              <Leaf size={25} />
            </div>

            <div>
              <h2 className="text-xl font-extrabold">BIGFREE</h2>

              <p className="text-[10px] tracking-[3px] font-bold text-green-200">
                AGRI PLATFORM
              </p>
            </div>
          </div>

          {/* MAIN MESSAGE */}
          <div className="relative z-10 flex flex-col items-center text-center">
            <div className="w-36 h-36 xl:w-44 xl:h-44 rounded-full bg-green-500/20 border border-green-300/30 flex items-center justify-center mb-6">
              <Sprout size={90} strokeWidth={1.2} className="text-green-200" />
            </div>

            <h2 className="text-3xl xl:text-4xl font-extrabold leading-tight">
              Welcome Back.
              <br />
              Your Farm Awaits.
            </h2>

            <p className="text-sm text-green-100 mt-4 max-w-sm leading-relaxed">
              Keep track of your farm activities, production, expenses,
              inventory and sales from one place.
            </p>
          </div>

          {/* FEATURES */}
          <div className="relative z-10 grid grid-cols-3 gap-3">
            <div className="bg-white/10 border border-white/10 rounded-xl p-3 text-center">
              <Wheat className="mx-auto mb-2" size={22} />
              <p className="text-[10px] sm:text-xs font-semibold">
                Farm Records
              </p>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-xl p-3 text-center">
              <Tractor className="mx-auto mb-2" size={22} />
              <p className="text-[10px] sm:text-xs font-semibold">
                Farm Activities
              </p>
            </div>

            <div className="bg-white/10 border border-white/10 rounded-xl p-3 text-center">
              <ChartNoAxesCombined className="mx-auto mb-2" size={22} />
              <p className="text-[10px] sm:text-xs font-semibold">
                Farm Reports
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
