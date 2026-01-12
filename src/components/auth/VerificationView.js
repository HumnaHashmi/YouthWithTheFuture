import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import OTPTextInput from 'react-native-otp-textinput';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from '../ui/Button';
import GoBack from '../ui/GoBack';

const OtpVerificationView = ({
  title,
  description,
  email,
  otp,
  setOtp,
  timer,
  resendLoading,
  verifyLoading,
  formatTime,
  handleResend,
  handleVerify,
}) => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <GoBack />

          <Text style={styles.title}>{title}</Text>
          <Text style={styles.description}>
            {description}
            {email ? (
              <Text style={{ fontWeight: '600' }}> ({email})</Text>
            ) : null}
            .
          </Text>
        </View>

        {/* OTP Input */}
        <View style={styles.otpContainer}>
          <OTPTextInput
            inputCount={4}
            handleTextChange={text => setOtp(text)}
            defaultValue={otp}
            tintColor={COLORS.primary}
            offTintColor="#E8E8E8"
            textInputStyle={styles.otpInput}
          />
        </View>

        <View style={styles.resendWrapper}>
          <Text style={styles.resendText}>Didn't Get The Code? </Text>
          <TouchableOpacity
            disabled={timer > 0 || resendLoading}
            onPress={handleResend}
          >
            <Text
              style={[
                styles.resendLink,
                { opacity: timer > 0 || resendLoading ? 0.5 : 1 },
              ]}
            >
              {resendLoading ? 'Sending...' : 'Resend Code'}
            </Text>
          </TouchableOpacity>

          {timer > 0 && <Text style={styles.timer}>{formatTime(timer)}</Text>}
        </View>

        {/* Verify Button */}
        <View style={styles.buttonContainer}>
          <Button
            text="Verify"
            loading={verifyLoading}
            disabled={resendLoading}
            onPress={handleVerify}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default OtpVerificationView;
const styles = StyleSheet.create({
  container: {
    flex: 1,
    // backgroundColor: COLORS.white,
  },
  content: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
    marginTop: Metrix.VerticalSize(20),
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
    textDecorationLine: 'underline',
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
