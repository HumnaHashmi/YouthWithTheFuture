import React from 'react';
import { StyleSheet, View } from 'react-native';
import WebView from 'react-native-webview';

const DonateDetailScreen = () => {
  const donateScreen = "https://secure.qgiv.com/for/tlf/embed/46516/";

  return (
    <View style={styles.container}>
      <WebView source={{ uri: donateScreen }} style={{ flex: 1 }} />
    </View>
  );
};

export default DonateDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
