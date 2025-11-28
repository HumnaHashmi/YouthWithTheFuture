import React, { useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import Button from '../components/ui/Button';
import { useNavigation } from '@react-navigation/native';
import GoBack from '../components/ui/GoBack';
import Octicons from 'react-native-vector-icons/Octicons';
import useForm from '../hooks/useForm';
import { validateResetPassword } from '../utils/validators';
import Toast from 'react-native-toast-message';
import { useChangePasswordMutation } from '../api/authApi';
import { useSelector } from 'react-redux';
const UpdatePassword = () => {
  const navigation = useNavigation();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const {user}=useSelector((state)=>state.auth)
  console.log(user.email)
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

const [changePassword, { isLoading }] = useChangePasswordMutation();

  const { values, handleChange, handleSubmit, errors } = useForm(
    { password: '', confirmPassword: '' },
    validateResetPassword,
    async () => {
      try {
        const body = {
          emailTypeId: 2, // adjust according to backend
          userEmail:user.email,
          newPassword: values.password,
          confirmPassword: values.confirmPassword,
        };

        const response = await changePassword(body).unwrap();

        Toast.show({
          type: 'success',
          text1: 'Password Updated',
          text2: 'Your password has been successfully updated.',
          position: 'bottom',
        });

        navigation.navigate('Tabs', { screen: 'Profile' });
      } catch (error) {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: error?.data?.message || 'Failed to update password',
          position: 'bottom',
        });
      }
    }
  );


  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <GoBack />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Change Password</Text>
          <Text style={styles.description}>
          Create a new password for your account. Make sure it is strong and easy for you to remember.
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
                autoCapitalize="none"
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
                autoCapitalize="none"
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

          {/* Update Button */}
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
  },
  header: {
    marginBottom: Metrix.VerticalSize(40),
  },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight: "700",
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
    fontWeight: "700",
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

export default UpdatePassword;
