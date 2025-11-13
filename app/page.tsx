'use client'

import { useAuthRouter } from '@/app/lib/auth/authRouter'

export default function AuthRedirectPage() {
  useAuthRouter()

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Checking authentication...</p>
    </div>
  )
}