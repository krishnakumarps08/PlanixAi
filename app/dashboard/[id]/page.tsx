"use client";

import { useRouter, usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { getUserById } from "@/api/user";

interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
}

const DashboardPage = () => {
  const pathname = usePathname();
  const router = useRouter();
  const id = pathname.split("/").pop();

  const token =
    typeof window !== "undefined" ? localStorage.getItem("authToken") : null;

  // ✅ Redirect only after component mounts
  useEffect(() => {
    if (!token) {
      router.replace("/signin");
    }
  }, [token, router]);

  // Don’t run the query unless we have both id and token
  const { data: user, isLoading, isError } = useQuery<User>({
    queryKey: ["user", id],
    queryFn: () => getUserById(id!),
    enabled: !!id && !!token, // ✅ fetch only when authorized
  });

  if (!token) {
    return (
      <div className="flex items-center justify-center h-screen text-gray-600">
        Checking authentication...
      </div>
    );
  }

  if (isLoading) return <p>Loading user data...</p>;
  if (isError) return <p>Failed to load user data.</p>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-bold">
        Welcome, {user?.firstName} {user?.lastName}! 🎉
      </h1>
      <p>Email: {user?.email}</p>
      <p>User ID: {user?.id}</p>
    </div>
  );
};

export default DashboardPage;
