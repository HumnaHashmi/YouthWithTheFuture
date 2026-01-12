import { NavigationContainer } from '@react-navigation/native';
import AuthNavigator from './AuthNavigator';
import { useState,React,useEffect } from 'react';
import { StyleSheet,View } from 'react-native';
import { COLORS } from '../constants';
import MainStackNavigator from './MainStackNavigator';
import DrawerStack from './DrawerNavigation';
import { useDispatch, useSelector } from 'react-redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setToken,setUser } from '../Redux/Slice/authSlice';
const Navigation = () => {
  const dispatch = useDispatch();
  const token = useSelector(state => state.auth.token);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadAuth = async () => {
      try {
        const storedToken = await AsyncStorage.getItem('userToken');
        const storedUser = await AsyncStorage.getItem('userData');

        if (storedToken && storedUser) {
          dispatch(setToken(storedToken));
          dispatch(setUser(JSON.parse(storedUser)));
        }
      } catch (error) {
        console.log('Error loading auth:', error);
      } finally {
        setLoading(false);
      }
    };
    loadAuth();
  }, []);

  if(loading){
    return null;
  }
  return (
    <NavigationContainer>
       <View style={styles.appContainer}>
      {token ? <DrawerStack/> : <AuthNavigator/>}
           </View>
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
