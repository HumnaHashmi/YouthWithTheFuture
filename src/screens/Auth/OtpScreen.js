import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from '../../components/ui/Button';
import Toast from 'react-native-toast-message';
import { useRoute } from '@react-navigation/native';
import {
  useVerifyAuthCodeMutation,
  useResendAuthCodeMutation,
} from '../../api/authApi';
import OtpVerificationView from '../../components/auth/VerificationView';
const OtpScreen = ({ navigation }) => {
  const [otp, setOtp] = useState('');
  const route = useRoute();
  const { email } = route.params || {};

  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const [verifyAuthCode, { isLoading: verifyLoading }] =
    useVerifyAuthCodeMutation();
  const [resendAuthCode, { isLoading: resendLoading }] =
    useResendAuthCodeMutation();

  const handleVerify = async () => {
    Keyboard.dismiss();
    if (otp.trim().length < 4 || otp.trim().length === 0) {
      Toast.show({
        type: 'error',
        text1: 'Code Required',
        text2: 'Please enter a valid 4-digit code.',
        position: 'bottom',
      });
      return;
    }
    try {
      const payload = {
        authCodeTypeId: 3,
        userEmail: email,
        authCode: otp,
      };
      console.log('OTP Verification Payload:', payload);
      const response = await verifyAuthCode(payload).unwrap();
      console.log('OTP Verification Response:', response);
      if (response?.statusCode === 200) {
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Email verified successfully. Please login to continue.',
          position: 'bottom',
        });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Verification Failed',
          text2: response?.message || 'Invalid verification code.',
          position: 'bottom',
        });
      }
    } catch (error) {
      console.log('OTP Verification Error:', error);
      Toast.show({
        type: 'error',
        text1: 'Verification Failed',
        text2:
          error?.data?.message || error?.message || 'Unable to verify code.',
        position: 'bottom',
      });
    }
  };

  const formatTime = seconds => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleResend = async () => {
    try {
      const payload = {
        emailAddress: email,
        AuthCodeTypeId: 1,
      };
      console.log('Resend OTP Payload:', payload);
      const response = await resendAuthCode(payload).unwrap();
      console.log('Resend OTP Response:', response);

      if (response?.statusCode === 200) {
        setTimer(60);
        Toast.show({
          type: 'success',
          text1: 'Code Resent',
          text2: 'We’ve sent a new verification code to your email.',
          position: 'bottom',
        });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Resend Failed',
          text2: response?.message || 'Unable to resend code.',
          position: 'bottom',
        });
      }
    } catch (error) {
      console.log('Resend OTP Error:', error);
      Toast.show({
        type: 'error',
        text1: 'Resend Failed',
        text2:
          error?.data?.message || error?.message || 'Unable to resend code.',
        position: 'bottom',
      });
    }
  };

  return (
    <OtpVerificationView
      title="Verify Your Email"
      description="Enter the 4-digit verification code sent to your email"
      email={email}
      otp={otp}
      setOtp={setOtp}
      timer={timer}
      formatTime={formatTime}
      handleResend={handleResend}
      handleVerify={handleVerify}
      verifyLoading={verifyLoading}
      resendLoading={resendLoading}
    />
  );
};

export default OtpScreen;
