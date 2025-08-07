/**
 * Zustand store for managing authentication state and current user profile.
 */
import { create } from "zustand";

export const useUserStore = create((set) => ({
  user: null,
  token: null,
  // PUBLIC_INTERFACE
  /**
   * Set the authenticated user and token.
   * @param {any} user
   * @param {string} token
   */
  login(user, token) {
    set({ user, token });
  },
  // PUBLIC_INTERFACE
  /**
   * Clear user state to logout.
   */
  logout() {
    set({ user: null, token: null });
  },
}));
