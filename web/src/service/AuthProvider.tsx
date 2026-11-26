import {createContext, FC, PropsWithChildren, useEffect, useState} from 'react';
import {UserLoginCredential} from './UserService';
import {jwtDecode} from 'jwt-decode';

type UserDataType = {username: string; role: string};

export type AuthContextType = {
  isLoggedIn: boolean;
  userData: UserDataType;
  clearUserData: () => void;
  refreshToken: (token: string) => void;
};

const AuthContextDefault = {
  isLoggedIn: false,
  userData: {username: 'Guest', role: 'Guest'},
  login: async (_credential: UserLoginCredential) => {
    return Promise<any>;
  },
  clearUserData: () => {},
  refreshToken: (_token: string) => {},
};

export const AuthContext = createContext<AuthContextType>(AuthContextDefault);

const AuthProvider: FC<PropsWithChildren> = ({children}: PropsWithChildren) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userData, setUserData] = useState<UserDataType>({
    username: 'Guest',
    role: 'Guest',
  });
  const token = localStorage.getItem('jwt_token');

  useEffect(() => {
    if (token != null && !isLoggedIn) {
      const decode: {username: string; roles: string[]} = jwtDecode(token);

      setIsLoggedIn(true);
      setUserData({username: decode.username, role: decode.roles[0]});
    }
  }, []);

  // clear user data and token from localstorage
  const clearUserData = (): void => {
    setIsLoggedIn(false);
    setUserData({username: 'Guest', role: 'Guest'});
    localStorage.removeItem('jwt_token');

    window.location.href = '/login';
  };

  // replace token with a new valid token
  const refreshToken = async (newToken: string) => {
    localStorage.setItem('jwt_token', newToken);
  };

  const AuthContextValue: AuthContextType = {
    isLoggedIn: isLoggedIn,
    userData: userData,
    clearUserData: clearUserData,
    refreshToken: refreshToken,
  };

  return (
    <AuthContext.Provider value={AuthContextValue}>
      {token === null ? children : null}
      {token !== null && isLoggedIn ? children : null}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
