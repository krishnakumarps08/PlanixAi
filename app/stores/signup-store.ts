import { create } from 'zustand'
import { devtools, persist } from 'zustand/middleware'

export interface SignupFormData {
  firstName: string
  lastName: string
  phoneNumber: string
  email: string
  password: string
  confirmPassword: string
}

interface SignupStore {
  // Form data
  formData: SignupFormData
  
  // Current step
  currentStep: number
  
  // Loading states
  isLoading: boolean
  
  // Validation states
  errors: Partial<Record<keyof SignupFormData, string>>
  
  // Actions
  updateField: (field: keyof SignupFormData, value: string) => void
  updateFormData: (data: Partial<SignupFormData>) => void
  setCurrentStep: (step: number) => void
  setLoading: (loading: boolean) => void
  setError: (field: keyof SignupFormData, error: string) => void
  clearError: (field: keyof SignupFormData) => void
  clearAllErrors: () => void
  validateStep: (step: number) => boolean
  validateField: (field: keyof SignupFormData) => boolean
  resetForm: () => void
  
  // Computed
  isStepValid: (step: number) => boolean
  getProgress: () => number
}

const initialFormData: SignupFormData = {
  firstName: '',
  lastName: '',
  phoneNumber: '',
  email: '',
  password: '',
  confirmPassword: ''
}

export const useSignupStore = create<SignupStore>()(
  devtools(
    persist(
      (set, get) => ({
        // Initial state
        formData: initialFormData,
        currentStep: 1,
        isLoading: false,
        errors: {},

        // Actions
        updateField: (field, value) =>
          set((state) => {
            const newFormData = {
              ...state.formData,
              [field]: value
            }
            
            // Clear error when user starts typing
            const newErrors = { ...state.errors }
            if (value.trim() !== '') {
              delete newErrors[field]
            }
            
            return {
              formData: newFormData,
              errors: newErrors
            }
          }, false, 'updateField'),

        updateFormData: (data) =>
          set((state) => ({
            formData: {
              ...state.formData,
              ...data
            }
          }), false, 'updateFormData'),

        setCurrentStep: (step) =>
          set({ currentStep: step }, false, 'setCurrentStep'),

        setLoading: (loading) =>
          set({ isLoading: loading }, false, 'setLoading'),

        setError: (field, error) =>
          set((state) => ({
            errors: {
              ...state.errors,
              [field]: error
            }
          }), false, 'setError'),

        clearError: (field) =>
          set((state) => {
            const newErrors = { ...state.errors }
            delete newErrors[field]
            return { errors: newErrors }
          }, false, 'clearError'),

        clearAllErrors: () =>
          set({ errors: {} }, false, 'clearAllErrors'),

        validateStep: (step) => {
          const { formData } = get()
          const errors: Partial<Record<keyof SignupFormData, string>> = {}

          switch (step) {
            case 1:
              if (!formData.firstName.trim()) {
                errors.firstName = 'First name is required'
              } else if (formData.firstName.length < 2) {
                errors.firstName = 'First name must be at least 2 characters'
              }

              if (!formData.lastName.trim()) {
                errors.lastName = 'Last name is required'
              } else if (formData.lastName.length < 2) {
                errors.lastName = 'Last name must be at least 2 characters'
              }
              break

            case 2:
              if (!formData.phoneNumber.trim()) {
                errors.phoneNumber = 'Phone number is required'
              } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phoneNumber)) {
                errors.phoneNumber = 'Please enter a valid phone number'
              }

              if (!formData.email.trim()) {
                errors.email = 'Email is required'
              } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
                errors.email = 'Invalid email address'
              }
              break

            case 3:
              if (!formData.password) {
                errors.password = 'Password is required'
              } else if (formData.password.length < 8) {
                errors.password = 'Password must be at least 8 characters'
              } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
                errors.password = 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
              }

              if (!formData.confirmPassword) {
                errors.confirmPassword = 'Please confirm your password'
              } else if (formData.password !== formData.confirmPassword) {
                errors.confirmPassword = 'Passwords do not match'
              }
              break
          }

          set({ errors }, false, 'validateStep')
          return Object.keys(errors).length === 0
        },

        validateField: (field) => {
          const { formData } = get()
          let error = ''

          switch (field) {
            case 'firstName':
              if (!formData.firstName.trim()) {
                error = 'First name is required'
              } else if (formData.firstName.length < 2) {
                error = 'First name must be at least 2 characters'
              }
              break
            case 'lastName':
              if (!formData.lastName.trim()) {
                error = 'Last name is required'
              } else if (formData.lastName.length < 2) {
                error = 'Last name must be at least 2 characters'
              }
              break
            case 'phoneNumber':
              if (!formData.phoneNumber.trim()) {
                error = 'Phone number is required'
              } else if (!/^[\+]?[1-9][\d]{0,15}$/.test(formData.phoneNumber)) {
                error = 'Please enter a valid phone number'
              }
              break
            case 'email':
              if (!formData.email.trim()) {
                error = 'Email is required'
              } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
                error = 'Invalid email address'
              }
              break
            case 'password':
              if (!formData.password) {
                error = 'Password is required'
              } else if (formData.password.length < 8) {
                error = 'Password must be at least 8 characters'
              } else if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
                error = 'Password must contain at least one uppercase letter, one lowercase letter, and one number'
              }
              break
            case 'confirmPassword':
              if (!formData.confirmPassword) {
                error = 'Please confirm your password'
              } else if (formData.password !== formData.confirmPassword) {
                error = 'Passwords do not match'
              }
              break
          }

          if (error) {
            set((state) => ({
              errors: { ...state.errors, [field]: error }
            }), false, 'validateField')
            return false
          } else {
            set((state) => {
              const newErrors = { ...state.errors }
              delete newErrors[field]
              return { errors: newErrors }
            }, false, 'validateField')
            return true
          }
        },

        resetForm: () =>
          set({
            formData: initialFormData,
            currentStep: 1,
            isLoading: false,
            errors: {}
          }, false, 'resetForm'),

        // Computed
        isStepValid: (step) => {
          const { formData } = get()
          
          switch (step) {
            case 1:
              return formData.firstName.length >= 2 && formData.lastName.length >= 2
            case 2:
              return /^[\+]?[1-9][\d]{0,15}$/.test(formData.phoneNumber) && 
                     /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
            case 3:
              return formData.password.length >= 8 && 
                     /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password) && 
                     formData.password === formData.confirmPassword
            default:
              return false
          }
        },

        getProgress: () => {
          const { currentStep } = get()
          return (currentStep / 4) * 100
        }
      }),
      {
        name: 'signup-storage',
        partialize: (state) => ({
          formData: state.formData,
          currentStep: state.currentStep
        })
      }
    ),
    { name: 'signup-store' }
  )
)