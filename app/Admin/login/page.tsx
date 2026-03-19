"use client"
import React, { useState, ChangeEvent, FormEvent } from "react";
import { AiOutlineEye, AiOutlineEyeInvisible, AiOutlineLoading3Quarters } from "react-icons/ai";
import { MdError } from "react-icons/md";
import { z } from "zod";
import { toast } from "react-hot-toast";
import { useRouter } from "next/navigation";
import { axiosAuthInstance } from "@/utils/axiosinstance";

// Zod validation schema
const loginSchema = z.object({
  email: z.string().min(1, "Email is required").email("Invalid email address"),
  password: z.string().min(1, "Password is required").min(6, "Password must be at least 6 characters"),
});

// Types
interface FormData {
  email: string;
  password: string;
}

interface FieldErrors {
  email?: string;
  password?: string;
  [key: string]: string | undefined;
}

const Login: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    // Clear errors for the field
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setFieldErrors({});

    // Validate form data with Zod
    const validation = loginSchema.safeParse(formData);

    if (!validation.success) {
      const errors: FieldErrors = {};
      validation.error.issues.forEach((err) => {
        const key = err.path[0] as string;
        errors[key] = err.message;
      });
      setFieldErrors(errors);
      setLoading(false);
      return;
    }

    // API call
    axiosAuthInstance
      .post("/api/auth/login", formData)
      .then((res) => {
        if (res.data.token) localStorage.setItem("token", res.data.token);
        toast.success("Login successful");
        router.push("/Admin/dashboard");
      })
      .catch((err) => {
        const errorMessage = err.response?.data?.message || "Login failed";
        toast.error(errorMessage);
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-3xl -top-48 -right-48 animate-pulse" />
      <div className="absolute w-96 h-96 bg-purple-500/10 rounded-full blur-3xl -bottom-24 -left-24 animate-pulse delay-700" />

      {/* Login form container */}
      <div className="relative z-10 w-full max-w-md bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-12 shadow-2xl shadow-black/50 animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2.5 mb-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center font-bold text-white text-lg shadow-lg shadow-blue-500/40">
              SF
            </div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent tracking-tight">
              Smart Folio
            </h2>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Welcome back</h1>
          <p className="text-slate-400 text-sm">Sign in to access your portfolio dashboard</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-slate-200 mb-2.5">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className={`w-full px-4 py-3.5 bg-slate-950/60 border-[1.5px] ${
                fieldErrors.email ? "border-red-500" : "border-slate-700/50"
              } rounded-xl text-white text-sm placeholder:text-slate-500 focus:border-blue-500 focus:bg-slate-950/80 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5`}
              disabled={loading}
              required
            />
            {fieldErrors.email && (
              <p className="mt-2 text-sm text-red-400 flex items-center gap-1.5">
                <MdError className="w-4 h-4" />
                {fieldErrors.email}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label htmlFor="password" className="block text-sm font-semibold text-slate-200 mb-2.5">
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className={`w-full px-4 py-3.5 pr-12 bg-slate-950/60 border-[1.5px] ${
                  fieldErrors.password ? "border-red-500" : "border-slate-700/50"
                } rounded-xl text-white text-sm placeholder:text-slate-500 focus:border-blue-500 focus:bg-slate-950/80 focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed hover:-translate-y-0.5`}
                disabled={loading}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 p-1.5 transition-colors duration-200"
                tabIndex={-1}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <AiOutlineEyeInvisible className="w-5 h-5" /> : <AiOutlineEye className="w-5 h-5" />}
              </button>
            </div>
            {fieldErrors.password && (
              <p className="mt-2 text-sm text-red-400 flex items-center gap-1.5">
                <MdError className="w-4 h-4" />
                {fieldErrors.password}
              </p>
            )}
          </div>

          {/* Remember & Forgot */}
          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer group">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-slate-600 bg-slate-900 text-blue-500 focus:ring-2 focus:ring-blue-500/20 focus:ring-offset-0 cursor-pointer"
              />
              <span className="group-hover:text-slate-300 transition-colors">Remember me</span>
            </label>
            <a href="#forgot" className="text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors duration-200">
              Forgot password?
            </a>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 px-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-slate-700 disabled:to-slate-700 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-60 disabled:shadow-none relative overflow-hidden group"
          >
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            <span className="relative flex items-center justify-center gap-2.5">
              {loading && <AiOutlineLoading3Quarters className="animate-spin h-5 w-5 text-white" />}
              <span>{loading ? "Signing in..." : "Sign In"}</span>
            </span>
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-slate-700/50" />
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Or</span>
          <div className="flex-1 h-px bg-slate-700/50" />
        </div>

        {/* Sign up link */}
        <p className="text-center text-sm text-slate-400">
          Don&apos;t have an account?{" "}
          <a href="#signup" className="font-bold text-blue-400 hover:text-blue-300 transition-colors duration-200">
            Create account
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
