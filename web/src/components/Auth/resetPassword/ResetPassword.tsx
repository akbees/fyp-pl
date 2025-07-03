import {useContext} from 'react';
import FindAccountForm from './FindAccountForm';
import NewPasswordForm from './NewPasswordForm';
import OTPVerificationForm from './OTPVerificationForm';
import {ResetPasswordContext} from '../../../service/ResetPasswordProvider';

const ResetPassword = () => {
  const {step, email, otp} = useContext(ResetPasswordContext);

  return (
    <>
      {step === 0 && <FindAccountForm />}
      {step === 1 && <OTPVerificationForm />}
      {step === 2 && <NewPasswordForm />}
      {'step: ' + step}
      <br />
      {'email: ' + email}
      <br />
      {'OTP: ' + otp}
    </>
  );
};

export default ResetPassword;
