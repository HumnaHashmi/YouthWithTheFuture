import React, { useEffect,useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
} from 'react-native';
import Navigation from './src/Navigation';
import { COLORS } from './src/constants';
import CustomSplashScreen from './src/components/ui/CustomSplashScreen';
const App = () => {
 const [showSplash, setShowSplash] = useState(true);

  const handleSplashFinish = () => {
    setShowSplash(false);
  };

  if (showSplash) {
    return <CustomSplashScreen onFinish={handleSplashFinish} />;
  }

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
