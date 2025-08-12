import { View, Text,StyleSheet,TouchableOpacity } from 'react-native'
import React from 'react'
import { COLORS, FONTS, Metrix } from '../../constants';
import { useNavigation } from '@react-navigation/native';
const GoBack = () => {
    const navigation =useNavigation()
  return (
     <TouchableOpacity 
           style={styles.backButton}
           onPress={() => navigation?.goBack()}
           activeOpacity={Metrix.ActiveOpacity}
         >
           <Text style={styles.backArrow}>←</Text>
         </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    backButton: {
        width: Metrix.HorizontalSize(40),
        height: Metrix.VerticalSize(40),
        borderRadius: Metrix.LightRadius,
        alignItems: 'center',
        // justifyContent: 'center',
        marginTop: Metrix.VerticalSize(20),
        marginBottom: Metrix.VerticalSize(30),
        shadowColor: '#000',
        backgroundColor: COLORS.white,
            // iOS shadow
        shadowColor: '#673DE614',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.9,
        shadowRadius: 6,

        // Android shadow
        elevation: 6,
      },
      backArrow: {
        fontSize: Metrix.FontLarge,
        color: COLORS.secondary,
        fontWeight: 'bold',
       
    },
});

export default GoBack;