import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from '../../components/ui/Button';
import GoBack from '../../components/ui/GoBack';
import Toast from 'react-native-toast-message';

const OtpScreen = ({ navigation ,setIsAuthenticated}) => {
  const [otp, setOtp] = useState('');

  const handleVerify = () => {
    setIsAuthenticated(true);
    // if (otp.trim().length < 4) {
    //   Toast.show({
    //     type: 'error',
    //     text1: 'Invalid Code',
    //     text2: 'Please enter a valid 4-digit code.',
    //     position: 'bottom',
    //   });
    //   return;
    // }

    Toast.show({
      type: 'success',
      text1: 'Success',
      text2: 'OTP Verified Successfully!',
      position: 'bottom',
    });

    // Navigate to Home after success

    navigation.navigate('Home');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <GoBack />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Verify Code</Text>
          <Text style={styles.description}>
            Enter the 4-digit verification code sent to your email.
          </Text>
        </View>

        {/* OTP Input */}
        <View style={styles.form}>
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Verification Code</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Enter code"
                placeholderTextColor={COLORS.subText}
                value={otp}
                onChangeText={setOtp}
                keyboardType="number-pad"
                maxLength={4}
              />
            </View>
          </View>

          {/* Verify Button */}
          <View style={styles.buttonContainer}>
            <Button text="Verify" onPress={handleVerify} />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: Metrix.VerticalSize(20),
  },
  content: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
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
    fontSize: Metrix.FontSmalls,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    lineHeight: Metrix.VerticalSize(24),
  },
  form: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: Metrix.VerticalSize(12),
  },
  inputLabel: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroySemiBold,
    fontWeight: '700',
    color: COLORS.primaryText,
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
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
    textAlign: 'center',
    // letterSpacing: 5,
  },
  buttonContainer: {
    marginTop: Metrix.VerticalSize(20),
  },
});

export default OtpScreen;
