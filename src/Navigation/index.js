import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import { useState,React } from 'react';
import { StyleSheet,View } from 'react-native';
import { COLORS } from '../constants';
import MainStackNavigator from './MainStackNavigator';
import DrawerStack from './DrawerNavigation';
const Navigation = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <NavigationContainer>
       <View style={styles.appContainer}>
   
      {isAuthenticated ? <DrawerStack   setIsAuthenticated={setIsAuthenticated}/> : <AuthNavigator setIsAuthenticated={setIsAuthenticated} />}
           </ View>
    </NavigationContainer>
    
  );
};
  
const styles=StyleSheet.create({
appContainer:{
  backgroundColor:COLORS.lightBackground,
  flex: 1,
}
})
export default Navigation;
