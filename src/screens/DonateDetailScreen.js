import React from 'react';
import { StyleSheet, View } from 'react-native';
import WebView from 'react-native-webview';
import GoBack from '../components/ui/GoBack';
import { Metrix } from '../constants';
const DonateDetailScreen = () => {
  const donateScreen = "https://secure.qgiv.com/for/tlf/embed/46516/";

  return (
    <View style={styles.container}>
          <View style={styles.header}>
          <GoBack />
          {/* <View style={styles.headerRight} /> */}
        </View>
      <WebView source={{ uri: donateScreen }} style={{ flex: 1 }} />
    </View>
  );
};

export default DonateDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
    header: { paddingHorizontal: Metrix.HorizontalSize(20), paddingTop: Metrix.VerticalSize(5) },
  
});
