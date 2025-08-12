import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import NotificationIcon from './NotificationIcon';
import { SafeAreaView } from 'react-native-safe-area-context';

const Header = () => {
  const navigation = useNavigation();

  return ( 
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContent}>
       <View style={styles.iconStyle}>
         <TouchableOpacity 
          style={styles.iconButton} 
          onPress={() => navigation.toggleDrawer()}
        >
          <View style={styles.drawerIcon}>
            <View style={styles.line} />
            <View style={styles.line} />
            <View style={styles.line3} />
          </View>
        </TouchableOpacity>
       </View>
       <View style={styles.iconStyle}>
        <NotificationIcon/>
       </View>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    // backgroundColor: COLORS.background,
    marginTop: Metrix.VerticalSize(20),
    marginBottom: Metrix.VerticalSize(10),
    // paddingBottom: Metrix.VerticalSize(20),
    borderRadius:Metrix.LightRadius,
    borderColor: COLORS.secondary,
    
  },
headerContent: {
  flexDirection: 'row',
  justifyContent: 'space-between',
  alignItems: 'center', // ensures both icons are vertically centered
  paddingHorizontal: Metrix.HorizontalSize(20),
  height: Metrix.VerticalSize(40), // force same row height
},
iconStyle: {
  height: '100%', // match parent height
  width: Metrix.HorizontalSize(40),
  backgroundColor: COLORS.white,
  borderRadius: Metrix.LightRadius,
  alignItems: 'center',
  justifyContent: 'center',

  // iOS shadow
  shadowColor: '#673DE614',
  shadowOffset: { width: 0, height: 4 },
  shadowOpacity: 0.9,
  shadowRadius: 6,

  // Android shadow
  elevation: 6,
},


  iconButton: {
    padding: Metrix.VerticalSize(8),
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  drawerIcon: {
    width: 20,
    height: 14,
    justifyContent: 'space-between',
  },
  line: {
    width: '100%',
    height: 2,
    backgroundColor: COLORS.secondary,
    borderRadius: 1,

  },
  line3: {
    width: '45%',
    height: 2,
    borderRadius: 1,
    backgroundColor: COLORS.secondary,
  },
 
});

export default Header;