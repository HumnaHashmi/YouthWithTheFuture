import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  BackHandler,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Button from '../../components/ui/Button';
import { COLORS, FONTS, Metrix } from '../../constants';
import GoBack from '../../components/ui/GoBack';
import Toast from 'react-native-toast-message';
import { useRoute } from '@react-navigation/native';
import useForm from '../../hooks/useForm';
import { validateVerifyCode } from '../../utils/validators';
import { useVerifyAuthCodeMutation, useResendAuthCodeMutation} from '../../api/authApi';
const VerifyCode = () => {
  const navigation = useNavigation();
  const [code, setCode] = useState('');
  const [timer, setTimer] = useState(120); // 2 minutes countdown
  const route = useRoute();
  const { email } = route.params || {}; 
useEffect(() => {
  if (timer > 0) {
    const interval = setInterval(() => {
      setTimer((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }
}, [timer]);

useEffect(() => {
  const backHandler = BackHandler.addEventListener(
    'hardwareBackPress',
    () => {
      console.log("Back button pressed");
      navigation.navigate('Login'); 
      return true; // prevent default back action
    }
  );

  return () => backHandler.remove();
}, [navigation]);


  // Format timer into mm:ss
  const formatTime = (seconds) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? `0${s}` : s}`;
  };
  const [verifyAuthCode] = useVerifyAuthCodeMutation();
  const [resendAuthCode, { isLoading: resendLoading }] = useResendAuthCodeMutation();

 const { values, handleChange, handleSubmit, errors } = useForm(
    { code: '' },
    validateVerifyCode,
    async () => {
      try {
        const payload = {
          authCodeTypeId: 1,
          userEmail: email,
          authCode: values.code,
        };
        const response = await verifyAuthCode(payload).unwrap();

        if (response?.statusCode === 200) {
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Verification Successful!',
            position: 'bottom',
          });
          navigation.navigate('ResetPassword', { email });
        } else {
          Toast.show({
            type: 'error',
            text1: 'Verification Failed',
            text2: response?.message || 'Invalid verification code.',
            position: 'bottom',
          });
        }
      } catch (error) {
        Toast.show({
          type: 'error',
          text1: 'Verification Failed',
          text2: error?.data?.message || error?.message || 'Unable to verify code.',
          position: 'bottom',
        });
      }
    }
  );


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
      console.log('Resend Error:', error);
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
        {/* Back Button */}
        {/* <GoBack /> */}

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Enter a Code</Text>
          <Text style={styles.description}>
            Please enter the verification code sent to your {email}.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Code Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Enter Code</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Enter code"
                placeholderTextColor={COLORS.subText}
                 value={values.code}                  // use values.code from useForm
      onChangeText={(text) => handleChange('code', text)}  // update useForm state
  
                keyboardType="numeric"
              />
            </View>
                      {errors.code && <Text style={styles.errorText}>{errors.code}</Text>}

          </View>

          {/* Resend Code */}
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
          {/* Next Button */}
          <View style={styles.buttonContainer}>
            <Button
              text="Next"
              loading={resendLoading}
              disabled={resendLoading}
              onPress={handleSubmit}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, paddingHorizontal: Metrix.HorizontalSize(20) ,marginTop: Metrix.VerticalSize(70)},
  header: { marginBottom: Metrix.VerticalSize(40) },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(15),
  },
  description: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    lineHeight: Metrix.VerticalSize(24),
  },
  form: { flex: 1 },
  inputContainer: { marginBottom: Metrix.VerticalSize(12) },
  inputLabel: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primaryText,
    fontWeight: '700',
    marginBottom: Metrix.VerticalSize(8),
  },
  inputWrapper: {
    backgroundColor: COLORS.white,
    borderRadius: Metrix.Radius,
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(10),
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  input: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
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
  buttonContainer: { marginTop: Metrix.VerticalSize(20) },
    errorText: { color: 'red', fontSize: Metrix.FontExtraSmall, marginTop: 4, marginLeft: Metrix.HorizontalSize(12) },

});

export default VerifyCode;
