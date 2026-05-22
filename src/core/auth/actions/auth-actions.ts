import { productsApi } from "@/core/api/productsApi";
import { User } from "../interfaces/user";

export interface AuthResponse {
  id: string;
  email: string;
  fullName: string;
  isActive: boolean;
  roles: string[];
  token: string;
}

const returnUserToken = (data: AuthResponse) => {
  const { id, email, fullName, isActive, roles, token } = data;

  const user: User = {
    id,
    email,
    fullName,
    isActive,
    roles,
  };
  return {
    user,
    token,
  };
};

export const authLogin = async (email: string, password: string) => {
  email = email.toLowerCase();

  try {
    const { data } = await productsApi.post<AuthResponse>("/auth/login", {
      email: email,
      password: password,
    });

    return returnUserToken(data);
  } catch (error) {
    console.log(error);
    // throw new Error("User and/or password are incorrect.");
    return null;
  }
};

export const checkStatus = async () => {
  try {
    const { data } = await productsApi.get<AuthResponse>("/auth/check-status");

    return returnUserToken(data);
  } catch (error) {
    console.log(error);
    return null;
  }
};

export const authRegister = async (
  fullName: string,
  email: string,
  password: string,
) => {
  email = email.toLowerCase();

  try {
    const { data } = await productsApi.post<AuthResponse>("/auth/register", {
      fullName: fullName,
      email: email,
      password: password,
    });

    return returnUserToken(data);
  } catch (error) {
    console.log(error);
    throw new Error(`User could not be registered. ${error}`);
  }
};
