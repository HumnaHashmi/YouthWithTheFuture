import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import HomeScreen from '../screens/HomeScreen';
import Icon from 'react-native-vector-icons/Ionicons';
import Ebooks from '../screens/Ebooks';

const Tab = createBottomTabNavigator();

const BottomNavigator = () => (
  <Tab.Navigator
    screenOptions={({ route }) => ({
      headerShown: false,
      tabBarIcon: ({ color, size }) => {
        let iconName = route.name === 'Home' ? 'home-outline' : 'person-outline';
        return <Icon name={iconName} size={size} color={color} />;
      },
    })}
  >
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Ebooks" component={Ebooks} />
  </Tab.Navigator>
);

export default BottomNavigator; // ✅ correct default export
