"use client";

import { useSignupStore } from "../../../stores/signup-store";
export default function Step4Review() {
  const { formData } = useSignupStore();
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Review Your Information
        </h2>
        <p className="text-gray-600">
          Please confirm your details before creating your account
        </p>
      </div>

      <div className="bg-gray-50 rounded-xl p-6 space-y-6">
        {/* Personal Information */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <svg
              className="h-5 w-5 text-blue-600 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            Personal Information
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4">
              <label className="text-sm font-medium text-gray-500">
                First Name
              </label>
              <p className="text-lg text-gray-900 mt-1">{formData.firstName}</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <label className="text-sm font-medium text-gray-500">
                Last Name
              </label>
              <p className="text-lg text-gray-900 mt-1">{formData.lastName}</p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            <svg
              className="h-5 w-5 text-blue-600 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
              />
            </svg>
            Contact Information
          </h3>
          <div className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <label className="text-sm font-medium text-gray-500">
                Email Address
              </label>
              <p className="text-lg text-gray-900 mt-1">{formData.email}</p>
            </div>
            <div className="bg-white rounded-lg p-4">
              <label className="text-sm font-medium text-gray-500">
                Phone Number
              </label>
              <p className="text-lg text-gray-900 mt-1">
                {formData.phoneNumber}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Terms and Conditions */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start">
          <svg
            className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          <div className="text-sm">
            <p className="text-blue-800">
              By creating an account, you agree to our{" "}
              <a href="#" className="font-medium underline hover:text-blue-900">
                Terms of Service
              </a>{" "}
              and{" "}
              <a href="#" className="font-medium underline hover:text-blue-900">
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}
