import React from 'react';
import { StyleSheet, View } from 'react-native';
import WebView from 'react-native-webview';

const BookDetailsScreen = () => {
  const bookUrl = "https://profilebooks.com/wp-content/uploads/wpallimport/files/PDFs/9781788166331_preview.pdf";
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
