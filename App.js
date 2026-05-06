import React, { useEffect,useState } from 'react';
import {
  StatusBar,
  StyleSheet,
  useColorScheme,
  View,
  Platform,
  KeyboardAvoidingView
} from 'react-native';
import Navigation from './src/Navigation';
import { COLORS, Metrix } from './src/constants';
import CustomSplashScreen from './src/components/ui/CustomSplashScreen';
import Toast ,{BaseToast} from 'react-native-toast-message';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import Navigator from './src/Navigation';
import { Provider } from 'react-redux';
import { store } from './src/Redux/store';
import NetworkProvider from './src/Provider/NetworkProvider';
const App = () => {

  const toastConfig = {
  success: (props) => (
    <BaseToast
      {...props}
      style={{ borderLeftColor: "green" }}
      contentContainerStyle={{ paddingHorizontal: Metrix.HorizontalSize(15) }}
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
const isIOS = Platform.OS === "ios";

  return (
    <NetworkProvider>
      <Provider store={store}>
        <SafeAreaView style={styles.container}>
          <StatusBar
            backgroundColor={COLORS.lightBackground}
            barStyle="light-content"
          />
          {isIOS ? (
            <KeyboardAvoidingView
              style={{ flex: 1 }}
              behavior="padding"
              keyboardVerticalOffset={0}
            >
              <Navigator />
            </KeyboardAvoidingView>
          ) : (
            // ✅ On Android, don't wrap in KAV — let adjustResize handle it
            <View style={{ flex: 1 }}>
              <Navigator />
            </View>
          )}

          <Toast
            config={toastConfig}
            bottomOffset={Platform.Version >= 35 ? 60 : 30}
          />
        </SafeAreaView>
      </Provider>
    </NetworkProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default App;
