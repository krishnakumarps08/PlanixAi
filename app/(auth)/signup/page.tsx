/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "../../components/button";
import { useSignupStore } from "../../stores/signup-store";
import ProgressIndicator from "./components/progress-indicator";
import Step1PersonalInfo from "./components/step1-personal-info";
import Step2ContactInfo from "./components/step2-contact-info";
import Step3PasswordSetup from "./components/step3-password-setup";
import Step4Review from "./components/step4-review";
import { useMutation } from "@tanstack/react-query";
import { signUp } from "@/api/authentication";

export default function SignUpPage() {
  const router = useRouter();
  const { formData, currentStep, setCurrentStep, validateStep, resetForm } =
    useSignupStore();

  const { mutate, isPending } = useMutation({
    mutationFn: signUp,
    onSuccess: (data) => {
      console.log("SignUp success", data);
      resetForm();
      router.push("./signin");
    },
    onError: (error: any) => {
      console.log("signin error", error);
    },
  });

  const nextStep = () => {
    if (validateStep(currentStep) && currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleCreateAccount = () => {
    if (!validateStep(currentStep)) return;

    mutate({
      firstName: formData.firstName,
      lastName: formData.lastName,
      phoneNumber: formData.phoneNumber,
      email: formData.email,
      password: formData.password,
    });
  };

  const renderCurrentStep = () => {
    switch (currentStep) {
      case 1:
        return <Step1PersonalInfo />;
      case 2:
        return <Step2ContactInfo />;
      case 3:
        return <Step3PasswordSetup />;
      case 4:
        return <Step4Review />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-xl mb-4">
            <span className="text-2xl font-bold text-white">P</span>
          </div>
          <h1 className="text-3xl font-bold text-gray-900">PlanixAI</h1>
          <p className="text-gray-600 mt-2">
            Create your account to get started
          </p>
        </div>

        {/* Progress Indicator */}
        <ProgressIndicator currentStep={currentStep} totalSteps={4} />

        {/* Sign Up Form */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          {/* Remove form tag and onSubmit - not needed */}
          <div>
            {renderCurrentStep()}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              {currentStep > 1 ? (
                <Button
                  type="button"
                  onClick={prevStep}
                  variant="bordered"
                  size="md"
                  color="default"
                >
                  Previous
                </Button>
              ) : (
                <div></div>
              )}

              {currentStep < 4 ? (
                <Button
                  type="button"
                  onClick={nextStep}
                  variant="solid"
                  size="md"
                  color="primary"
                >
                  Next
                </Button>
              ) : (
                <Button
                  type="button"
                  onClick={handleCreateAccount}
                  variant="solid"
                  size="md"
                  color="primary"
                  isLoading={isPending}
                  loadingText="Creating Account..."
                >
                  Create Account
                </Button>
              )}
            </div>
          </div>

          {/* Sign In Link */}
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Already have an account?{" "}
              <Link
                href="/signin"
                className="text-indigo-600 hover:text-indigo-500 font-medium"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
