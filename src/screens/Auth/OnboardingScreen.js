// src/screens/Auth/OnboardingScreen.js

import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Button from '../../components/ui/Button';
import { COLORS, FONTS } from '../../constants';

const { width } = Dimensions.get('window');

export const OnboardingScreen = () => {
  const navigation = useNavigation();

  return (
    <SafeAreaView style={styles.container}>
      <Image
        source={require('../../Assets/images/onboarding.png')}
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>
        Empowering{' '}
        <Text style={styles.highlight}>Tomorrow’s Leaders</Text>
      </Text>

      <Text style={styles.subtitle}>
        You’re one step closer to unlocking your potential. Dive into mentorship,
        growth, and real impact—let’s keep the journey going!
      </Text>

      <Button
        text="Get Started"
        onPress={() => navigation.navigate('Login')}
     />
    </SafeAreaView>
  );
};

// export default OnboardingScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 24,
    justifyContent: 'space-around',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  image: {
    width: width * 0.9,
    height: width * 1.1,
  },
  title: {
    fontSize: 24,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    textAlign: 'center',
    marginTop: 20,
  },
  highlight: {
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: 14,
    fontFamily: FONTS.GilroyRegular,
    textAlign: 'center',
    color: COLORS.subText,
    paddingHorizontal: 10,
    marginTop: 10,
    lineHeight: 22,
  },
});
