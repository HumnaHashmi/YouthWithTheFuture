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
import CommunityStories from '../screens/CommunityStories';
import CreatePost from '../screens/createPost';
import ContactUs from '../screens/ContactUs';
import TermsAndCondition from '../screens/TermsAndCondition';
import PrivacyPolicy from '../screens/PrivacyPolicy';
import Notifications from '../screens/Notifications';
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
    <Stack.Screen name="CommunityStories" component={CommunityStories}/>
    <Stack.Screen name="CreatePost" component={CreatePost} />
    <Stack.Screen name="ContactUs" component={ContactUs} />
    <Stack.Screen name='TermsAndCondition' component={TermsAndCondition} />
    <Stack.Screen name='PrivacyPolicy' component={PrivacyPolicy} />
    <Stack.Screen name="Notifications" component={Notifications} />
  </Stack.Navigator>
);

export default HomeNavigator;