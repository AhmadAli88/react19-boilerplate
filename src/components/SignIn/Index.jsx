
import React, { use, useState, useActionState } from "react";
import { useNavigate } from "react-router-dom";
import { useSuperAdminLoginMutation } from "../../redux/services/api";
import { useDispatch } from "react-redux";
import { updateUser } from "../../redux/slices/authSlice";
import { toast } from "react-toastify";
import { IMAGES } from "../../assets/images";
import { SubmitButton } from "../../assets/genericComponents/SubmitButton";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [login] = useSuperAdminLoginMutation();

  // Create a server action for form submission
  const loginAction = async (prevState, formData) => {
    const email = formData.get('email');
    const password = formData.get('password');

    if (!email || !password) {
      return { error: "Please fill in all fields", success: false };
    }

    try {
      const response = await login({ email, password }).unwrap();

      const userData = {
        user: response.data,
        token: response.data.access_token,
        role: response.data.userRole,
      };

      localStorage.setItem("dummy_user", JSON.stringify(userData));
      dispatch(updateUser(response));
      toast.success("Login successful!");

      // Navigate based on role
      switch (userData.userRole?.toLowerCase()) {
        case "admin":
        case "superadmin":
          navigate("/admin-dashboard");
          break;
        case "user":
          navigate("/user-dashboard");
          break;
        case "manager":
          navigate("/manager-dashboard");
          break;
        default:
          navigate("/dashboard");
      }

      return { success: true, error: null };
    } catch (error) {
      const errorMessage = error?.data?.message || "Login failed. Please try again.";
      toast.error(errorMessage);
      return { error: errorMessage, success: false };
    }
  };
  const [state, formAction, isPending] = useActionState(loginAction, { success: false, error: null });
  // Use 'use' hook for async data (replacing lines 15-19)
  // Example: If you want to fetch data on component mount
  //         const todosPromise = fetch('https://jsonplaceholder.typicode.com/todos/1')
  //       .then(response => response.json());
  //  const todoData = use(todosPromise);
  //  console.log("todoData using 'use' hook:", todoData);
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <img
            className="mx-auto h-20 w-auto"
            src={IMAGES.PROFILELOGO}
            alt="Logo"
          />
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">
            Sign in to your account
          </h2>
        </div>

        {/* Use action instead of onSubmit */}
        <form className="mt-8 space-y-6" action={formAction}>
          <div className="rounded-md shadow-sm space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Email Address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="appearance-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md
  focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                placeholder="Enter your email"
                defaultValue=""
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-1"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  className="appearance-none relative block w-full px-3 py-2 pr-10 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-md     
  focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 focus:z-10 sm:text-sm"
                  placeholder="Enter your password"
                  defaultValue=""
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {/* Eye icons remain the same */}
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <input
                id="remember-me"
                name="remember-me"
                type="checkbox"
                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
              />
              <label
                htmlFor="remember-me"
                className="ml-2 block text-sm text-gray-900"
              >
                Remember me
              </label>
            </div>

            <div className="text-sm">
              <a
                href="#"
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                Forgot your password?
              </a>
            </div>
          </div>

          <div>
            {/* useFormStatus works in child components */}
            <SubmitButton />
          </div>

          <div className="text-center">
            <span className="text-sm text-gray-600">
              Don't have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/register")}
                className="font-medium text-red-300 hover:text-indigo-500"
              >
                Sign up
              </button>
            </span>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;