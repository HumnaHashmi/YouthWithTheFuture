import React from 'react';
import { StyleSheet, View } from 'react-native';
import WebView from 'react-native-webview';

const BookDetailsScreen = () => {
  const bookUrl = "https://icseindia.org/document/sample.pdf";
  const viewerUrl = `https://docs.google.com/gview?embedded=true&url=${bookUrl}`;

  return (
    <View style={styles.container}>
      <WebView source={{ uri: viewerUrl }} style={{ flex: 1 }} />
    </View>
  );
};

export default BookDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
