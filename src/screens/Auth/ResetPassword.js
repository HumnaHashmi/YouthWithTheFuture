import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Feather from 'react-native-vector-icons/Feather';
import Button from '../../components/ui/Button';
import GoBack from '../../components/ui/GoBack';
import { COLORS, FONTS, Metrix } from '../../constants';
import Octicons from 'react-native-vector-icons/Octicons';
import Toast from 'react-native-toast-message';
import useForm from '../../hooks/useForm';
import { validateResetPassword } from '../../utils/validators';
import { useResetPasswordMutation } from '../../api/authApi';
import { useRoute } from '@react-navigation/native';


const ResetPassword = () => {
  const navigation = useNavigation();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resetPassword,{isLoading}] = useResetPasswordMutation();
  const route = useRoute();
  const { email } = route.params || {};

  const { values, handleChange, handleSubmit, errors } = useForm(
    {
      password: '',
      confirmPassword: '',
    },
    validateResetPassword, // validate password & confirm password
    async () => {
      try {
        const payload = {
          emailTypeId: 2,
          userEmail: email,
          newPassword: values.password,
          confirmPassword: values.confirmPassword,
        };

        const response = await resetPassword(payload).unwrap();

        if (response?.statusCode === 200) {
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Password updated successfully!',
            position: 'bottom',
          });
          navigation.navigate('Login');
        } else {
          Toast.show({
            type: 'error',
            text1: 'Reset Failed',
            text2: response?.message || 'Unable to reset password.',
            position: 'bottom',
          });
        }
      } catch (error) {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: error?.data?.message || error?.message || 'Unable to reset password.',
          position: 'bottom',
        });
      }
    }
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* <GoBack /> */}

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.description}>
            Please enter your new password below.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* New Password */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>New Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Enter a new password"
                placeholderTextColor={COLORS.subText}
               value={values.password}
                onChangeText={(text) => handleChange('password', text)}
                secureTextEntry={!showPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Octicons
              name={showPassword ? 'eye' : 'eye-closed'}
                  size={18}
                  color={COLORS.subText}
                />
              </TouchableOpacity>

            </View>
                        {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

          </View>

          {/* Confirm Password */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Confirm Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Confirm password"
                placeholderTextColor={COLORS.subText}
                  value={values.confirmPassword}
                onChangeText={(text) => handleChange('confirmPassword', text)}
       
                secureTextEntry={!showConfirmPassword}
              />
              <TouchableOpacity
                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                style={styles.eyeIcon}
              >
                <Octicons
                  name={showConfirmPassword ? 'eye' : 'eye-closed'}
                  size={18}
                  color={COLORS.subText}
                />
              </TouchableOpacity>
            </View>
                        {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

          </View>

          {/* Next Button */}
          <View style={styles.buttonContainer}>
            <Button
              text="Update Password"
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
  },
  content: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
    marginTop: Metrix.VerticalSize(70),
  },
  header: {
    marginBottom: Metrix.VerticalSize(40),
  },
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
    paddingHorizontal: Metrix.HorizontalSize(15),
    paddingVertical: Metrix.VerticalSize(10),
    borderWidth: 1,
    borderColor: '#E8E8E8',
    flexDirection: 'row',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  eyeIcon: {
    marginLeft: Metrix.HorizontalSize(10),
  },
  buttonContainer: {
    marginTop: Metrix.VerticalSize(20),
  },
    errorText: { color: 'red', fontSize: Metrix.FontExtraSmall, marginTop: 4, marginLeft: Metrix.HorizontalSize(12) },

});

export default ResetPassword;
