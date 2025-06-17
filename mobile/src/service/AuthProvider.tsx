import {createContext, FC, PropsWithChildren, useEffect, useState} from 'react';
import UserService, {UserLoginCredential} from './UserService';
import {jwtDecode} from 'jwt-decode';
import AsyncStorage from '@react-native-async-storage/async-storage';

type UserDataType = {username: string; role: string};

export type AuthContextType = {
  isLoggedIn: boolean;
  userData: UserDataType;
  login: (credential: UserLoginCredential) => Promise<any>;
  clearUserData: () => void;
  logout: () => boolean;
  hasAccess: (allowedRoles: Array<string>) => boolean;
};

const AuthContextDefault = {
  isLoggedIn: false,
  userData: {username: '', role: ''},
  login: async (_credential: UserLoginCredential) => {
    Promise<any>;
  },
  clearUserData: () => {},
  logout: () => false,
  hasAccess: ([]) => false,
};

export const AuthContext = createContext<AuthContextType>(AuthContextDefault);

const AuthProvider: FC<PropsWithChildren> = ({children}: PropsWithChildren) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userData, setUserData] = useState<UserDataType>({username: '', role: ''});

  // call user service to make login request
  const login = async (credentials: UserLoginCredential) => {
    try {
      const response = await UserService.userLogin(credentials);

      if (response.status === 200) {
        const token = await response.data.token;
        const decode: any = jwtDecode(token);

        storeToken(token);
        setUserData({username: decode.username, role: decode.roles[0]});
        setIsLoggedIn(true);

        return {status: 200, message: 'login successful', role: decode.roles[0]};
      }

      if (response.status === 401) {
        return {status: 401, message: response.data.code};
      }
    } catch (error) {
      return {status: 500, message: 'Internal Server Error Occurred!'};
    }
  };

  const logout = (): boolean => {
    clearUserData();

    if (!isLoggedIn) {
      return true;
    }

    return false;
  };

  // storing jwt token in asyncStorage
  const storeToken = async (token: string): Promise<boolean> => {
    try {
      const isStored = await AsyncStorage.setItem('jwt_token', token);
      if (getToken != null) {
        return true;
      }
      return false;
    } catch (error) {
      return false;
    }
  };

  // get jwt token from AsyncStorage
  const getToken = async (): Promise<string | null> => {
    try {
      const token = await AsyncStorage.getItem('jwt_token');
      if (token !== null) {
        return token;
      }
    } catch (e) {
      console.error(e);
    }
    return null;
  };

  // clear user data and token from AsyncStorage
  const clearUserData = (): void => {
    removeToken();
    setIsLoggedIn(false);
    setUserData({username: '', role: ''});
  };

  const hasAccess = (allowedRoles: Array<string>): boolean => {
    return isLoggedIn && allowedRoles.includes(userData.role);
  };

  // remove token from AsyncStorage
  const removeToken = async () => {
    await AsyncStorage.removeItem('jwt_token');
  };

  const AuthContextValue: AuthContextType = {
    isLoggedIn: isLoggedIn,
    userData: userData,
    login: login,
    clearUserData: clearUserData,
    logout: logout,
    hasAccess: hasAccess,
  };

  return <AuthContext.Provider value={AuthContextValue}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
