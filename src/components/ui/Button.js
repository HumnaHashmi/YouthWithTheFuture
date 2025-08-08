// src/components/ui/Button.js

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { COLORS, FONTS,Metrix } from '../../constants';

const Button = ({ text, onPress, style, textStyle }) => {
  return (
    <TouchableOpacity onPress={onPress} style={[styles.button, style]}>
      <Text style={[styles.buttonText, textStyle]}>{text}</Text>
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
  buttonText: {
    color: COLORS.white,
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
  },
});



