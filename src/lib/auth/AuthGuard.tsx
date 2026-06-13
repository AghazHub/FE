"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "../../stores/authStore";
import Loading from "../../components/ui/Loading";

interface AuthGuardProps {
  children: React.ReactNode;
}

export default function AuthGuard({ children }: AuthGuardProps) {
  const router = useRouter();
  const { isAuthenticated, token } = useAuthStore();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 100);

    return () => clearTimeout(timer);
  }, [isAuthenticated, token]);

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !token) {
      router.push("/login");
      return;
    }
  }, [isAuthenticated, token, router, isLoading]);

  if (isLoading) {
    return <Loading />;
  }

  if (!isAuthenticated && !token) {
    return <Loading />;
  }

  return <>{children}</>;
}
