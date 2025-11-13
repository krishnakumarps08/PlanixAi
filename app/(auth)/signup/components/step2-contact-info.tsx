'use client'

import { Input } from "../../../components/input";
import { useSignupStore } from '../../../stores/signup-store'

export default function Step2ContactInfo() {
  const { formData, errors, updateField, validateField } = useSignupStore()
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">
          Contact Information
        </h2>
        <p className="text-gray-600">How can we reach you?</p>
      </div>

      <div className="space-y-6">
        <div>
          <Input
            label="Phone Number"
            type="tel"
            size="lg"
            value={formData.phoneNumber}
            onChange={(e) => updateField('phoneNumber', e.target.value)}
            onBlur={() => validateField('phoneNumber')}
            isRequired
            isInvalid={!!errors.phoneNumber}
            errorMessage={errors.phoneNumber}
          />
        </div>

        <div>
          <Input
            label="Email Address"
            type="email"
            size="lg"
            value={formData.email}
            onChange={(e) => updateField('email', e.target.value)}
            onBlur={() => validateField('email')}
            isRequired
            isInvalid={!!errors.email}
            errorMessage={errors.email}
          />
        </div>
      </div>
    </div>
  );
}
