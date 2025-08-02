import {createContext, FC, PropsWithChildren, useEffect, useState} from 'react';
import UserService, {UserLoginCredential} from './UserService';
import {jwtDecode} from 'jwt-decode';

type UserDataType = {username: string; role: string};

export type AuthContextType = {
  isLoggedIn: boolean;
  userData: UserDataType;
  login: (credential: UserLoginCredential) => Promise<any>;
  clearUserData: () => void;
};

const AuthContextDefault = {
  isLoggedIn: false,
  userData: {username: 'Guest', role: 'Guest'},
  login: async (_credential: UserLoginCredential) => {
    return Promise<any>;
  },
  clearUserData: () => {},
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

  const login = async (credentials: UserLoginCredential): Promise<any> => {
    return await UserService.userLogin(credentials)
      .then((response: any) => {
        if (response.status === 200) {
          const token = response.data.token;
          localStorage.setItem('jwt_token', token);
          const decode: {username: string; roles: string[]} = jwtDecode(token);

          setIsLoggedIn(true);
          setUserData({username: decode.username, role: decode.roles[0]});

          return response;
        }
      })
      .catch(error => {
        return error;
      });
  };

  // clear user data and token from localstorage
  const clearUserData = (): void => {
    localStorage.removeItem('jwt_token');
    setIsLoggedIn(false);
    setUserData({username: 'Guest', role: 'Guest'});
  };

  const AuthContextValue: AuthContextType = {
    isLoggedIn: isLoggedIn,
    userData: userData,
    login: login,
    clearUserData: clearUserData,
  };

  return (
    <AuthContext.Provider value={AuthContextValue}>
      {token === null ? children : null}
      {token !== null && isLoggedIn ? children : null}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
