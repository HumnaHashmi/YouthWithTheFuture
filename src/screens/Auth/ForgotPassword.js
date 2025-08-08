import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Alert,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import useForm from '../../hooks/useForm';
import Button from '../../components/ui/Button';
import { validateForgotPassword } from '../../utils/validators';
const ForgotPassword = ({ navigation }) => {
  const initialValues = {
    email: '',
  };

  const validateEmail = (values) => {
    const errors = validateForgotPassword(values);

    return errors;
  };

  const handleForgotPassword = () => {
    // Handle forgot password logic here
    // Alert.alert(
    //   'Reset Link Sent', 
    //   'We have sent a password reset link to your email address. Please check your inbox.',
    //   [
    //     { 
    //       text: 'OK', 
    //       onPress: () => navigation.navigate('VerifyCode')
    //     }
    //   ]
    // );
    navigation.navigate('VerifyCode'); // Navigate to VerifyCode screen
  };

  const { values, handleChange, handleSubmit, errors } = useForm(
    initialValues,
    validateEmail,
    handleForgotPassword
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
          <Text style={styles.title}>Forgot Password?</Text>
          <Text style={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Email Input */}
          <InputField
            label="Email Address"
            placeholder="Enter your email address"
            value={values.email}
            onChangeText={(text) => handleChange('email', text)}
            error={errors.email}
            keyboardType="email-address"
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
    marginTop: Metrix.VerticalSize(20),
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
    // justifyContent: 'center',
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
    fontSize: Metrix.FontExtraLarge,
    fontWeight:'700',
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
  inputError: {
    borderColor: COLORS.error,
  },
  input: {
    fontSize: Metrix.FontSmall,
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

export default ForgotPassword;