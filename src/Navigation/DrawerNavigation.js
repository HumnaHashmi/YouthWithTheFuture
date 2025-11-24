import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import MainStackNavigator from './MainStackNavigator'; // This will contain your stack
import Notifications from '../screens/Notifications';
import Donate from '../screens/Donate';
import DonateDetailScreen from '../screens/DonateDetailScreen';
import Opportunities from '../screens/Opportunities';
import CommunityStories from '../screens/CommunityStories';
import CreatePost from '../screens/createPost';
import ContactUs from '../screens/ContactUs';
import TermsConditions from '../screens/TermsAndCondition';
import PrivacyPolicy from '../screens/PrivacyPolicy';
import DrawerContent from '../components/ui/DrawerContent';
import ImagePickerComponent from '../components/ImagePickerComponent';
const Drawer = createDrawerNavigator();

export default function DrawerStack( {setIsAuthenticated}) {
  return (
    <Drawer.Navigator 
      initialRouteName="MainStack" 
     screenOptions={{
        headerShown: false,
        drawerType: "front",  
        // overlayColor: "transparent", 
      }}
       drawerContent={(props=><DrawerContent {...props}  setIsAuthenticated={setIsAuthenticated} />)}
    >
      {/* Main stack that includes tabs and other screens */}
      <Drawer.Screen name="MainStack" component={MainStackNavigator} />
      
      {/* Drawer-only screens */}
      <Drawer.Screen name="Notifications" component={Notifications} />
      <Drawer.Screen name="Donate" component={Donate}/>
      <Drawer.Screen name="DonateDetailScreen" component={DonateDetailScreen}/>
      <Drawer.Screen name="Opportunities" component={Opportunities} />
      <Drawer.Screen name="CommunityStories" component={CommunityStories}/>
      <Drawer.Screen name="CreatePost" component={CreatePost} />
      <Drawer.Screen name="ImagePickerComponent" component={ImagePickerComponent} />
      <Drawer.Screen name="ContactUs" component={ContactUs} />
      <Drawer.Screen name='TermsAndCondition' component={TermsConditions} />
      <Drawer.Screen name='PrivacyPolicy' component={PrivacyPolicy} />
    </Drawer.Navigator>
  );
}