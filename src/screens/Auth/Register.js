import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  KeyboardAvoidingView,
  Alert,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import useForm from '../../hooks/useForm';
import { validateRegister } from '../../utils/validators';
import Button from '../../components/ui/Button';
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons'

const Register = ({ navigation }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const initialValues = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  };

  const handleRegister = () => {
    if (!agreedToTerms) {
      Alert.alert('Error', 'Please agree to Terms and Conditions and Privacy Policy');
      return;
    }
    
    // Handle successful registration
    Alert.alert('Success', 'Registration successful!', [
      { text: 'OK', onPress: () => navigation?.navigate('Login') }
    ]);
  };

  const { values, handleChange, handleSubmit, errors } = useForm(
    initialValues,
    validateRegister,
    handleRegister
  );

  const InputField = ({ 
    label,
    placeholder, 
    value, 
    onChangeText, 
    error, 
    secureTextEntry = false,
    showPasswordToggle = false,
    onTogglePassword,
    showPassword: isPasswordVisible,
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
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          keyboardType={keyboardType}
          autoCapitalize="none"
        />
     {showPasswordToggle && (
  <TouchableOpacity onPress={onTogglePassword} style={styles.eyeIcon}>
    <Octicons
      name={isPasswordVisible ? 'eye' : 'eye-closed'}
      size={18}
      color={COLORS.subText}
    />
  </TouchableOpacity>
)}

      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >        <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>
            Be A <Text style={styles.highlightText}>Future Leader</Text>
          </Text>
          <Text style={styles.subtitle}>Register Yourself</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Name Fields Row */}
          <View style={styles.nameRow}>
            <View style={styles.nameField}>
              <InputField
                style={styles.input}
                label="First Name"
                placeholder="First name here"
                value={values.firstName}
                onChangeText={(text) => handleChange('firstName', text)}
                error={errors.firstName}
              />
            </View>
            <View style={styles.nameField}>
              <InputField
                style={styles.input}
                label="Last Name"
                placeholder="Last name here"
                value={values.lastName}
                onChangeText={(text) => handleChange('lastName', text)}
                error={errors.lastName}
              />
            </View>
          </View>

          {/* Email */}
          <InputField
            style={styles.input}
            label="Email Address"
            placeholder="Enter your email address"
            value={values.email}
            onChangeText={(text) => handleChange('email', text)}
            error={errors.email}
            keyboardType="email-address"
          />

          {/* Phone */}
          <InputField
            style={styles.input}
            label="Phone Number"
            placeholder="Enter your phone number"
            value={values.phone}
            onChangeText={(text) => handleChange('phone', text)}
            error={errors.phone}
            keyboardType="phone-pad"
          />

          {/* Password */}
          <InputField
            style={styles.input}
            label="Password"
            placeholder="Enter your password"
            value={values.password}
            onChangeText={(text) => handleChange('password', text)}
            error={errors.password}
            secureTextEntry={true}
            showPasswordToggle={true}
            showPassword={showPassword}
            onTogglePassword={() => setShowPassword(!showPassword)}
          />

          {/* Confirm Password */}
          <InputField
            style={styles.input}
            label="Confirm Password"
            placeholder="Enter your confirm password"
            value={values.confirmPassword}
            onChangeText={(text) => handleChange('confirmPassword', text)}
            error={errors.confirmPassword}
            secureTextEntry={true}
            showPasswordToggle={true}
            showPassword={showConfirmPassword}
            onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
          />

          {/* Terms and Conditions */}
          <TouchableOpacity 
            style={styles.checkboxContainer}
            onPress={() => setAgreedToTerms(!agreedToTerms)}
            activeOpacity={Metrix.ActiveOpacity}
          >
            <View style={[styles.checkbox, agreedToTerms && styles.checkboxChecked]}>
              {agreedToTerms && 
              <Ionicons
              name='checkmark'
              size={15}
              />
              }
            </View>
            <Text style={styles.termsText}>
              By continuing, you are confirming that you have read and agree to our{' '}
              <Text style={styles.linkText}>Terms and Conditions</Text> and{' '}
              <Text style={styles.linkText}>Privacy Policy</Text>
            </Text>
          </TouchableOpacity>

          <Button
            text="Register"
            onPress={handleSubmit}
          />

          {/* Login Link */}
          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation?.navigate('Login')}>
              <Text style={styles.loginLink}>Log In</Text>
            </TouchableOpacity>
          </View>
        </View>
        
      </ScrollView>
      
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  header: {
    marginTop: Metrix.VerticalSize(40),
    marginBottom: Metrix.VerticalSize(40),
  },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight:'700',
    color: COLORS.primaryText,
    textAlign: 'left',
    marginBottom: Metrix.VerticalSize(5),
  },
  highlightText: {
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: Metrix.FontExtraLarge,
        fontWeight:'700',

    fontFamily: FONTS.GilroyMedium,
    color: COLORS.primaryText,
  },
  form: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Metrix.VerticalSize(10),
  },
  nameField: {
    flex: 0.48,
  },
  inputContainer: {
    marginBottom: Metrix.VerticalSize(20),
  },
  inputLabel: {
    fontSize: Metrix.FontExtraSmall,
    fontWeight: '700',
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(8),
    marginLeft:Metrix.HorizontalSize(9)
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: Metrix.Radius,
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(9),
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  inputError: {
    borderColor: COLORS.error,
  },
  input: {
    flex: 1,
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  eyeIcon: {
    padding: Metrix.VerticalSize(5),
  },
  eyeText: {
    fontSize: Metrix.FontMedium,
  },
  errorText: {
    color: COLORS.error,
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    marginTop: Metrix.VerticalSize(5),
    marginLeft: Metrix.HorizontalSize(5),
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: Metrix.VerticalSize(30),
    paddingRight: Metrix.HorizontalSize(10),
  },
  checkbox: {
    width: Metrix.HorizontalSize(20),
    height: Metrix.VerticalSize(22),
    borderRadius: Metrix.HorizontalSize(8),
    borderWidth: 1,
    marginRight: Metrix.HorizontalSize(10),
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Metrix.VerticalSize(2),
  },
  
  checkmark: {
    color: COLORS.white,
    fontSize: Metrix.FontSmall,
    fontWeight: 'bold',
  },
  termsText: {
    flex: 1,
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    lineHeight: Metrix.VerticalSize(20),
  },
  linkText: {
    color: COLORS.secondaryText,
    fontFamily: FONTS.GilroySemiBold,
    fontWeight: '700',
  },
  registerButton: {
    backgroundColor: COLORS.accent,
    borderRadius: Metrix.Radius,
    paddingVertical: Metrix.VerticalSize(18),
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(20),
  },
  registerButtonText: {
    color: COLORS.white,
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroySemiBold,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(30),
  },
  loginText: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
  },
  loginLink: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primary,
  },
});

export default Register;