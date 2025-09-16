import React from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import HomeScreen from '../screens/HomeScreen';
import Ebooks from '../screens/Ebooks';
import Events from '../screens/Events';
import Mentorship from '../screens/Mentorship';
import Profile from '../screens/Profile';

import Feather from 'react-native-vector-icons/Feather';
import FontAwesome6 from 'react-native-vector-icons/FontAwesome6';
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons';

import { COLORS, FONTS, Metrix } from "../constants";

const Tab = createBottomTabNavigator();

const TabIcon = ({ IconComponent, iconName, focused }) => {
  // const [isKeyboardVisible, setKeyboardVisible] = useState(false);

  // useEffect(() => {
  //   const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
  //     setKeyboardVisible(true);
  //   });
  //   const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
  //     setKeyboardVisible(false);
  //   });

  //   return () => {
  //     showSubscription.remove();
  //     hideSubscription.remove();
  //   };
  // }, []);

  return (
    <View
      style={{
      width: 44,
      height: 44,
      backgroundColor: focused ? COLORS.secondary : 'transparent',
      borderRadius: 22,
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: focused ? Metrix.VerticalSize(12) : 0,
    }}
  >
    <IconComponent
      name={iconName}
      size={20}
      color={focused ? COLORS.white : COLORS.iconColor}
    />
  </View>
  );
};

export default function BottomNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarStyle: { 
          height: Metrix.VerticalSize(70), 
          paddingTop: Metrix.VerticalSize(10),
          
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={Feather} iconName="home" focused={focused} />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: Metrix.FontExtraSmall,
                fontFamily: FONTS.GilroyMedium,
                color: focused ? 'transparent' : COLORS.iconGrayColor,
              }}
            >
              Home
            </Text>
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
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: Metrix.FontExtraSmall,
                fontFamily: FONTS.GilroyMedium,
                color: focused ? 'transparent' : COLORS.iconGrayColor,
              }}
            >
              Ebooks
            </Text>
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
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: Metrix.FontExtraSmall,
                fontFamily: FONTS.GilroyMedium,
                color: focused ? 'transparent' : COLORS.iconGrayColor,
              }}
            >
              Events
            </Text>
          ),
        }}
      />
      <Tab.Screen
        name="Mentorship"
        component={Mentorship}
        options={{
          tabBarIcon: ({ focused }) => (
            <TabIcon IconComponent={SimpleLineIcons} iconName="trophy" focused={focused} />
          ),
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: Metrix.FontExtraSmall,
                fontFamily: FONTS.GilroyMedium,
                color: focused ? 'transparent' : COLORS.iconGrayColor,
              }}
            >
              Mentorship
            </Text>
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
          tabBarLabel: ({ focused }) => (
            <Text
              style={{
                fontSize: Metrix.FontExtraSmall,
                fontFamily: FONTS.GilroyMedium,
                color: focused ? 'transparent' : COLORS.iconGrayColor,
              }}
            >
              Profile
            </Text>
          ),
        }}
      />
    </Tab.Navigator>
  );
}
