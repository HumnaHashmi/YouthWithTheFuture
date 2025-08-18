import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
  ScrollView
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';

const CreatePost = ({ navigation }) => {
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.lightBackground} />
      <ScrollView contentContainerStyle={{ paddingBottom: 40 }}>
        
        {/* Header */}
        <View style={styles.header}>
          <GoBack />
          <Text style={styles.headerTitle}>Create Post</Text>
        </View>

        {/* Input Box */}
        <TextInput
          style={styles.textInput}
          placeholder="What's on your mind?"
          placeholderTextColor={COLORS.tertiaryText}
          multiline
          value={text}
          onChangeText={setText}
        />

        {/* Selected Image */}
        {image && (
          <Image source={{ uri: image }} style={styles.selectedImage} />
        )}

        {/* Buttons */}
        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.mediaButton}>
            <Text style={styles.mediaButtonText}>📷 Add Photo</Text>
          </TouchableOpacity>
        </View>

        {/* Post Button */}
        <TouchableOpacity style={styles.postButton}>
          <Text style={styles.postButtonText}>Post</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.lightBackground },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(15),
  },
  headerTitle: {
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    marginLeft: 10,
  },
  textInput: {
    backgroundColor: COLORS.white,
    margin: 15,
    padding: 15,
    borderRadius: Metrix.Radius,
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    minHeight: 120,
    textAlignVertical: 'top',
  },
  selectedImage: {
    width: '90%',
    height: 200,
    alignSelf: 'center',
    borderRadius: Metrix.Radius,
    marginVertical: 10,
  },
  buttonsRow: {
    flexDirection: 'row',
    marginHorizontal: 15,
    marginTop: 10,
  },
  mediaButton: {
    paddingHorizontal: 15,
    paddingVertical: 10,
    backgroundColor: COLORS.softBlue,
    borderRadius: Metrix.Radius,
  },
  mediaButtonText: {
    color: COLORS.white,
    fontFamily: FONTS.GilroyBold,
  },
  postButton: {
    backgroundColor: COLORS.primary,
    marginHorizontal: 15,
    marginTop: 20,
    borderRadius: Metrix.Radius,
    paddingVertical: 15,
    alignItems: 'center',
  },
  postButtonText: {
    color: COLORS.white,
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyBold,
  },
});

export default CreatePost;
