'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export function useAuthRouter() {
  const router = useRouter()

  useEffect(() => {
    const token = localStorage.getItem('authToken')
    const userId = localStorage.getItem('userId')
    
    console.log('Auth check:', { token: !!token, userId })
    
    if (token) {
      router.replace(`/dashboard/${userId}`)
    } else {
      router.replace('/signin')
    }
  }, [router])
}