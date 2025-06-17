import { createContext, FC, PropsWithChildren, useEffect, useState } from "react";
import UserService, { UserLoginCredential } from "./UserService";
import { jwtDecode } from "jwt-decode";

type UserDataType = { username: string; role: string };

export type AuthContextType = {
  isLoggedIn: boolean;
  userData: UserDataType;
  login: (credential: UserLoginCredential) => Promise<any>;
  clearUserData: () => void;
};

const AuthContextDefault = {
  isLoggedIn: false,
  userData: { username: "", role: "" },
  login: async (_credential: UserLoginCredential) => {
    Promise<any>;
  },
  clearUserData: () => {},
};

export const AuthContext = createContext<AuthContextType>(AuthContextDefault);

const AuthProvider: FC<PropsWithChildren> = ({ children }: PropsWithChildren) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userData, setUserData] = useState<UserDataType>({ username: "", role: "" });

  useEffect(() => {
    const token = localStorage.getItem("jwt_token");
    if (token != null) {
      const decode: any = jwtDecode(token);

      setIsLoggedIn(true);
      setUserData({ username: decode.username, role: decode.roles[0] });
    }
  }, []);

  const login = async (credentials: UserLoginCredential) => {
    try {
      const response = await UserService.userLogin(credentials);

      if (response.status === 200) {
        const token = await response.data.token;
        localStorage.setItem("jwt_token", token);
        const decode: any = jwtDecode(token);

        setIsLoggedIn(true);
        setUserData({ username: decode.username, role: decode.roles[0] });

        return { status: 200, message: "login successful", role: decode.roles[0] };
      }
    } catch (error: any) {
      if (error.status === 401) {
        return { status: error.status, message: error.response.data.message };
      }

      return { status: 500, message: "Internal Server Error Occurred" };
    }
  };

  // clear user data and token from localstorage
  const clearUserData = (): void => {
    localStorage.removeItem("jwt_token");
    setIsLoggedIn(false);
    setUserData({ username: "", role: "" });
  };

  const AuthContextValue: AuthContextType = {
    isLoggedIn: isLoggedIn,
    userData: userData,
    login: login,
    clearUserData: clearUserData,
  };

  return <AuthContext.Provider value={AuthContextValue}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
