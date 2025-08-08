import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { COLORS, FONTS, Metrix } from '../../constants'
const Greeting = ({ name }) => {
  return (
<View style={styles.greetingContainer}>
      <Text style={styles.greeting}>Hello, </Text>
      <Text style={styles.userName}>{name}!</Text>
    </View> 
  )
}

const styles = StyleSheet.create({
  greetingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(20),
    paddingHorizontal: Metrix.HorizontalSize(25),
  },
  greeting: {
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  userName: {
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primary,
  },

})

export default Greeting;