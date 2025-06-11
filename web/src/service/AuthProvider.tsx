import { createContext, FC, PropsWithChildren, useState } from "react";
import UserService, { UserLoginCredential } from "./UserService";
import { jwtDecode } from "jwt-decode";

export type AuthContextType = {
  isLoggedIn: boolean;
  role: string;
  username: string;
  login: (credential: UserLoginCredential) => Promise<any>;
  clearUserData: () => boolean;
};

const AuthContextDefault = {
  isLoggedIn: false,
  role: "",
  username: "",
  login: async (_credential: UserLoginCredential) => {
    Promise<any>;
  },
  clearUserData: () => false,
};

export const AuthContext = createContext<AuthContextType>(AuthContextDefault);

const AuthProvider: FC<PropsWithChildren> = ({ children }: PropsWithChildren) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [role, setRole] = useState<string>("");
  const [username, setUsername] = useState<string>("");

  const login = async (credentials: UserLoginCredential) => {
    const response = await UserService.userLogin(credentials);

    if (response.status === 200) {
      const token = await response.data.token;
      localStorage.setItem("jwt_token", token);
      const decode: any = jwtDecode(token);

      setIsLoggedIn(true);
      setRole((_prev) => decode.roles[0]);
      setUsername((_prev) => decode.username);

      return { status: 200, message: "login successful", role: decode.roles[0] };
    }

    if (response.status === 401) {
      return { status: 401, message: response.data.code };
    }

    return { status: 500, message: response.data.code };
  };

  // clear user data and token from localstorage
  const clearUserData = (): boolean => {
    setIsLoggedIn(false);
    setRole((_prev) => "");
    setUsername((_prev) => "");
    localStorage.removeItem("jwt_token");

    const token = localStorage.getItem("jwt_token");

    return !isLoggedIn && role == "" && username == "" && token == null ? true : false;
  };

  const AuthContextValue: AuthUserContextType = {
    isLoggedIn: isLoggedIn,
    username: username,
    role: role,
    login: login,
    clearUserData: clearUserData,
  };

  return <AuthContext.Provider value={AuthContextValue}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
