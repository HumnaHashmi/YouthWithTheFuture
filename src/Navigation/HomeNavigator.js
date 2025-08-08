import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomNavigator from './ BottomTabNavigator';
import DrawerStack from './DrawerNavigation';

const Stack = createNativeStackNavigator();


const HomeNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Tabs" component={BottomNavigator} />
    <Stack.Screen name="Drawer" component={DrawerStack} />
  </Stack.Navigator>
);

export default HomeNavigator;