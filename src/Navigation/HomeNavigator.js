import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomNavigator from './ BottomTabNavigator';
import DrawerStack from './DrawerNavigation';
import MyBooks from '../screens/MyBooks';
import EventDetails from '../screens/EventDetails';
import MySpots from '../screens/MySpots';
import Mentors from '../screens/Mentors';
import MyMentor from '../screens/MyMentor';
import Donate from '../screens/Donate';
import ChooseGift from '../screens/ChooseGift';
import Opportunities from '../screens/Opportunities';
const Stack = createNativeStackNavigator();


const HomeNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Tabs" component={BottomNavigator} />
    <Stack.Screen name="Drawer" component={DrawerStack} />
    <Stack.Screen name="MyBooks" component={MyBooks} />
    <Stack.Screen name="EventDetails" component={EventDetails}/>
    <Stack.Screen name="mySpot" component={MySpots}/>
    <Stack.Screen name="Mentors" component={Mentors}/>
    <Stack.Screen name="MyMentor" component={MyMentor}/>
        <Stack.Screen name="Donate" component={Donate}/>
        <Stack.Screen name="ChooseGift" component={ChooseGift}/>
    <Stack.Screen name="Opportunities" component ={Opportunities} />

  </Stack.Navigator>
);

export default HomeNavigator;