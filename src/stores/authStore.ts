import { create } from "zustand";
import { persist } from "zustand/middleware";
import { authApi } from "@/api";

export interface AuthUser {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  type?: string;
  status?: string;
  profile_picture_id?: string | null;
  profile_picture?: string | null;
  profilePictureUrl?: string;
  created_at?: string;
  updated_at?: string;
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  login: (token: string) => void;
  setUser: (user: AuthUser) => void;
  fetchCurrentUser: () => Promise<void>;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      isAuthenticated: false,

      login: (token: string) => {
        set({ token, isAuthenticated: true });
      },

      setUser: (user: AuthUser) => {
        set({ user, isAuthenticated: true });
      },

      fetchCurrentUser: async () => {
        const token = get().token;
        if (!token) return;
        try {
          const user = await authApi.getCurrentUser(token);
          set({ user, isAuthenticated: true });
        } catch (error) {
          set({
            token: null,
            user: null,
            isAuthenticated: false,
          });
        }
      },

      logout: () => {
        set({
          token: null,
          user: null,
          isAuthenticated: false,
        });
      },
    }),
    {
      name: "auth-storage",
      partialize: (state) => ({
        token: state.token,
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    },
  ),
);
