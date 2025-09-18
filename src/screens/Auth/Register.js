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
  Platform,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from '../../components/ui/Button';
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import GoBack from '../../components/ui/GoBack';
import Toast from 'react-native-toast-message';
  const InputField = ({
    label,
    placeholder,
    secureTextEntry = false,
    showPasswordToggle = false,
    onTogglePassword,
    showPassword: isPasswordVisible,
    keyboardType = 'default',
    onChangeText,
    value
  }) => (
    <View style={styles.inputContainer}>
      {label && <Text style={styles.inputLabel}>{label}</Text>}
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.subText}
          secureTextEntry={secureTextEntry && !isPasswordVisible}
          keyboardType={keyboardType}
          autoCapitalize="none"
          onChangeText={onChangeText}
          value={value}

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
    </View>
  );

const Register = ({ navigation }) => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [phone, setPhone] = useState("");

  const formatPhoneNumber = (value) => {
    if (!value) return value;
    const phoneNumber = value.replace(/[^\d]/g, ''); // only digits
    const limited = phoneNumber.slice(0, 11);

    if (limited.length <= 3) return limited;
    if (limited.length <= 6) return `${limited.slice(0, 3)}-${limited.slice(3)}`;
    if (limited.length <= 10) return `${limited.slice(0, 3)}-${limited.slice(3, 6)}-${limited.slice(6)}`;
    return `${limited.slice(0, 1)}-${limited.slice(1, 4)}-${limited.slice(4, 7)}-${limited.slice(7)}`;
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <GoBack />
          {/* Header */}
          <View style={styles.header}>
            <Text style={styles.title}>
              Be A <Text style={styles.highlightText}>Future Leader</Text>
            </Text>
            <Text style={styles.subtitle}>Register Yourself</Text>
          </View>

          {/* Form */}
          <View style={styles.form}>
            <View style={styles.nameRow}>
              <View style={styles.nameField}>
                <InputField label="First Name" placeholder="First name here" />
              </View>
              <View style={styles.nameField}>
                <InputField label="Last Name" placeholder="Last name here" />
              </View>
            </View>

            <InputField
              label="Email Address"
              placeholder="Enter your email address"
              keyboardType="email-address"
            />

               <InputField
              label="Phone Number"
              placeholder="Enter your phone number"
              keyboardType="phone-pad"
              value={phone}
              onChangeText={(text) => setPhone(formatPhoneNumber(text))} // ✅ formatting applied
            />
            <InputField
              label="Password"
              placeholder="Enter your password"
              secureTextEntry={true}
              showPasswordToggle={true}
              showPassword={showPassword}
              onTogglePassword={() => setShowPassword(!showPassword)}
            />

            <InputField
              label="Confirm Password"
              placeholder="Enter your confirm password"
              secureTextEntry={true}
              showPasswordToggle={true}
              showPassword={showConfirmPassword}
              onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
            />

            {/* Terms */}
            <TouchableOpacity 
              style={styles.checkboxContainer}
              onPress={() => setAgreedToTerms(!agreedToTerms)}
              activeOpacity={Metrix.ActiveOpacity}
            >
              <View style={[styles.checkbox, agreedToTerms && styles.checkboxChecked]}>
                {agreedToTerms &&
                  <Ionicons
                       name="checkmark"
                        size={15}
                        color={COLORS.white}
                        style={styles.checkmarkComplete}
                         />}
              </View>
              <Text style={styles.termsText}>
                By continuing, you are confirming that you have read and agree to our{' '}
                <Text style={styles.linkText} onPress={() => navigation?.navigate('TermsAndCondition')}>Terms and Conditions</Text> and{' '}
                <Text style={styles.linkText} onPress={() => navigation?.navigate('PrivacyPolicy')}>Privacy Policy</Text>
              </Text>
            </TouchableOpacity>

        <Button 
  text="Register" 
  onPress={() => {
    Toast.show({
      type: 'success',
      text1: 'Success',
      text2: 'Registration successful!',
      position: 'bottom',
    });
    // Navigate to OtpScreen after showing toast
    navigation.navigate("OtpScreen");
  }} 
/>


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
  container: { flex: 1 ,marginTop: Metrix.VerticalSize(20)},
  scrollContent: { flexGrow: 1, paddingHorizontal: Metrix.HorizontalSize(20) },
  header: { marginBottom: Metrix.VerticalSize(40) },
  title: { fontSize: Metrix.FontExtraLarge, fontFamily: FONTS.GilroyBold, fontWeight: '700', color: COLORS.primaryText, marginBottom: Metrix.VerticalSize(5) },
  highlightText: { color: COLORS.primary },
  subtitle: { fontSize: Metrix.FontExtraLarge, fontFamily: FONTS.GilroyMedium, fontWeight: '700', color: COLORS.primaryText },
  form: { flex: 1 },
  nameRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: Metrix.VerticalSize(10) },
  nameField: { flex: 0.48 },
  inputContainer: { marginBottom: Metrix.VerticalSize(20) },
  inputLabel: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroySemiBold,
    fontWeight: '700',
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(8),
    marginLeft: Metrix.HorizontalSize(9),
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
  input: {
    flex: 1,
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  eyeIcon: { padding: Metrix.VerticalSize(5) },
  checkboxContainer: { flexDirection: 'row', alignItems: 'flex-start', marginBottom: Metrix.VerticalSize(30), paddingRight: Metrix.HorizontalSize(10) },
  checkbox: { width: Metrix.HorizontalSize(20), height: Metrix.VerticalSize(22), borderRadius: Metrix.HorizontalSize(8), borderWidth: 1, marginRight: Metrix.HorizontalSize(10), alignItems: 'center', justifyContent: 'center', marginTop: Metrix.VerticalSize(2) },
   checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  termsText: { flex: 1, fontSize: Metrix.FontExtraSmall, fontFamily: FONTS.GilroyRegular, color: COLORS.tertiaryText, lineHeight: Metrix.VerticalSize(20) },
  linkText: { color: COLORS.secondaryText, fontFamily: FONTS.GilroySemiBold, fontWeight: '700' },
  loginContainer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginBottom: Metrix.VerticalSize(30) },
  loginText: { fontSize: Metrix.FontRegular, fontFamily: FONTS.GilroyRegular, color: COLORS.tertiaryText },
  loginLink: { fontSize: Metrix.FontRegular, fontFamily: FONTS.GilroySemiBold, color: COLORS.primary },
});

export default Register;
