// src/components/ui/Header.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, SafeAreaView } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import { useNavigation,DrawerActions } from '@react-navigation/native';
import NotificationIcon from './NotificationIcon';

const Header = () => {
  const navigation = useNavigation();

  const handleNotificationPress = () => {
    console.log("click on the notification")
    navigation.navigate('Notifications'); 
  };
 const handleDrawerPress = () => {
    try {
      // Method 1: Try opening drawer
      navigation.dispatch(DrawerActions.openDrawer());
    } catch (error) {
      console.log('Drawer not available, trying alternative approaches...');
      
      try {
        // Method 2: Try direct navigation to a drawer screen
        navigation.navigate('Notifications');
      } catch (navError) {
        console.log('Direct navigation also failed:', navError);
        
        // Method 3: Try navigating back to root and then to drawer
        try {
          navigation.reset({
            index: 0,
            routes: [{ name: 'MainStack' }],
          });
          setTimeout(() => {
            navigation.dispatch(DrawerActions.openDrawer());
          }, 100);
        } catch (resetError) {
          console.log('All methods failed:', resetError);
        }
      }
    }
  };



  return ( 
    <SafeAreaView style={styles.container}>
      <View style={styles.headerContent}>
       <View style={styles.iconStyle}>
         <TouchableOpacity 
          style={styles.iconButton} 
          onPress={handleDrawerPress}
        >
          <View style={styles.drawerIcon}>
            <View style={styles.line} />
            <View style={styles.line} />
            <View style={styles.line3} />
          </View>
        </TouchableOpacity>
       </View>
       <View style={styles.iconStyle}>
        <NotificationIcon 
          onPress={handleNotificationPress}
          hasUnread={true} // You can control this based on your state
          badgeCount={3} // You can control this based on your state
        />
       </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: Metrix.VerticalSize(20),
    marginBottom: Metrix.VerticalSize(27),
    borderRadius: Metrix.LightRadius,
    borderColor: COLORS.secondary,

  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center', 
    paddingHorizontal: Metrix.HorizontalSize(20),
    height: Metrix.VerticalSize(40),
  },
  iconStyle: {
    width: Metrix.HorizontalSize(45),
    height: Metrix.VerticalSize(50),
    backgroundColor: COLORS.white,
    borderRadius: Metrix.LightRadius,
    alignItems: 'center',
    justifyContent: 'center',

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
    fontWeight:'700',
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