import React from 'react';
import { View } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import Ebooks from '../screens/Ebooks';
import Events from '../screens/Events';
import Mentorship from '../screens/Mentorship';
import Profile from '../screens/Profile';

import Feather from 'react-native-vector-icons/Feather';
// import Lucide from 'react-native-vector-icons/Lucide';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import Entypo from 'react-native-vector-icons/Entypo';

import { COLORS, FONTS, Metrix } from "../constants"
const Tab = createBottomTabNavigator();

const TabIcon = ({ IconComponent, iconName, focused }) => (
  <View
  style={{
      width: 44, // fixed size circle
      height: 44,
      backgroundColor: focused ? COLORS.secondary : 'transparent',
      borderRadius: 22, // half of width/height for perfect circle
      alignItems: 'center',
      justifyContent: 'center',
      marginTop:focused? Metrix.VerticalSize(12): 'none',
    }}
  >
    <IconComponent
      name={iconName}
      size={20}
      color={focused ? COLORS.white : COLORS.iconColor}
    />
  </View>
);

export default function BottomNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarStyle: { height: Metrix.VerticalSize(70), paddingTop: Metrix.VerticalSize(10) },
        tabBarActiveTintColor: COLORS.white,
        tabBarInactiveTintColor: COLORS.gray,
       
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={Entypo} iconName="home" focused={focused} />
          ),
      
        }}
      />
      <Tab.Screen
        name="Ebooks"
        component={Ebooks}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={Feather} iconName="book-open" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Events"
        component={Events}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={Feather} iconName="calendar" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Mentorship"
        component={Mentorship}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={FontAwesome6} iconName="trophy" focused={focused} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={FontAwesome6} iconName="user" focused={focused} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
