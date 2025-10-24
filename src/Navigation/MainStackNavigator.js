// HomeNavigator.js - Updated (Stack Navigator)
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import BottomNavigator from './BottomNavigator';
import MyBooks from '../screens/MyBooks';
import EventDetails from '../screens/EventDetails';
import MySpots from '../screens/MySpots';
import Mentors from '../screens/Mentors';
import MyMentor from '../screens/MyMentor';
import BookDetailsScreen from '../screens/BookDetailsScreen';
import ChangePassword from '../screens/ChangePassword';
import UpdatePassword from '../screens/UpdatePassword';
import MentorDetails from '../screens/MentorDetails';
const Stack = createNativeStackNavigator();

const MainStackNavigator = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Tabs" component={BottomNavigator} />
    <Stack.Screen name="MyBooks" component={MyBooks} />
    <Stack.Screen name="EventDetails" component={EventDetails}/>
    <Stack.Screen name="MentorDetails" component={MentorDetails}/>
    <Stack.Screen name="mySpot" component={MySpots}/>
    <Stack.Screen name="Mentors" component={Mentors}/>
    <Stack.Screen name="MyMentor" component={MyMentor}/>
    <Stack.Screen name='BookDetailsScreen' component={BookDetailsScreen}/>
    <Stack.Screen name='ChangePassword' component={ChangePassword} />
    <Stack.Screen name='UpdatePassword' component={UpdatePassword} />

  </Stack.Navigator>
);

export default MainStackNavigator;