import React from 'react';
import { StyleSheet, View } from 'react-native';
import WebView from 'react-native-webview';

const BookDetailsScreen = () => {
  const bookUrl = "https://reactnative.dev/";

  return (
    <View style={styles.container}>
      <WebView source={{ uri: bookUrl }} style={{ flex: 1 }} />
    </View>
  );
};

export default BookDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
