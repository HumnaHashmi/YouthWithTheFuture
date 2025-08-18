import { View, Text,StyleSheet,TouchableOpacity } from 'react-native'
import React from 'react'
import { COLORS, FONTS, Metrix } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6'
const GoBack = () => {
    const navigation =useNavigation()
  return (
     <TouchableOpacity 
           style={styles.backButton}
           onPress={() => navigation?.goBack()}
           activeOpacity={Metrix.ActiveOpacity}
         >
          <FontAwesome6
            name='arrow-left-long'
            color={COLORS.secondary}
            size={20}
            style={styles.backArrow}
          />
         </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
    backButton: {
        width: Metrix.HorizontalSize(45),
        height: Metrix.VerticalSize(50),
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
       marginVertical:Metrix.VerticalSize(15)
    },
});

export default GoBack;