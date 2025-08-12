import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { COLORS, FONTS, Metrix } from '../../constants'
const Greeting = ({ name }) => {
  return (
<View style={styles.greetingContainer}>
      <Text style={styles.greeting}>Hi, </Text>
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
    fontWeight: '700'
  },
  userName: {
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primary,
    fontWeight: '700'

    
  },

})

export default Greeting;