import type React from "react";
import { Navigate, useLocation } from "react-router";
import { Loader } from "@/components/organisms/loader/Loader";
import { useUser } from "@/context/user/UserContext.hook";
import { setRedirectPath } from "@/hooks/useRedirect";

interface RequireAuthProps {
  children?: React.ReactNode;
  fallback?: React.ReactNode;
  /** Render the fallback instead of the loader while the user is fetched. */
  showFallbackWhileLoading?: boolean;
}

export const RequireAuth: React.FC<RequireAuthProps> = ({
  fallback,
  showFallbackWhileLoading = false,
  children,
}) => {
  const { user, isFetchingUser } = useUser();
  const { pathname } = useLocation();

  if (user) {
    return <>{children}</>;
  }

  if (isFetchingUser && !(showFallbackWhileLoading && fallback !== undefined)) {
    return <Loader />;
  }

  if (fallback !== undefined) {
    return <>{fallback}</>;
  }

  setRedirectPath(pathname);
  return <Navigate to={"/signin"} />;
};
