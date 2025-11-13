/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMutation } from "@tanstack/react-query";
import { Button } from "../../components/button";
import { Input } from "../../components/input";
import { useSigninStore } from "../../stores/signin-store";
import { Eye, EyeClosed } from "lucide-react";
import { signIn } from "@/api/authentication"; // your API function
import { useSignInRouter } from "@/app/lib/auth/useSignInRouter";

export default function SignInPage() {
  useSignInRouter()
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const {
    formData,
    errors,
    updateField,
    validateField,
    validateForm,
    resetForm,
  } = useSigninStore();

  // ✅ Mutation for handling sign in
  const { mutate: handleSignIn, isPending } = useMutation({
    mutationFn: signIn,
    onSuccess: (response) => {
      const userId = response?.token?.user?.id;
      const token = response?.token?.token;
      if (!userId || !token) {
        alert("Something went wrong: Missing token or user ID");
        return;
      }

      localStorage.setItem("authToken", token);
      localStorage.setItem("userId", userId);
      router.push(`/dashboard/${userId}`);
      resetForm();
    },
    onError: (error: any) => {;
      alert(
        error?.response?.data?.message ||
          "Sign in failed. Please check your credentials."
      );
    },
  });

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    handleSignIn({
      email: formData.email,
      password: formData.password,
    });
  };

  return (
    <div className="min-h-screen from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-xl mb-4">
            <span className="text-2xl font-bold text-white">P</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">PlanixAI</h1>
          <p className="text-gray-600 mt-2">
            Welcome back! Please sign in to your account
          </p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <form onSubmit={onSubmit} className="space-y-6">
            {/* Email */}
            <Input
              label="Email"
              type="email"
              size="lg"
              value={formData.email}
              onChange={(e) => updateField("email", e.target.value)}
              onBlur={() => validateField("email")}
              isRequired
              isInvalid={!!errors.email}
              errorMessage={errors.email}
            />

            {/* Password */}
            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              size="lg"
              isRequired
              fullWidth
              labelPlacement="inside"
              isInvalid={!!errors.password}
              errorMessage={errors.password}
              endContent={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="focus:outline-none hover:bg-gray-100 rounded-full p-2 transition-colors duration-200 flex items-center justify-center"
                >
                  {showPassword ? (
                    <Eye className="h-5 w-5 text-gray-600 hover:text-gray-800" />
                  ) : (
                    <EyeClosed className="h-5 w-5 text-gray-600 hover:text-gray-800" />
                  )}
                </button>
              }
              value={formData.password}
              onChange={(e) => updateField("password", e.target.value)}
              onBlur={() => validateField("password")}
            />

            {/* Remember & Forgot */}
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
                  className="ml-2 block text-sm text-gray-700"
                >
                  Remember me
                </label>
              </div>
              <Link
                href="/forget-password"
                className="text-sm text-indigo-600 hover:text-indigo-500 font-medium"
              >
                Forgot password?
              </Link>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              size="md"
              color="primary"
              variant="solid"
              fullWidth
              isLoading={isPending}
              loadingText="Signing in..."
            >
              Sign In
            </Button>
          </form>

          {/* Sign Up Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="text-indigo-600 hover:text-indigo-500 font-medium"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
