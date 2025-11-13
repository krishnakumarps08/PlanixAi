import { create } from 'zustand'
import { devtools } from 'zustand/middleware'

export interface SigninFormData {
  email: string
  password: string
}

interface SigninStore {
  // Form data
  formData: SigninFormData
  
  // Loading state
  isLoading: boolean
  
  // Validation states
  errors: Partial<Record<keyof SigninFormData, string>>
  
  // Actions
  updateField: (field: keyof SigninFormData, value: string) => void
  updateFormData: (data: Partial<SigninFormData>) => void
  setLoading: (loading: boolean) => void
  setError: (field: keyof SigninFormData, error: string) => void
  clearError: (field: keyof SigninFormData) => void
  clearAllErrors: () => void
  validateField: (field: keyof SigninFormData) => boolean
  validateForm: () => boolean
  resetForm: () => void
}

const initialFormData: SigninFormData = {
  email: '',
  password: ''
}

export const useSigninStore = create<SigninStore>()(
  devtools(
    (set, get) => ({
      // Initial state
      formData: initialFormData,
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

      validateField: (field) => {
        const { formData } = get()
        let error = ''

        switch (field) {
          case 'email':
            if (!formData.email.trim()) {
              error = 'Email is required'
            } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
              error = 'Please enter a valid email address'
            }
            break
          case 'password':
            if (!formData.password) {
              error = 'Password is required'
            } else if (formData.password.length < 6) {
              error = 'Password must be at least 6 characters'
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

      validateForm: () => {
        const { formData } = get()
        const errors: Partial<Record<keyof SigninFormData, string>> = {}

        // Validate email
        if (!formData.email.trim()) {
          errors.email = 'Email is required'
        } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)) {
          errors.email = 'Please enter a valid email address'
        }

        // Validate password
        if (!formData.password) {
          errors.password = 'Password is required'
        } else if (formData.password.length < 6) {
          errors.password = 'Password must be at least 6 characters'
        }

        set({ errors }, false, 'validateForm')
        return Object.keys(errors).length === 0
      },

      resetForm: () =>
        set({
          formData: initialFormData,
          isLoading: false,
          errors: {}
        }, false, 'resetForm')
    }),
    { name: 'signin-store' }
  )
)