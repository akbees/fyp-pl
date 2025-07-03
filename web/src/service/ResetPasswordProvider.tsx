import {createContext, FC, PropsWithChildren, useState} from 'react';
import UserService from './UserService';

export type ResetPasswordContextType = {
  step: Number;
  email: string;
  otp: string;
  setStep: (value: number) => void;
  setEmail: (value: string) => void;
  setOtp: (value: string) => void;
  findAccount: (data: {email: string}) => Promise<Object>;
  validateOTP: (value: {email: string; otp: string}) => Promise<Object>;
  resetPassword: (value: {
    email: string;
    otp: string;
    password: string;
  }) => Promise<Object>;
};

const ContextDefaultValue = {
  step: 0,
  email: '',
  otp: '',
  setStep: (_value: number) => {},
  setEmail: (_value: string) => {},
  setOtp: (_value: string) => {},
  findAccount: async (_data: {email: string}) => Promise.resolve({}),
  validateOTP: async (_value: {email: string; otp: string}) => Promise.resolve({}),
  resetPassword: async (_value: {email: string; otp: string; password: string}) =>
    Promise.resolve({}),
};

export const ResetPasswordContext =
  createContext<ResetPasswordContextType>(ContextDefaultValue);

const ResetPasswordProvider: FC<PropsWithChildren> = ({children}: PropsWithChildren) => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(0);

  const findAccount = async (data: {email: string}) => {
    return await UserService.sentOTP(data);
  };

  const validateOtp = async (data: {email: string; otp: string}) => {
    return await UserService.validateOTP(data);
  };

  const resetPassword = async (data: {email: string; otp: string; password: string}) => {
    return await UserService.resetPassword(data);
  };

  const ContextValue: ResetPasswordContextType = {
    step: step,
    email: email,
    otp: otp,
    setStep: setStep,
    setEmail: setEmail,
    setOtp: setOtp,
    findAccount: findAccount,
    validateOTP: validateOtp,
    resetPassword: resetPassword,
  };

  return (
    <ResetPasswordContext.Provider value={ContextValue}>
      {children}
    </ResetPasswordContext.Provider>
  );
};

export default ResetPasswordProvider;
