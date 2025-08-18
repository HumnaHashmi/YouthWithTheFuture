import React, { useEffect } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import Navigation from './src/Navigation';
import { COLORS } from './src/constants';
const App = () => {

  return (
       <View style={styles.container}>
      <StatusBar
        backgroundColor={COLORS.lightBackground} 
        barStyle="light-content"      
      />
      <Navigation />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
