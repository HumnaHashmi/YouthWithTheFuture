import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Image,
  StyleSheet,
} from 'react-native';
import Toast from 'react-native-toast-message';
import ImagePickerComponent from '../../components/ImagePickerComponent';
import { useSelector } from 'react-redux';
import { COLORS, Metrix, FONTS } from '../../constants';
import {
  useAddStoryMutation,
  useUploadStoryPictureMutation,
} from '../../api/mainApi';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import { PermissionsAndroid, Platform } from 'react-native';
import { BASE_URL } from '../../components/config/env';
const AddPostSection = ({
  postText,
  setPostText,

  setSelectedImage,
  selectedImage,
  fetchStories,
  refreshKey,
}) => {
  const [addStory, { isLoading: isStoryLoading }] = useAddStoryMutation();
  const [uploadStoryPicture] = useUploadStoryPictureMutation();

  const { user } = useSelector(state => state.auth);
  const [addPost, setAddPost] = useState(false);
  const [showImage, setShowImage] = useState(false);

  const handleGalleryPress = () => {
    const option = {
      mediaType: 'photo',
      quality: 0.7,
    };
    launchImageLibrary(option, response => {
      if (response.didCancel) return;

      if (response.assets && response.assets[0]) {
        setSelectedImage(response.assets[0].uri);
        setShowImage(true);
      }
    });

    setShowImage(true);
  };

  const requetCameraPermission = async () => {
    console.log('request camera');
    try {
      if (Platform.OS === 'android') {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'App needs access to your camera',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        console.log(granted, 'grantedd');

        return granted === PermissionsAndroid.RESULTS.GRANTED;
      }
    } catch (error) {
      console.log(error);
    }
    return true;
  };

  const handleCameraPress = async () => {
    console.log('camera acces');
    const hasPermission = await requetCameraPermission();
    if (!hasPermission) return;

    const options = {
      mediaType: 'photo',
      quality: 0.7,
      saveToPhotos: true,
    };

    launchCamera(options, response => {
      if (response.didCancel) return;
      if (response.errorCode) {
        console.log('Camera Error:', response.errorMessage);
        return;
      }
      if (response.assets && response.assets[0]) {
        setSelectedImage(response.assets[0].uri);
        setShowImage(true);
      }
    });
  };

  const handlePost = async () => {
    if (!postText.trim() && !selectedImage) {
      Toast.show({
        type: 'error',
        text1: 'Cannot Post Empty Story',
        text2: 'Please add text or an image to your story.',
        position: 'bottom',
      });
      return;
    }
    if (postText.length > 500) {
      Toast.show({
        type: 'error',
        text1: 'Post Too Long',
        text2: 'Please limit your post to 500 characters.',
        position: 'bottom',
      });
      return;
    }
    if (!postText.trim()) {
      Toast.show({
        type: 'error',
        text1: 'Text Required',
        text2: 'Please enter some text for your story.',
        position: 'bottom',
      });
      return;
    }

    try {
      let imageUrl = '';

      if (selectedImage) {
        const uploadRes = await uploadStoryPicture({
          uri: selectedImage,
          type: 'image/jpeg',
          fileName: 'story.jpg',
        }).unwrap();

        imageUrl = uploadRes.imageUrl;
      }

      const payload = {
        description: postText,
        storyPicture: imageUrl,
      };

      await addStory(payload).unwrap();

      Toast.show({
        type: 'success',
        text1: 'Story posted!',
        position: 'bottom',
      });

      setPostText('');
      setSelectedImage(null);
      setShowImage(false);
      setAddPost(false);
      fetchStories();
    } catch (e) {
      console.log('Error:', e);
      Toast.show({
        type: 'error',
        text1: 'Failed to post',
        position: 'bottom',
      });
    }
  };

  const getProfileImageUrl = profilePicture => {
    if (profilePicture.startsWith('http')) {
      return profilePicture;
    }

    return `${BASE_URL}${profilePicture.replace(/\\/g, '/')}`;
  };

  const removeImage = async () => {
    setSelectedImage(null);
    setShowImage(false);
  };
  return (
    <View style={styles.addPostSection}>
      <View style={styles.row}>
        <Image
          source={
            user?.profilePicture
              ? { uri: `${BASE_URL}${user.profilePicture}` }
              : require('../../Assets/images/dummy.png')
          }
          style={styles.userAvatar}
          key={`${user?.profilePicture}_${refreshKey}`}
        />

        {!addPost ? (
          <TouchableOpacity
            style={styles.inputContainer}
            onPress={() => setAddPost(true)}
          >
            <Text style={styles.addPostText}>Type something</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.username}>{user.fullName}</Text>
        )}
      </View>

      {addPost && (
        <>
          <TextInput
            style={[
              styles.inputContainer,
              {
                marginTop: Metrix.VerticalSize(8),
                marginLeft: Metrix.HorizontalSize(1),
                marginRight: Metrix.HorizontalSize(11),
              },
            ]}
            placeholder="Type something"
            placeholderTextColor={COLORS.tertiaryText}
            value={postText}
            onChangeText={setPostText}
            multiline={true}
            onContentSizeChange={e => {
              e.nativeEvent.contentSize.height;
            }}
            maxLength={500}
          />

          <ImagePickerComponent
            showImage={showImage}
            loading={isStoryLoading}
            handleGalleryPress={handleGalleryPress}
            handleCameraPress={handleCameraPress}
            handlePost={handlePost}
            removeImage={removeImage}
            selectedImage={selectedImage}
          />
        </>
      )}
    </View>
  );
};

export default AddPostSection;

const styles = StyleSheet.create({
  addPostSection: {
    backgroundColor: COLORS.white,
    paddingHorizontal: Metrix.HorizontalSize(15),
    paddingVertical: Metrix.VerticalSize(30),
    marginBottom: Metrix.VerticalSize(20),
    borderRadius: Metrix.LightRadius,
    marginHorizontal: Metrix.HorizontalSize(15),
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 3,
  },
  username: {
    fontWeight: '700',
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyBold,
    marginLeft: Metrix.HorizontalSize(10),
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  userAvatar: {
    width: Metrix.HorizontalSize(40),
    height: Metrix.HorizontalSize(40),
    borderRadius: Metrix.HorizontalSize(20),
  },
  inputContainer: {
    flex: 1,
    marginLeft: Metrix.HorizontalSize(12),
    paddingLeft: Metrix.HorizontalSize(15),
    minHeight: Metrix.HorizontalSize(40),
    borderRadius: Metrix.Radius,
    justifyContent: 'center',
    borderColor: COLORS.softBlue,
    borderWidth: 1,
  },

  addPostText: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
  },
});
