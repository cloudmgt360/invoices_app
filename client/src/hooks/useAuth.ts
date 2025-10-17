// Based on blueprint:javascript_log_in_with_replit
import { useQuery } from "@tanstack/react-query";
import type { User, Company } from "@shared/schema";

export function useAuth() {
  const { data: user, isLoading } = useQuery<User & { company: Company | null }>({
    queryKey: ["/api/auth/user"],
    retry: false,
  });

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    hasCompany: !!user?.companyId,
  };
}
