import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Image,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Platform,
  ScrollView,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Octicons from 'react-native-vector-icons/Octicons';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from '../../components/ui/Button';
import Toast from 'react-native-toast-message';
import { useLoginUserMutation } from '../../api/authApi';
import { setToken, setUserId, setUser } from '../../Redux/Slice/authSlice';
import useForm from '../../hooks/useForm';
import { validateLogin } from '../../utils/validators';
import { useDispatch } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';

const Login = ( ) => {
  const navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(false);
  const [loginUser, { isLoading: loginLoading }] = useLoginUserMutation();

  const dispatch = useDispatch();

  const { values, handleChange, handleSubmit, errors } = useForm(
    {
      email: 'b@yopmail.com',
      password: 'Abcd@1234',
    },
    validateLogin,
    async () => {
      try {
        const payload = { email: values.email, password: values.password };
        const response = await loginUser(payload).unwrap();
        console.log(response);
        if (response?.statusCode === 200) {
          dispatch(setToken(response.data.authToken));
          dispatch(setUser(response.data.user));
          await AsyncStorage.setItem('userToken', response.data.authToken);
          await AsyncStorage.setItem('userData', JSON.stringify(response.data.user));
        } else {
          Toast.show({
            type: 'error',
            text1: 'Login Failed',
            text2: response?.message || 'Invalid credentials.',
            position: 'bottom',
          });
          dispatch(setToken(null));
          dispatch(setUser(null));
          await AsyncStorage.removeItem('userToken');
          await AsyncStorage.removeItem('userData');
         
        }
      } catch (error) {
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: error?.data?.message || error?.message || 'Unable to login.',
          position: 'bottom',
        });
        dispatch(setToken(null));
        dispatch(setUser(null));
        await AsyncStorage.removeItem('userToken');
        await AsyncStorage.removeItem('userData');      }
    },
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'space-between' }}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.content}>
          {/* Logo */}
          <Image
            source={require('../../Assets/images/logo.png')}
            style={styles.logo}
          />

          {/* Welcome */}
          <Text style={styles.welcomeText}>
            Welcome Back, {'\n'}
            <Text style={styles.highlightText}>Future Leader!</Text>
          </Text>

          {/* Email Field */}
          <View style={styles.inputContainer}>
            <Text style={styles.inputLabel}>Email Address</Text>
            <View style={styles.inputWrapper}>
              <Octicons
                name="mail"
                size={18}
                color={COLORS.primary}
                style={styles.icon}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your email address"
                placeholderTextColor={COLORS.subText}
                value={values.email}
                onChangeText={text => handleChange('email', text)}
                autoCapitalize="none"
                keyboardType="email-address"
              />
            </View>
            {errors.email && (
              <Text style={styles.errorText}>{errors.email}</Text>
            )}
          </View>

          {/* Password Field */}
          <View style={styles.inputContainer}>
            <View style={styles.passwordRow}>
              <Text style={styles.inputLabel}>Password</Text>
              <TouchableOpacity
                onPress={() => navigation.navigate('ForgotPassword')}
              >
                <Text style={styles.forgot}>Forgot Password?</Text>
              </TouchableOpacity>
            </View>
            <View style={styles.inputWrapper}>
              <Octicons
                name="key"
                size={18}
                color={COLORS.primary}
                style={styles.icon}
              />
              <TextInput
                style={styles.input}
                placeholder="Enter your password"
                placeholderTextColor={COLORS.subText}
                secureTextEntry={!showPassword}
                value={values.password}
                onChangeText={text => handleChange('password', text)}
                autoCapitalize="none"
              />
              <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
                <Octicons
                  name={showPassword ? 'eye' : 'eye-closed'}
                  size={18}
                  color={COLORS.subText}
                />
              </TouchableOpacity>
            </View>
            {errors.password && (
              <Text style={styles.errorText}>{errors.password}</Text>
            )}
          </View>

          {/* Button */}
          <View
            style={{
              marginBottom: Metrix.VerticalSize(30),
              marginTop: Metrix.VerticalSize(10),
            }}
          >
            <Button
              text="Log In"
              loading={loginLoading}
              disabled={loginLoading}
              onPress={handleSubmit}
            />
          </View>
        </View>

        {/* Register Link */}
        <Text style={styles.registerPrompt}>
          Don’t have an account?{'\n'}
          <Text
            style={styles.registerLink}
            onPress={() => navigation.navigate('Register')}
          >
            Register Yourself
          </Text>
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(24),
    paddingTop: Metrix.VerticalSize(60),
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
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(24),
  },
  highlightText: { color: COLORS.primary },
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
  icon: { marginRight: Metrix.HorizontalSize(8) },
  input: {
    flex: 1,
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  passwordRow: { flexDirection: 'row', justifyContent: 'space-between' },
  forgot: {
    color: COLORS.tertiaryText,
    fontSize: Metrix.FontExtraSmall,
    marginTop: Metrix.VerticalSize(2),
    textDecorationLine: 'underline',
  },
  content: { flex: 1, justifyContent: 'flex-start' },
  registerPrompt: {
    textAlign: 'center',
    color: COLORS.tertiaryText,
    fontSize: Metrix.FontSmall,
    marginBottom: Metrix.VerticalSize(60),
  },
  registerLink: {
    color: COLORS.primary,
    fontWeight: '500',
  },
  errorText: {
    color: 'red',
    fontSize: Metrix.FontExtraSmall,
    marginTop: 4,
    marginLeft: Metrix.HorizontalSize(9),
  },
});
