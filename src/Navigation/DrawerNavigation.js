import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import BottomNavigator from './ BottomTabNavigator';
const Drawer = createDrawerNavigator();

const DrawerNavigation = () => {
  return (
    <Drawer.Navigator
      screenOptions={{ headerShown: false }}
    >
      <Drawer.Screen name="Home" component={BottomNavigator} />
      {/* Add other drawer items here if needed */}
    </Drawer.Navigator>
  );
};

export default DrawerNavigation;
