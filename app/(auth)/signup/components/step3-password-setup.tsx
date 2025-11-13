"use client";

import { useState } from "react";
import { Input } from "../../../components/input";
import { useSignupStore } from "../../../stores/signup-store";
import { Eye, EyeClosed } from "lucide-react";

export default function Step3PasswordSetup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const { formData, errors, updateField, validateField } = useSignupStore();

  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Create Password
        </h2>
        <p className="text-gray-600">
          Choose a strong password to secure your account
        </p>
      </div>

      <div className="space-y-6">
        <div>
          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            size="lg"
            isRequired
            isInvalid={!!errors.password}
            errorMessage={errors.password}
            endContent={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="focus:outline-none hover:bg-gray-100 rounded-full p-2 transition-colors duration-200 flex items-center justify-center"
                aria-label={showPassword ? "Hide password" : "Show password"}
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
        </div>

        <div>
          <Input
            label="Confirm Password"
            type={showConfirmPassword ? "text" : "password"}
            size="lg"
            isRequired
            isInvalid={!!errors.confirmPassword}
            errorMessage={errors.confirmPassword}
            endContent={
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="focus:outline-none hover:bg-gray-100 rounded-full p-2 transition-colors duration-200 flex items-center justify-center"
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? (
                  <Eye className="h-5 w-5 text-gray-600 hover:text-gray-800" />
                ) : (
                  <EyeClosed className="h-5 w-5 text-gray-600 hover:text-gray-800" />
                )}
              </button>
            }
            value={formData.confirmPassword}
            onChange={(e) => updateField("confirmPassword", e.target.value)}
            onBlur={() => validateField("confirmPassword")}
          />
        </div>

        {/* Password Requirements */}
        <div className="bg-gray-50 rounded-lg p-4">
          <h4 className="text-sm font-medium text-gray-700 mb-2">
            Password Requirements:
          </h4>
          <ul className="text-sm text-gray-600 space-y-1">
            <li className="flex items-center">
              <svg
                className="h-4 w-4 text-green-500 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              At least 8 characters long
            </li>
            <li className="flex items-center">
              <svg
                className="h-4 w-4 text-green-500 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Contains uppercase and lowercase letters
            </li>
            <li className="flex items-center">
              <svg
                className="h-4 w-4 text-green-500 mr-2"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                  clipRule="evenodd"
                />
              </svg>
              Contains at least one number
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
