import React, { useEffect } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import { NewAppScreen } from '@react-native/new-app-screen';
import Navigation from './src/Navigation';
const App = () => {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <Navigation />
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
