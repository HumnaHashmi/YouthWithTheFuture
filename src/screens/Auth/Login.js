// src/screens/Auth/Login.js

import React from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import useForm from '../../hooks/useForm';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from '../../components/ui/Button';
import { validateLogin } from '../../utils/validators';
 
const Login = ({setIsAuthenticated}) => {
  const navigation = useNavigation();

  const {
    values,
    handleChange,
    handleSubmit,
    errors,
  } = useForm({ email: '', password: '' }, validateLogin, () => {
    setIsAuthenticated(true);
    navigation.navigate('HomeScreen'); // Replace with your real home screen
  });

  return (
    <SafeAreaView style={styles.container}>
      <Image source={require('../../Assets/images/logo.png')} style={styles.logo} />

      <Text style={styles.welcomeText}>
        Welcome Back, {'\n'} <Text style={styles.highlightText}>Future Leader!</Text>
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Email Address</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email address"
          placeholderTextColor={COLORS.subText}
          placeholderFontSize={Metrix.FontSmall}
          value={values.email}
          onChangeText={text => handleChange('email', text)}
        />
        {errors.email && <Text style={styles.error}>{errors.email}</Text>}
      </View>

      <View style={styles.inputContainer}>
        <View style={styles.passwordRow}>
          <Text style={styles.label}>Password</Text>
          <TouchableOpacity>
            <Text style={styles.forgot} onPress={()=>navigation.navigate('ForgotPassword')} >Forgot Password?</Text>
          </TouchableOpacity>
        </View>
        <TextInput
          style={styles.input}
          placeholder="Enter your password"
          placeholderTextColor={COLORS.subText}
          secureTextEntry
          value={values.password}
          onChangeText={text => handleChange('password', text)}
        />
        {errors.password && <Text style={styles.error}>{errors.password}</Text>}
      </View>

<View style={{ marginBottom: Metrix.VerticalSize(30) }}>
  <Button text="Log In" onPress={handleSubmit} />
</View>


<Text style={styles.registerPrompt}>
  Don’t have an account?{'\n'}
  <Text
    style={styles.registerLink}
    onPress={() => navigation.navigate('Register')}
  >
    Register Yourself
  </Text>
</Text>

    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(24),
    paddingTop: Metrix.VerticalSize(60),
    backgroundColor: COLORS.background,
  },
  logo: {
    width: Metrix.HorizontalSize(160),
    height: Metrix.VerticalSize(80),
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: Metrix.VerticalSize(40),
  },
  welcomeText: {
    fontSize: Metrix.FontExtraLarge,
    fontWeight: 'bold',
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(24),
  },
  highlightText: {
    color: COLORS.primary,
  },
  inputContainer: {
    marginBottom: Metrix.VerticalSize(20),
  },
  label: {
    fontSize:FONTS.FontExtraSmall,
    color: COLORS.secondaryText,
    fontFamily: FONTS.GilroySemiBold,
    fontWeight: '700',
    marginBottom: Metrix.VerticalSize(6),
  },
  input: {
    backgroundColor: COLORS.white,
    borderRadius: Metrix.Radius,
    paddingVertical: Metrix.VerticalSize(14),
    paddingHorizontal: Metrix.HorizontalSize(16),
    fontSize: Metrix.FontMedium,
    elevation: 1,
    fontSize:FONTS.FontExtraSmall,
    color: COLORS.primaryText,
  },
  error: {
    color: COLORS.error,
    marginTop: Metrix.VerticalSize(4),
    fontSize: Metrix.FontExtraSmall,
  },
  passwordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  forgot: {
    color: COLORS.tertiaryText,
    fontSize: Metrix.FontExtraSmall,
    marginTop: Metrix.VerticalSize(2),

  },
  registerPrompt: {
    textAlign: 'center',
    color: COLORS.tertiaryText,
    fontSize: Metrix.FontSmall,
    marginTop: Metrix.VerticalSize(24),
  },
  registerLink: {
    color: COLORS.primary,
    fontWeight: '500',
  },
});
