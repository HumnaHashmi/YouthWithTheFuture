import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from '../../components/ui/Button';
import Toast from 'react-native-toast-message';
import OTPTextInput from 'react-native-otp-textinput';
import GoBack from '../../components/ui/GoBack';
import { useRoute } from '@react-navigation/native';
import { useVerifyAuthCodeMutation, useResendAuthCodeMutation} from '../../api/authApi';
const OtpScreen = ({ navigation, setIsAuthenticated }) => {
  const [otp, setOtp] = useState('');
  const [canResend, setCanResend] = useState(false);
  const route = useRoute();
  const { email } = route.params || {}; // 👈 receive email safely

   const [timer, setTimer] = useState(120); // 2 minutes countdown
 
 useEffect(() => {
   if (timer > 0) {
     const interval = setInterval(() => {
       setTimer((prev) => prev - 1);
     }, 1000);
     return () => clearInterval(interval);
   }
 }, [timer]);

  const [verifyAuthCode,{isLoading}] = useVerifyAuthCodeMutation();
  const [resendAuthCode, { isLoading: resendLoading }] = useResendAuthCodeMutation();

  const handleVerify = async () => {
    if (otp.trim().length < 4 || otp.trim().length===0) {
      Toast.show({
        type: 'error',
        text1: 'Code Required',
        text2: 'Please enter a valid 4-digit code.',
        position: 'bottom',
      });
      return;
    }
    try{
      const payload={
        authCodeTypeId: 3,
        userEmail: email,
        authCode: otp,

      }
      console.log("OTP Verification Payload:", payload);
      const response = await verifyAuthCode(payload).unwrap();
      console.log("OTP Verification Response:", response);
     if(response?.statusCode===200){

            Toast.show({
              type: 'success',
              text1: 'Success',
              text2: 'OTP Verified Successfully!',
              position: 'bottom',
            });
          setIsAuthenticated(true);

     }else{
          Toast.show({
            type: 'error',
            text1: 'Verification Failed',
            text2: response?.message || 'Invalid verification code.',
            position: 'bottom',
          });
     }

    }catch (error) {
      console.log('OTP Verification Error:', error);
      Toast.show({
        type: 'error',
        text1: 'Verification Failed',
        text2: (error?.data?.message) || error?.message || 'Unable to verify code.',
        position: 'bottom',
      });
    }


  };




  const formatTime = (seconds) => {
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
      setTimer(120);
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
      text2: error?.data?.message || error?.message || 'Unable to resend code.',
      position: 'bottom',
    });
  }
};

      

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
       <View style={styles.header}>
      <GoBack/>

  <Text style={styles.title}>Verify Your Email</Text>
  <Text style={styles.description}>
    Enter the 4-digit verification code sent to your email
  {email ? <Text style={{ fontWeight: '600' }}> ({email})</Text> : null}.
  </Text>
</View>

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          <OTPTextInput
            inputCount={4}
            handleTextChange={setOtp}
            tintColor={COLORS.primary}
            offTintColor="#E8E8E8"
            textInputStyle={styles.otpInput}
          />
        </View>

        <View style={styles.resendWrapper}>
          <Text style={styles.resendText}>Didn't Get The Code? </Text>
      <TouchableOpacity 
      disabled={timer > 0}
      onPress={handleResend}
    >
      <Text style={[
        styles.resendLink,
        { opacity: timer > 0 ? 0.5 : 1 }
      ]}>
        Resend Code
      </Text>
    </TouchableOpacity>


          {timer > 0 && <Text style={styles.timer}>{formatTime(timer)}</Text>}
        </View>

        {/* Verify Button */}
        <View style={styles.buttonContainer}>
          <Button text="Verify"
          loading={isLoading}
          disabled={isLoadingß}
          onPress={handleVerify} />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: COLORS.white,
  },
  content: { flex: 1, paddingHorizontal: Metrix.HorizontalSize(20) ,marginTop: Metrix.VerticalSize(20)},
  header: {
    marginBottom: Metrix.VerticalSize(40),
  },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontWeight: '700',
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(15),
  },
  description: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    lineHeight: Metrix.VerticalSize(24),
  },
  otpContainer: {
    marginBottom: Metrix.VerticalSize(20),
    alignItems: 'center',
  },
  otpInput: {
    borderBottomWidth: 2,
    borderRadius: 8,
    color: COLORS.primaryText,
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroySemiBold,
    width: 50,
    height: 60,
  },
   resendWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Metrix.VerticalSize(10),
  },
  resendText: {
    fontSize: Metrix.FontSmall,
    color: COLORS.primaryText,
    fontFamily: FONTS.GilroyRegular,
  },
  resendLink: {
    fontSize: Metrix.FontSmall,
    color: COLORS.primaryText,
    fontFamily: FONTS.GilroySemiBold,
    textDecorationLine:'underline'
  },
  timer: {
    fontSize: Metrix.FontSmall,
    color: COLORS.primary,
    fontFamily: FONTS.GilroySemiBold,
    marginLeft: Metrix.HorizontalSize(5),
  },
  buttonContainer: {
    marginTop: Metrix.VerticalSize(20),
  },
});

export default OtpScreen;
