import React, { useState, useRef } from "react";
import { StyleSheet, View, TouchableOpacity, ActivityIndicator, Text } from "react-native";
import WebView from "react-native-webview";
import Ionicons from "react-native-vector-icons/Ionicons";
import { COLORS, Metrix } from "../constants";
import GoBack from "../components/ui/GoBack";
import { useNavigation } from "@react-navigation/native";
const BookDetailsScreen = () => {
  const bookUrl = "https://icseindia.org/document/sample.pdf";
  const viewerUrl = `https://docs.google.com/gview?embedded=true&url=${bookUrl}`;
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const webViewRef = useRef(null);
  const navigation = useNavigation();
  const onClose=() => {
    navigation.goBack();

  }

  // Timeout safeguard (e.g., 10s)
  React.useEffect(() => {
    let timer;
    if (loading) {
      timer = setTimeout(() => {
        setLoading(false);
        setError(true);
      }, 10000); // 10 seconds fallback
    }
    return () => clearTimeout(timer);
  }, [loading]);

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <GoBack />
        <TouchableOpacity style={styles.closeButton}>
          <Ionicons name="close" size={24} color={COLORS.closeIcon} onPress={onClose} />
        </TouchableOpacity>
      </View>

      {/* Content area */}
      <View style={styles.webviewWrapper}>
        {error ? (
          <View style={styles.errorWrapper}>
            <Text style={styles.errorText}>
              Failed to load book. Please check your internet or try again later.
            </Text>
          </View>
        ) : (
         <WebView
  ref={webViewRef}
  source={{ uri: viewerUrl }}
  style={[styles.webview, { backgroundColor: COLORS.lightBackground }]} // ✅
  containerStyle={{ backgroundColor: COLORS.lightBackground }} // ✅ keeps container background
  onLoadStart={() => {
    setLoading(true);
    setError(false);
  }}
  onLoad={() => setLoading(false)}
  onError={() => {
    setLoading(false);
    setError(true);
  }}
  injectedJavaScript={`
    setTimeout(function() {
      if (document.body.innerText.includes("Sorry") || document.body.innerText.trim() === "") {
        window.ReactNativeWebView.postMessage("pdf-error");
      } else {
        window.ReactNativeWebView.postMessage("pdf-loaded");
      }
    }, 2000);
    true;
  `}
  onMessage={(event) => {
    if (event.nativeEvent.data === "pdf-error") {
      setLoading(false);
      setError(true);
    } else if (event.nativeEvent.data === "pdf-loaded") {
      setLoading(false);
    }
  }}
/>

        )}

        {/* Loader like MyBooks */}
        {loading && !error && (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color={COLORS.primary} />
          </View>
        )}
      </View>
    </View>
  );
};

export default BookDetailsScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.lightBackground,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingTop: Metrix.VerticalSize(5),
  },
  closeButton: {
    padding: 8,
  },
  webviewWrapper: {
    flex: 1,
    position: "relative",
  },
  webview: {
    flex: 1,
      backgroundColor: COLORS.lightBackground, // ✅ ensures no white flash
    position: "relative",
  },
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.lightBackground,
  },
errorWrapper: {
    ...StyleSheet.absoluteFillObject, // ✅ covers entire screen, including header
  justifyContent: "center",
  alignItems: "center",
  padding: 20,
  backgroundColor: COLORS.lightBackground,
  zIndex: 999,
},
  errorText: {
    color: COLORS.error || "red",
    fontSize: 16,
    textAlign: "center",
  },
});
