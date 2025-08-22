import React, {createContext, FC, PropsWithChildren, useEffect, useState} from 'react';
import UserService, {UserLoginCredential} from './UserService';
import {jwtDecode} from 'jwt-decode';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {useNavigation} from '@react-navigation/native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {BottomTabNavParamList} from '../navigation/BottomTabNavigation';

type UserDataType = {email: string; role: string};

export type AuthContextType = {
  isLoggedIn: boolean;
  userData: UserDataType;
  login: (credential: UserLoginCredential) => Promise<any>;
  logout: () => void;
  hasAccess: (allowedRoles: Array<string>) => boolean;
  refreshToken: (token: string) => void;
};

const AuthContextDefault = {
  isLoggedIn: false,
  userData: {email: '', role: ''},
  login: async (_credential: UserLoginCredential) => {
    Promise<any>;
  },
  logout: () => {},
  hasAccess: ([]) => false,
  refreshToken: (_token: string) => {},
};

const userDataDefault = {
  email: '',
  role: '',
};

export const AuthContext = createContext<AuthContextType>(AuthContextDefault);

const AuthProvider: FC<PropsWithChildren> = ({children}: PropsWithChildren) => {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(false);
  const [userData, setUserData] = useState<UserDataType>(userDataDefault);

  const bottomTabNavigation =
    useNavigation<BottomTabNavigationProp<BottomTabNavParamList>>();

  useEffect(() => {
    setLoginState();
  }, []);

  useEffect(() => {
    if (!isLoggedIn) {
      bottomTabNavigation.reset({
        index: 0,
        routes: [{name: 'Main'}],
      });
    }
  }, [bottomTabNavigation, isLoggedIn]);

  const setLoginState = async () => {
    const token = await getToken();

    // set login status if has token
    if (token !== null) {
      const decode: any = jwtDecode(token);
      setIsLoggedIn(true);
      setUserData({email: decode.username, role: decode.roles[0]});
    }
  };

  // storing jwt token in asyncStorage
  const storeToken = async (token: string): Promise<boolean> => {
    try {
      await AsyncStorage.setItem('jwt_token', token);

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

  // remove token from AsyncStorage
  const removeToken = async () => {
    await AsyncStorage.removeItem('jwt_token');
  };

  // call user service to make login request
  const login = async (credentials: UserLoginCredential) => {
    return await UserService.userLogin(credentials)
      .then(response => {
        if (response.status === 200) {
          const token = response.data.token;
          const decode: any = jwtDecode(token);

          storeToken(token);
          setUserData({email: decode.username, role: decode.roles[0]});
          setIsLoggedIn(true);

          return response;
        }
      })
      .catch(error => {
        return error;
      });
  };

  // clear user data and token from AsyncStorage
  const logout = (): void => {
    setIsLoggedIn(_prev => false);
    setUserData(_prev => userDataDefault);
    removeToken();
  };

  // check if user has access by user role
  const hasAccess = (allowedRoles: Array<string>): boolean => {
    return isLoggedIn && allowedRoles.includes(userData.role);
  };

  // replace token with a new valid token
  const refreshToken = async (newToken: string) => {
    const isStored = await storeToken(newToken);

    if (isStored) {
      setLoginState();
    }
  };

  const AuthContextValue: AuthContextType = {
    isLoggedIn: isLoggedIn,
    userData: userData,
    login: login,
    logout: logout,
    hasAccess: hasAccess,
    refreshToken: refreshToken,
  };

  return <AuthContext.Provider value={AuthContextValue}>{children}</AuthContext.Provider>;
};

export default AuthProvider;
