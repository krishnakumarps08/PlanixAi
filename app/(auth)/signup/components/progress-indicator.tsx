'use client'

interface ProgressIndicatorProps {
  currentStep: number
  totalSteps: number
}

const steps = [
  { number: 1, title: 'Personal Info', description: 'Basic details' },
  { number: 2, title: 'Contact Info', description: 'Phone & email' },
  { number: 3, title: 'Password', description: 'Security setup' },
  { number: 4, title: 'Review', description: 'Confirm details' }
]

export default function ProgressIndicator({ currentStep, totalSteps }: ProgressIndicatorProps) {
  return (
    <div className="mb-8">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-600">
            Step {currentStep} of {totalSteps}
          </span>
          <span className="text-sm font-medium text-gray-600">
            {Math.round((currentStep / totalSteps) * 100)}% Complete
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-blue-600 h-2 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* Step Indicators */}
      <div className="flex justify-between">
        {steps.map((step) => (
          <div key={step.number} className="flex flex-col items-center flex-1">
            <div
              className={`w-10 h-10 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                step.number < currentStep
                  ? 'bg-blue-600 border-blue-600 text-white'
                  : step.number === currentStep
                  ? 'bg-blue-100 border-blue-600 text-blue-600'
                  : 'bg-gray-100 border-gray-300 text-gray-400'
              }`}
            >
              {step.number < currentStep ? (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              ) : (
                <span className="text-sm font-semibold">{step.number}</span>
              )}
            </div>
            <div className="mt-2 text-center">
              <div
                className={`text-sm font-medium ${
                  step.number <= currentStep ? 'text-gray-900' : 'text-gray-400'
                }`}
              >
                {step.title}
              </div>
              <div
                className={`text-xs ${
                  step.number <= currentStep ? 'text-gray-600' : 'text-gray-400'
                }`}
              >
                {step.description}
              </div>
            </div>
            {step.number < steps.length && (
              <div
                className={`hidden sm:block h-px flex-1 mt-5 mx-4 ${
                  step.number < currentStep ? 'bg-blue-600' : 'bg-gray-300'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}