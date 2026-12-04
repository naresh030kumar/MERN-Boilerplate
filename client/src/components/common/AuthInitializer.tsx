
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

import authService from "../../services/authService";
import {
  setCredentials,
  clearCredentials,
} from "../../store/slices/authSlice";
import type { AppDispatch, RootState } from "../../store/store";

interface Props {
  children: React.ReactNode;
}

function AuthInitializer({ children }: Props) {
  const dispatch = useDispatch<AppDispatch>();

  const cachedUser = useSelector(
    (state: RootState) => state.auth.user
  );

  const [isInitializing, setIsInitializing] = useState(true);

  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const response = await authService.getCurrentUser();

        const user = response.data;

        dispatch(setCredentials({ user }));
      } catch {
        authService.clearLocalSession();
        dispatch(clearCredentials());
      } finally {
        setIsInitializing(false);
      }
    };

    initializeAuth();
  }, [dispatch]);

  // Show a loader only when no previously stored user is available.
  if (isInitializing && !cachedUser) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-lg font-medium">
          Checking authentication...
        </p>
      </div>
    );
  }

  // Keep the existing application visible during authentication checks.
  return <>{children}</>;
}

export default AuthInitializer;
