// src/components/ui/Button.js

import React from 'react';
import { TouchableOpacity, Text, StyleSheet,View, Image,ActivityIndicator } from 'react-native';
import { COLORS, FONTS,Metrix } from '../../constants';

const Button = ({ text, onPress, style, textStyle, image, icon,disabled,loading }) => {
  return (
    <TouchableOpacity onPress={onPress}
    style={[styles.button, style, disabled || loading ? { opacity: 0.7 } : null]} 
      disabled={disabled || loading}
    >
     <View style={styles.content}>
        {loading ? (
          <ActivityIndicator size="small" color={COLORS.white} style={{ marginRight: 8 }} />
        ) : image ? (
          <View style={styles.iconWrapper}>
            <Image source={image || icon} style={styles.image} />
          </View>
        ) : (
          icon
        )}
        <Text style={[styles.buttonText, textStyle]}>
          {text}
        </Text>
      </View>
    </TouchableOpacity>
  );
};


export default Button;

const styles = StyleSheet.create({
 button: {
    backgroundColor: COLORS.accent,
    paddingVertical: Metrix.VerticalSize(18),
    borderRadius: Metrix.Radius,
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(20),
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    
  },
  iconWrapper: {
    width: Metrix.HorizontalSize(30),
    height: Metrix.HorizontalSize(30),
    borderRadius: Metrix.HorizontalSize(15),
    backgroundColor: COLORS.white,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Metrix.HorizontalSize(8),
  },
  image: {
    width: Metrix.HorizontalSize(30),
    height: Metrix.HorizontalSize(30),
    resizeMode: 'contain',
  },
  buttonText: {
    color: COLORS.white,
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
  },
});



