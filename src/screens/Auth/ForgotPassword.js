import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  Keyboard,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from '../../components/ui/Button';
import GoBack from '../../components/ui/GoBack';
import Toast from 'react-native-toast-message';
import useForm from '../../hooks/useForm';
import { validateForgotPassword } from '../../utils/validators';
import { useForgotPasswordMutation } from '../../api/authApi';
const ForgotPassword = ({ navigation }) => {
  const [email, setEmail] = useState('');

  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const { values, handleChange, handleSubmit, errors } = useForm(
    { email: '' },
    validateForgotPassword,
    async () => {
      Keyboard.dismiss();
      try {
        const response = await forgotPassword({
          emailAddress: values.email,
        }).unwrap();
        if (response?.statusCode === 200) {
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Verification code sent to your email!',
            position: 'bottom',
          });
          navigation.navigate('VerifyCode', { email: values.email });
        } else {
          Toast.show({
            type: 'error',
            text1: 'Error',
            text2: response?.message || 'Failed to send reset email.',
            position: 'bottom',
          });
        }
      } catch (error) {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: error?.data?.message || 'Failed to send reset email.',
          position: 'bottom',
        });
      }
    },
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <GoBack />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Forgot Password?</Text>
          <Text style={styles.description}>
            Enter your registered email address and we’ll send you instructions
            to reset your password.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Enter your email address"
                placeholderTextColor={COLORS.subText}
                value={values.email}
                onChangeText={text => handleChange('email', text)}
                keyboardType="email-address"
                autoCapitalize="none"
              />
            </View>
            {errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
          </View>

          {/* Next Button */}
          <View style={styles.buttonContainer}>
            <Button
              text="Next"
              loading={isLoading}
              disabled={isLoading}
              onPress={handleSubmit}
            />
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
    fontSize: Metrix.FontSmall,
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
  },
  buttonContainer: {
    marginTop: Metrix.VerticalSize(20),
  },
  errorText: {
    color: 'red',
    fontSize: Metrix.FontExtraSmall,
    marginTop: 4,
    marginLeft: Metrix.HorizontalSize(9),
    marginLeft: Metrix.HorizontalSize(12),
  },
});

export default ForgotPassword;
