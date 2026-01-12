import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import Button from '../components/ui/Button';
import GoBack from '../components/ui/GoBack';
import Octicons from 'react-native-vector-icons/Octicons';
import useForm from '../hooks/useForm';
import { useSelector } from 'react-redux';
import { validateCurrentPassword } from '../utils/validators';
import { useCheckCurrentPasswordMutation } from '../api/authApi';
import { current } from '@reduxjs/toolkit';

const ChangePassword = ({ navigation }) => {
  const [showPassword, setShowPassword] = useState(false);

  const [checkpassword, { isLoading }] = useCheckCurrentPasswordMutation();

  const { user } = useSelector(state => state.auth);

  const { values, handleChange, handleSubmit, errors, setErrors } = useForm(
    { currentPassword: '' },
    validateCurrentPassword,
    async () => {
      try {
        console.log('Calling API with:', {
          email: user.email,
          currentPassword: values.currentPassword,
        });
        const result = checkpassword({
          email: user.email,
          currentPassword: values.currentPassword,
        });
        console.log('Mutation object:', result);
        const response = await result.unwrap();
        console.log('API response:', response);

        if (response.statusCode === 200) {
          navigation.navigate('UpdatePassword');
        } else {
          // API returned wrong password
          setErrors({ password: 'Current password is incorrect' });
        }
      } catch (error) {
        setErrors({ password: 'Failed to verify password' });
      }
    },
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <GoBack />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Change Password</Text>
          <Text style={styles.description}>
            To keep your account safe, please verify your current password
            before setting a new one.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Current Password */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Current Password</Text>
            <View style={styles.inputWrapper}>
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor={COLORS.subText}
                value={values.currentPassword}
                onChangeText={text => handleChange('currentPassword', text)}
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
            {errors.currentPassword && (
              <Text style={styles.errorText}>{errors.currentPassword}</Text>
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
  errorText: {
    color: 'red',
    fontSize: Metrix.FontExtraSmall,
    marginTop: 4,
    marginLeft: Metrix.HorizontalSize(12),
  },
});

export default ChangePassword;
