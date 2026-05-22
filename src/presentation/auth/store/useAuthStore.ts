import {
  authLogin,
  authRegister,
  checkStatus,
} from "@/core/auth/actions/auth-actions";
import { User } from "@/core/auth/interfaces/user";
import { create } from "zustand";
import { SecureStorageAdapter } from "../../../../helpers/adapters/secure-storage.adapter";

export type AuthStatus = "authenticated" | "unauthenticated" | "checking";

export interface AuthState {
  // Properties
  status: AuthStatus;
  token?: string;
  user?: User;

  // Methods / Actions
  register: (
    fullName: string,
    email: string,
    password: string,
  ) => Promise<boolean>;
  login: (email: string, password: string) => Promise<boolean>;
  changeStatus: (token?: string, user?: User) => Promise<boolean>;
  checkStatus: () => Promise<boolean>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>()((set, get) => ({
  status: "checking",
  token: undefined,
  user: undefined,

  register: async (fullName: string, email: string, password: string) => {
    const resp = await authRegister(fullName, email, password);
    return get().changeStatus(resp?.token, resp?.user);
  },

  login: async (email: string, password: string) => {
    const resp = await authLogin(email, password);
    return get().changeStatus(resp?.token, resp?.user);
  },

  changeStatus: async (token?: string, user?: User) => {
    if (!token || !user) {
      set({ status: "unauthenticated", token: undefined, user: undefined });
      await SecureStorageAdapter.deleteItem("token");
      return false;
    }

    set({ status: "authenticated", token: token, user: user });

    await SecureStorageAdapter.setItem("token", token);

    return true;
  },

  checkStatus: async () => {
    const resp = await checkStatus();
    return get().changeStatus(resp?.token, resp?.user);
  },

  logout: async () => {
    SecureStorageAdapter.deleteItem("token");
    set({ status: "unauthenticated", token: undefined, user: undefined });
  },
}));
