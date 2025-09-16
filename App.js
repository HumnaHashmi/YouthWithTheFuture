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
import Toast ,{BaseToast} from 'react-native-toast-message';
const App = () => {

  const toastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: "green" }}
      contentContainerStyle={{ paddingHorizontal: 15 }}
     text1Style={{
        color:COLORS.gray,
        fontSize: 14,
      }}
      text2Style={{
        color:COLORS.iconColor,
        fontSize: 12,
      }}
    />
  ),
};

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
      <Toast config={toastConfig} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
