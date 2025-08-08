import { View, Text } from 'react-native'
import React from 'react'
import useForm from '../../hooks/useForm';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '../../components/ui/Button';
import { COLORS, FONTS, Metrix } from '../../constants';
import { StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
const ResetPassword = () => {
    const navigation = useNavigation();
    const initialValues = {
    password: '',
    confirmPassword: '',
  };

  const validatePassword = (values) => {
    const errors = {};
    if (!values.password) {
      errors.password = 'Password is required';
    } else if (values.password.length < 6) {
      errors.password = 'Password must be at least 6 characters';
    }

    if (!values.confirmPassword) {
      errors.confirmPassword = 'Confirm Password is required';
    } else if (values.confirmPassword !== values.password) {
      errors.confirmPassword = 'Passwords do not match';
    }

    return errors;
  };

 

  const handleResetPassword = () => {
    // Handle reset password logic here
    navigation.navigate('Login'); // Navigate to Login screen
  };

  const { values, handleChange, handleSubmit, errors } = useForm(
    initialValues,
    validatePassword,
    handleResetPassword
  );

  const InputField = ({
    label,
    placeholder,
    value, 
    onChangeText, 
    error, 
    keyboardType = 'default'
  }) => (
    <View style={styles.inputContainer}>
      {label && <Text style={styles.inputLabel}>{label}</Text>}
      <View style={[styles.inputWrapper, error && styles.inputError]}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.subText}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Back Button */}
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
          activeOpacity={Metrix.ActiveOpacity}
        >
          <Text style={styles.backArrow}>←</Text>
        </TouchableOpacity>

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Reset Password</Text>
          <Text style={styles.description}>
            Please enter your new password below.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Email Input */}
          <InputField
            label="New Password"
            placeholder="Enter new password"
            value={values.password}
            onChangeText={(text) => handleChange('password', text)}
            error={errors.password}
            secureTextEntry
          />

          {/* Confirm Password Input */}
          <InputField
            label="Confirm Password"
            placeholder="Confirm new password"
            value={values.confirmPassword}
            onChangeText={(text) => handleChange('confirmPassword', text)}
            error={errors.confirmPassword}
            secureTextEntry
          />

          {/* Next Button */}
          <View style={styles.buttonContainer}>
            <Button 
              text="Next"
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
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  backButton: {
    width: Metrix.HorizontalSize(40),
    height: Metrix.VerticalSize(40),
    backgroundColor: COLORS.white,
    borderRadius: Metrix.LightRadius,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Metrix.VerticalSize(20),
    marginBottom: Metrix.VerticalSize(30),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  backArrow: {
    fontSize: Metrix.FontLarge,
    color: COLORS.secondary,
    fontWeight: 'bold',
},
  header: {
    marginBottom: Metrix.VerticalSize(40),
  },
  title: {
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroyBold,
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
  inputError: {
    borderColor: COLORS.error,
  },
  input: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  errorText: {
    color: COLORS.error,
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    marginTop: Metrix.VerticalSize(5),
    marginLeft: Metrix.HorizontalSize(5),
  },
  buttonContainer: {
    marginTop: Metrix.VerticalSize(20),
  },
});
export default ResetPassword;