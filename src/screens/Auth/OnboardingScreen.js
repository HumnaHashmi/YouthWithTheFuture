// src/screens/Auth/OnboardingScreen.js
import React from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import Button from '../../components/ui/Button';
import { COLORS, FONTS, Metrix } from '../../constants';
import Arrow from 'react-native-vector-icons/AntDesign'
export const OnboardingScreen = () => {
  const navigation = useNavigation();

  return (
  <SafeAreaView style={styles.container}>
  {/* Image container with overlap */}
  <View style={styles.imageContainer}>
    <Image
      source={require('../../Assets/images/onboarding.png')}
      style={styles.mainImage}
      resizeMode="contain"
    />

    <Image
      source={require('../../Assets/images/circle.png')}
      style={styles.circleImage}
      resizeMode="contain"
    />
  </View>

  <Text style={styles.title}>
    Empowering{'\n'} Tomorrow’s 
    <Text style={styles.highlight}> Leaders</Text>
  </Text>

  <Text style={styles.subtitle}>
    You’re one step closer to unlocking your potential. Dive into mentorship,
    growth, and real impact—let’s keep the journey going!
  </Text>

<Button
  onPress={() => navigation.navigate('Login')}
  style={styles.startButton}
  text={
    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
      <Text style={styles.buttonText}>
        Get Started
      </Text>
      <Arrow name="arrowright" size={20} color={COLORS.white} style={{ marginLeft: Metrix.HorizontalSize(8) }} />
    </View>

   
  }
/>

  
</SafeAreaView>

  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
imageContainer: {
  position: 'relative',
  alignItems: 'center',
  marginBottom: Metrix.VerticalSize(70),
},
mainImage: {
  width: Metrix.HorizontalSize(400),
  height: Metrix.VerticalSize(340),
},
circleImage: {
  position: 'absolute',
  // bottom: Metrix.VerticalSize(-30),
  width: Metrix.HorizontalSize(450),
  height: Metrix.HorizontalSize(400),
},

  title: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight:'700',
    color: COLORS.primaryText,
    textAlign: 'center',
    marginTop: 20,
  },
  highlight: {
    color: COLORS.primary,
  },
  subtitle: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    textAlign: 'center',
    color: COLORS.tertiaryText,
    paddingHorizontal: 10,
    marginTop: 10,
    lineHeight: 22,
  },
  startButton: {
    paddingHorizontal: Metrix.HorizontalSize(120),
    marginTop: Metrix.VerticalSize(40),
  },
  buttonText:{ color: COLORS.white, fontFamily: FONTS.GilroyBold, fontSize: Metrix.FontRegular,fontWeight:'700' }
});
