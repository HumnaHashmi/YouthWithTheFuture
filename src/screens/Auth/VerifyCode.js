import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  BackHandler,
  Keyboard,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import { useRoute } from '@react-navigation/native';
import {
  useVerifyAuthCodeMutation,
  useResendAuthCodeMutation,
} from '../../api/authApi';
import OtpVerificationView from '../../components/auth/VerificationView';
const VerifyCode = () => {
  const navigation = useNavigation();
  const [otp, setOtp] = useState('');
  const route = useRoute();
  const { email } = route.params || {};

  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        console.log('Back button pressed');
        navigation.navigate('Login');
        return true;
      },
    );

    return () => backHandler.remove();
  }, [navigation]);

  const [verifyAuthCode, { isLoading: verifyLoading }] =
    useVerifyAuthCodeMutation();
  const [resendAuthCode, { isLoading: resendLoading }] =
    useResendAuthCodeMutation();

  const [timer, setTimer] = useState(60);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer(prev => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [timer]);

  const formatTime = seconds => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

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
      const response = await verifyAuthCode({
        authCodeTypeId: 1,
        userEmail: email,
        authCode: otp,
      }).unwrap();

      if (response?.statusCode === 200) {
        Toast.show({
          type: 'success',
          text1: 'Verification Successful',
          text2: 'You can now reset your password.',
          position: 'bottom',
        });
        navigation.navigate('ResetPassword', { email });
      } else {
        Toast.show({
          type: 'error',
          text1: 'Verification Failed',
          text2: response?.message,
          position: 'bottom',
        });
      }
    } catch (error) {
      Toast.show({
        type: 'error',
        text1: 'Verification Failed',
        text2: error?.data?.message || error?.message || 'Something went wrong',
        position: 'bottom',
      });
    }
  };

  const handleResend = async () => {
    try {
      const payload = {
        emailAddress: email,
        AuthCodeTypeId: 1,
      };
      console.log('Resend Payload:', payload);
      const response = await resendAuthCode(payload).unwrap();
      console.log('Resend Response:', response);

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
      console.log('Resend Error:', error);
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
      title="Enter a Code"
      description="Please enter the verification code sent to your "
      email={email}
      otp={otp}
      setOtp={setOtp}
      timer={timer}
      resendLoading={resendLoading}
      verifyLoading={verifyLoading}
      handleResend={handleResend}
      handleVerify={handleVerify}
      formatTime={formatTime}
    />
  );
};

export default VerifyCode;
