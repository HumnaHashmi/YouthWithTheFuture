import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomNavigator from './ BottomTabNavigator';
import DrawerStack from './DrawerNavigation';
import MyBooks from '../screens/MyBooks';
import EventDetails from '../screens/EventDetails';
import MySpots from '../screens/MySpots';

const Stack = createNativeStackNavigator();


const HomeNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Tabs" component={BottomNavigator} />
    <Stack.Screen name="Drawer" component={DrawerStack} />
    <Stack.Screen name="MyBooks" component={MyBooks} />
    <Stack.Screen name="EventDetails" component={EventDetails}/>
    <Stack.Screen name="mySpot" component={MySpots}/>
  </Stack.Navigator>
);

export default HomeNavigator;