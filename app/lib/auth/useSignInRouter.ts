"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export function useSignInRouter() {
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("authToken");
    const userId = localStorage.getItem("userId");
    if (token) {
      router.replace(`/dashboard/${userId}`);
    }
  }, [router]);
}
