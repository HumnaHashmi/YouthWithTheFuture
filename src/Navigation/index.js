import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import HomeNavigator from './HomeNavigator';
import { useState,React } from 'react';
import { StyleSheet,View } from 'react-native';
import { COLORS } from '../constants';
const Navigation = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  return (
    <NavigationContainer>
       <View style={styles.appContainer}>
   
      {isAuthenticated ? <HomeNavigator /> : <AuthNavigator setIsAuthenticated={setIsAuthenticated} />}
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
