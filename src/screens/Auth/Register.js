import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Platform,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from '../../components/ui/Button';
import Octicons from 'react-native-vector-icons/Octicons';
import Ionicons from 'react-native-vector-icons/Ionicons';
import GoBack from '../../components/ui/GoBack';
import Toast from 'react-native-toast-message';
import {useRegisterUserMutation} from '../../api/authApi';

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
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreedToTerms, setAgreedToTerms] = useState(false);


  const [registerUser] = useRegisterUserMutation();

  const formatPhoneNumber = (value) => {
    if (!value) return value;
    const phoneNumber = value.replace(/[^\d]/g, ''); // only digits
    const limited = phoneNumber.slice(0, 11);

    if (limited.length <= 3) return limited;
    if (limited.length <= 6) return `${limited.slice(0, 3)}-${limited.slice(3)}`;
    if (limited.length <= 10) return `${limited.slice(0, 3)}-${limited.slice(3, 6)}-${limited.slice(6)}`;
    return `${limited.slice(0, 1)}-${limited.slice(1, 4)}-${limited.slice(4, 7)}-${limited.slice(7)}`;
  };

  const handleRegister=async()=>{
    console.log("check")
     if (!email || !password || !firstName || !lastName || !phone) {
      Toast.show({ type: 'error', text1: 'All fields are required' });
      return;
    }
        if (password !== confirmPassword) {
      Toast.show({ type: 'error', text1: 'Passwords do not match' });
      console.log("Passwords do not match");
      return;
    }
    if(!agreedToTerms){
      Toast.show({ type: 'error', text1: 'You must agree to the terms and conditions' });
      return;
    }
    try{
        const payload = {
        userTypeId: 1,
        email,
        password,
        firstName,
        lastName,
        phonenumber:phone,
      };
      console.log('➡️ Register payload:', payload);
      const res = await registerUser(payload).unwrap();
      console.log('✅ Register success:', res);
      if(res?.statusCode===200){
      Toast.show({
                type: 'success',
                text1: 'Success',
                text2: 'Registration successful!',
                position: 'bottom',
              });
              // Navigate to OtpScreen after showing toast
          navigation.navigate("OtpScreen", { email: email });
      }
      else{
          Toast.show({
            type: 'error',
            text1: 'Registration Failed',
            text2: res?.message || 'Unable to register with provided details.',
            position: 'bottom',
          });
      }
    }  catch (error) {
  console.error('❌ Register error:', error);
  
  const errorMessage = 
    error?.data?.message || // API error message
    error?.message ||       // JS error message
    'Registration failed';  // fallback

  Toast.show({
    type: 'error',
    text1: 'Registration failed',
    text2: errorMessage,
  });
}

            }

  return (
    <SafeAreaView style={styles.container}>
 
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
                <InputField label="First Name"
                 placeholder="First name here" 
                 onChangeText={setFirstName}
                 value={firstName}
                 />
              </View>
              <View style={styles.nameField}>
                <InputField label="Last Name"
                 placeholder="Last name here"
                 onChangeText={setLastName}
                 value={lastName}
                 />
              </View>
            </View>

            <InputField
              label="Email Address"
              placeholder="Enter your email address"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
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
              value={password}
              onChangeText={setPassword}
            />

            <InputField
              label="Confirm Password"
              placeholder="Enter your confirm password"
              secureTextEntry={true}
              showPasswordToggle={true}
              showPassword={showConfirmPassword}
              onTogglePassword={() => setShowConfirmPassword(!showConfirmPassword)}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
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
              <Text style={styles.linkText} onPress={() => navigation?.navigate('PrivacyPolicy')}>Privacy Policy</Text>.
            </Text>
            </TouchableOpacity>

        <Button 
  text="Register" 
  onPress={handleRegister} 
/>


            <View style={styles.loginContainer}>
              <Text style={styles.loginText}>Already have an account? </Text>
              <TouchableOpacity onPress={() => navigation?.navigate('Login')}>
                <Text style={styles.loginLink}>Log In</Text>
              </TouchableOpacity>
            </View>
          </View>
        </ScrollView>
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
