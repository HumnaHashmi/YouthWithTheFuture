import React, { useEffect } from 'react';
import {
  View,
  StyleSheet,
  StatusBar,
  Image
} from 'react-native';
import { Metrix,COLORS } from '../../constants';
import logo from '../../Assets/images/logo.png';
import circleImage from '../../Assets/images/circle.png';

const CustomSplashScreen = ({ onFinish }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000); 
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor={COLORS.lightBackground}
        barStyle="dark-content"
      />
      
      {/* Main logo in center */}
      <View style={styles.logoContainer}>
        <Image 
          source={logo} 
          style={styles.logoImage}
          resizeMode="contain"
        />
      </View>
      
      {/* Circle image at bottom */}
      <View style={styles.circleContainer}>
        <Image 
          source={circleImage} 
          style={styles.circleImage}
          resizeMode="contain"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightBackground, 
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  logoContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal:Metrix.HorizontalSize(40),
  },
  logoImage: {
    // width: Metrix.HorizontalSize(300), 
    height: Metrix.VerticalSize(200), 
  },
  circleContainer: {
    position: 'absolute',
    top: Metrix.VerticalSize(540),
    left: Metrix.HorizontalSize(125),
    right: 0,
    alignItems: 'center',
    paddingBottom: Metrix.VerticalSize(50), 
  },
  circleImage: {
    width: Metrix.HorizontalSize(600), 
    height: Metrix.VerticalSize(550),  
  },
});

export default CustomSplashScreen;