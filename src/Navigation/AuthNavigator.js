import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {OnboardingScreen} from '../screens/Auth/OnboardingScreen';
import Login from '../screens/Auth/Login';
import Register from '../screens/Auth/Register';
import OtpScreen from '../screens/Auth/OtpScreen';
import ForgotPassword from '../screens/Auth/ForgotPassword';
import VerifyCode from '../screens/Auth/VerifyCode';
import ResetPassword from '../screens/Auth/ResetPassword';
import TermsConditions from '../screens/TermsAndCondition';
import PrivacyPolicy from '../screens/PrivacyPolicy';
const Stack = createNativeStackNavigator();

const AuthNavigator = ({setIsAuthenticated}) => (
  <Stack.Navigator initialRouteName='Onboarding' screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Onboarding" component={OnboardingScreen} />
    <Stack.Screen name="Login">
  {(props) => <Login {...props} setIsAuthenticated={setIsAuthenticated} />}
</Stack.Screen>

    <Stack.Screen
      name="Register"
      component={Register}
      options={{ headerShown: false }}
    />
  <Stack.Screen name="OtpScreen">
  {(props) => <OtpScreen {...props} setIsAuthenticated={setIsAuthenticated} />}
</Stack.Screen>
    <Stack.Screen
      name="ForgotPassword"
      component={ForgotPassword}
        options={{ headerShown: false }}
        />
        <Stack.Screen
        name="VerifyCode"
        component={VerifyCode}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ResetPassword"
        component={ResetPassword}
        options={{ headerShown: false }}
      />
      <Stack.Screen name='TermsAndCondition' component={TermsConditions} />
      <Stack.Screen name='PrivacyPolicy' component={PrivacyPolicy} />
      
  </Stack.Navigator>
);

export default AuthNavigator;
