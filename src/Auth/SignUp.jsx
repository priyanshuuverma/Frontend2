
import React, { useState } from "react";
import { loginServices, SignUpServices } from "../Services/SignUpServices";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
const SignUp = ({ onLogin }) => {
  const [form, setForm] = useState({ username: "", password: "", remember: false });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const validate = () => {
    const e = {};
    if (!form.username.trim()) e.username = "Username is required";
    if (!form.password) e.password = "Password is required";
    else if (form.password.length < 4) e.password = "Password must be at least 4 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((s) => ({ ...s, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    try{
       if (!validate()) return;
       const data = await loginServices(FormData);
    
       toast.success("Successfully logined");
       navigate("/homepage")
    } catch(error){
      toast.error("something Went Wrong");
      console.log(error);
    }
  };

  return (
    <div className=" overflow-hidden justify-center bg-black px-4 grid grid-cols-2">
        <div className="w-full my-10 mx-auto max-w-md bg-white border border-gray-200 shadow-md rounded-lg overflow-hidden">
        {/* Header */}
        <div className="px-6 py-6 border-b border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/8/83/Indian_Railways.svg"
              alt="IR Logo"
              className="w-10 h-10 object-contain"
            />
            <div>
              <h1 className="text-lg font-semibold">IRCTC - Sign In</h1>
              <p className="text-xs text-gray-600">Secure sign in to your account</p>
            </div>
          </div>

          <div className="text-sm text-gray-700 font-semibold">G20</div>
        </div>

        {/* Body */}
        <div className="px-8 py-8">
          <form onSubmit={handleSubmit} noValidate>
            {/* Username */}
            <label className="block text-sm font-medium mb-1" htmlFor="username">
              Username
            </label>
            <input
              id="username"
              name="username"
              type="text"
              value={form.username}
              onChange={handleChange}
              className={`w-full rounded-md border px-3 py-2 mb-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                errors.username ? "border-red-400" : "border-gray-300"
              }`}
              placeholder="Enter your username"
              aria-invalid={!!errors.username}
              aria-describedby={errors.username ? "username-error" : undefined}
            />
            {errors.username && (
              <p id="username-error" className="text-xs text-red-600 mb-2">
                {errors.username}
              </p>
            )}

            {/* Password */}
            <div className="mt-2">
              <label className="block text-sm font-medium mb-1" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  value={form.password}
                  onChange={handleChange}
                  className={`w-full rounded-md border px-3 py-2 pr-12 mb-2 focus:outline-none focus:ring-2 focus:ring-indigo-300 ${
                    errors.password ? "border-red-400" : "border-gray-300"
                  }`}
                  placeholder="Enter your password"
                  aria-invalid={!!errors.password}
                  aria-describedby={errors.password ? "password-error" : undefined}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute inset-y-0 right-1 flex items-center px-2 text-sm text-gray-600 rounded"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? "Hide" : "Show"}
                </button>
              </div>
              {errors.password && (
                <p id="password-error" className="text-xs text-red-600 mb-2">
                  {errors.password}
                </p>
              )}
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between mt-4">
              <label className="inline-flex items-center gap-2 text-sm">
                <input
                  name="remember"
                  type="checkbox"
                  checked={form.remember}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-gray-300"
                />
                <span className="text-gray-700">Remember me</span>
              </label>

              <a href="#!" className="text-sm hover:underline text-indigo-600">
                Forgot password?
              </a>
            </div>

            <button
              type="submit"
              className="mt-6 w-full inline-flex items-center justify-center rounded-md px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold focus:outline-none focus:ring-2 focus:ring-indigo-300"
            >
              Sign In
            </button>
          </form>

          <div className="mt-4 text-center text-sm text-gray-600">
            <p>
              New to IRCTC?{" "}
              <a href="/Create-account-irctc-auth?" className="text-indigo-600 hover:underline">
                Create an account
              </a>
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-gray-100 text-xs text-gray-500">
          <p>
            By signing in, you agree to IRCTC's <span className="underline">Terms</span> and{" "}
            <span className="underline">Privacy Policy</span>.
          </p>
        </div>
      </div>
      <div className="flex">
        <video className="w-82" src="../src/Resource/TrainVideo.mp4" autoPlay loop />
        <video className="w-82" src="../src/Resource/TrainVideo1.mp4" autoPlay loop />
      </div>

    </div>
  );
};

export default SignUp;
