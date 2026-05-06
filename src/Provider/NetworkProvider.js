import React, { useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import Toast from 'react-native-toast-message';

let wasConnected = true;

const NetworkProvider = ({ children }) => {
  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener(state => {
      const isConnected =
        state.isConnected && state.isInternetReachable !== false;

      // Internet LOST
      if (!isConnected && wasConnected) {
        Toast.show({
          type: 'error',
          text1: 'No Internet Connection',
          text2: 'You are offline',
          position: 'bottom',
        });
      }

      // Internet BACK
      if (isConnected && !wasConnected) {
        Toast.show({
          type: 'success',
          text1: 'Back Online',
          text2: 'Internet connection restored',
          position: 'bottom',
        });
      }

      wasConnected = isConnected;
    });

    return () => unsubscribe();
  }, []);

  return children;
};

export default NetworkProvider;
