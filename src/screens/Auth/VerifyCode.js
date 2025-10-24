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
const VerifyCode = () => {
  const navigation = useNavigation();
  const [code, setCode] = useState('');
  const [timer, setTimer] = useState(120); // 2 minutes countdown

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

 const Next = () => {
    if (code.trim().length === 0) {
      Toast.show({
        type: 'error',
        text1: 'Code Required',
        text2: 'Please enter a verification code.',
        position: 'bottom',
      });
      return;
    }

    // If code is entered, show success toast and navigate
    Toast.show({
      type: 'success',
      text1: 'Success',
      text2: 'Verification successful!',
      position: 'bottom',
    });
    navigation.navigate('ResetPassword');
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
            Please enter the verification code sent to your email address.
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
                value={code}
                onChangeText={setCode}
                keyboardType="numeric"
              />
            </View>
          </View>

          {/* Resend Code */}
               <View style={styles.resendWrapper}>
                 <Text style={styles.resendText}>Didn't Get The Code? </Text>
             <TouchableOpacity 
             disabled={timer > 0}
             onPress={() => {
               setTimer(120); // reset timer
               Toast.show({
                 type: 'success',
                 text1: 'Code Resent',
                 text2: 'We’ve sent a new verification code to your email.',
                 position: 'bottom',
               });
             }}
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
              onPress={Next}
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
});

export default VerifyCode;
