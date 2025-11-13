'use client'

import { Input } from '../../../components/input'
import { useSignupStore } from '../../../stores/signup-store'

export default function Step1PersonalInfo() {
  const { formData, errors, updateField, validateField } = useSignupStore()
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Personal Information</h2>
        <p className="text-gray-600">Let&apos;s start with your basic details</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <Input
            label="First Name"
            type="text"
            size="lg"
            value={formData.firstName}
            onChange={(e) => updateField('firstName', e.target.value)}
            onBlur={() => validateField('firstName')}
            isRequired
            isInvalid={!!errors.firstName}
            errorMessage={errors.firstName}
          />
        </div>
        
        <div>
          <Input
            label="Last Name"
            type="text"
            size="lg"
            value={formData.lastName}
            onChange={(e) => updateField('lastName', e.target.value)}
            onBlur={() => validateField('lastName')}
            isRequired
            isInvalid={!!errors.lastName}
            errorMessage={errors.lastName}
          />
        </div>
      </div>
    </div>
  )
}