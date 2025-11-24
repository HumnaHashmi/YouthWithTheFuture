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
import { setToken,setUserId,setUser } from '../../Redux/Slice/authSlice';
import { useDispatch } from 'react-redux';
const Login = ({setIsAuthenticated}) => {
  const navigation = useNavigation();
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('b@yopmail.com');
  const [password, setPassword] = useState('Abcd@1234');                                                               
  const [loginUser] = useLoginUserMutation();

    const dispatch = useDispatch();

const handleSubmit = async () => {
  try {
    if (!email || !password) {
      Toast.show({
        type: 'error',
        text1: 'Missing Fields',
        text2: 'Please enter your email and password.',
        position: 'bottom',
      });
      return;
    }

    const payload = { email, password };
    console.log('Login Payload:', payload);

    const response = await loginUser(payload).unwrap();
    console.log('✅ Login Response:', response);

    if (response?.statusCode === 200) {
      setIsAuthenticated(true); // ✅ Auto-switches to DrawerStack → Home tab
      dispatch(setToken(response.data.authToken)); 
      dispatch(setUser(response.data.user))
      dispatch(setUserId(response.data.id)); 
    } else {
      Toast.show({
        type: 'error',
        text1: 'Login Failed',
        text2: response?.message || 'Invalid credentials.',
        position: 'bottom',
      });
      setIsAuthenticated(false);
    }

  } catch (error) {
    console.log('❌ Login Error:', error);
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: error?.data?.message || error?.message || 'Unable to login.',
      position: 'bottom',
    });
    setIsAuthenticated(false);
  }
};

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
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              </View>
            </View>

            {/* Password Field */}
            <View style={styles.inputContainer}>
              <View style={styles.passwordRow}>
                <Text style={styles.inputLabel}>Password</Text>
                <TouchableOpacity onPress={() => navigation.navigate('ForgotPassword')}>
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
                  value={password}
                  onChangeText={setPassword}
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
            </View>

            {/* Button */}
            <View style={{ marginBottom: Metrix.VerticalSize(30), marginTop: Metrix.VerticalSize(10) }}>
              <Button text="Log In"
              
              onPress={handleSubmit} />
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
});
