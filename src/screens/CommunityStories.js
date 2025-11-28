// src/screens/CommunityStories.js
import React, { useState,useEffect, use } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';
import Like from 'react-native-vector-icons/EvilIcons'
import Dots from 'react-native-vector-icons/Entypo'
import Trash from 'react-native-vector-icons/FontAwesome'
import AntDesign from 'react-native-vector-icons/AntDesign';
import Toast from 'react-native-toast-message';
import { ActivityIndicator } from 'react-native';
import { useGetUserFeedStoriesPageListMutation,useAddStoryLikeMutation,useLazyDeleteStoryQuery,useAddStoryMutation ,useUploadStoryPictureMutation} from '../api/mainApi';
import StoryLike from '../components/ui/StoryLike';
import { useSelector } from 'react-redux';
import ImagePickerComponent from '../components/ImagePickerComponent';
import { launchCamera, launchImageLibrary } from "react-native-image-picker";
import { PermissionsAndroid, Platform } from 'react-native';
import moment from 'moment';

const CommunityStories = () => {
 const BASE_IMAGE_URL = 'http://132.148.165.22:1597/';
  const DEFAULT_AVATAR = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png';
    const {user}=useSelector((state)=>state.auth)
    console.log(user,"user????????/")
    const [addPost , setAddPost]=useState(false)
    const [createPost , setCreatePost]=useState(false)
    const [showImage, setShowImage]=useState(false)
    const [postText, setPostText]=useState("");
    const [deleteStory,setDeleteStory]=useState({})
    const [activeMenu, setActiveMenu]=useState(null);
    const [storiesList, setStoriesList]=useState([]);
  const [loading, setLoading] = useState(false);

    const [getStories, { data: storiesData, isLoading, error }] = useGetUserFeedStoriesPageListMutation();
    const [addStory,{isLoading:isStoryLoading}]=useAddStoryMutation();
    const [uploadStoryPicture] = useUploadStoryPictureMutation();

    const [addStoryLike] = useAddStoryLikeMutation();
    const [triggerDeleteStory] = useLazyDeleteStoryQuery();
    const [likedStories, setLikedStories] = useState({});
    const [selectedImage, setSelectedImage] = useState(null); 
  const [refreshKey, setRefreshKey] = useState(0); // ✅ Add refresh key
    
      useEffect(() => {
    console.log('User data changed in CommunityStories:', {
      profilePicture: user?.profilePicture,
      fullName: user?.fullName
    });
    setRefreshKey(prev => prev + 1);
  }, [user?.profilePicture, user?.fullName]);

      
  const getProfileImageUrl = (profilePicture) => {
    if (!profilePicture) {
      return DEFAULT_AVATAR;
    }
    
    if (profilePicture.startsWith('http')) {
      return profilePicture;
    }
    
    return `${BASE_IMAGE_URL}${profilePicture.replace(/\\/g, '/')}`;
  };
const fetchStories = async () => {
  setLoading(true)
  try {
    const payload = {
      pageNumber: 1,
      pageSize: 10,
      recordCount: 0,
      searchTerm: "",
      bookTypeId: 0,
      eventTypeId: 0,
      filterTypeId: 0,
      storyTypeId: 0,
      userId: 0,
    };
    const result = await getStories(payload).unwrap();
    console.log("GET STORIES API Response:", result);
     const stories = result?.list || [];

    setStoriesList(stories);

    // Initialize likedStories state
    const initialLikedStories = {};
    stories.forEach(story => {

      // If story belongs to current user, mark as liked
      if (story.user.id === user.id) {
                  console.log(user.id,story.user.id,"user id")

        initialLikedStories[story.id] = true;
      } else {
        initialLikedStories[story.id] = false;
      }
    });
    setLikedStories(initialLikedStories);



    console.log(stories,'mapped stories>>>>>>>>>>.');
  } catch (error) {
    console.error("❌ Error fetching stories:", error);
  }finally {
        setLoading(false);
      }
};


  useEffect(() => {
    fetchStories();
  }, []);

const stories = storiesData?.list || [];
  console.log(stories,'stories data>>>>>>>>>>>>>.');



    const toggleMenu = (postId) => {
      setActiveMenu(activeMenu === postId ? null : postId);
    };

const handlePost = async () => {
  try {
    let imageUrl = "";

    if (selectedImage) {
      const uploadRes = await uploadStoryPicture({
        uri: selectedImage,
        type: "image/jpeg",
        fileName: "story.jpg",
      }).unwrap();

      imageUrl = uploadRes.imageUrl; // <-- FULL URL
    }

    const payload = {
      description: postText,
      storyPicture: imageUrl,
    };

    await addStory(payload).unwrap();

    Toast.show({ type: "success", text1: "Story posted!" , position:'bottom'});

    setPostText("");
    setSelectedImage(null);
    setShowImage(false);
    setAddPost(false);
    fetchStories();

  } catch (e) {
    console.log("❌ Error:", e);
    Toast.show({ type: "error", text1: "Failed to post", position:'bottom' });
  }
};


     const handleGalleryPress = () => {
      const option={
        mediaType:'photo',
        quality:0.7,
      };
      launchImageLibrary(option, (response=>{
       if( response.didCancel) return;
      
    if (response.assets && response.assets[0]) {
          setSelectedImage(response.assets[0].uri);
          setShowImage(true);
        }      
      }))

        setShowImage(true)
    }

  const requetCameraPermission=async()=>{
    console.log("request camera")
   try{
     if(Platform.OS==='android'){
      const granted =await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.CAMERA,{
          title: "Camera Permission",
        message: "App needs access to your camera",
        buttonNeutral: "Ask Me Later",
        buttonNegative: "Cancel",
        buttonPositive: "OK"

        }
      );
              console.log(granted,"grantedd")

          return granted === PermissionsAndroid.RESULTS.GRANTED;

    }
   }catch(error){
      console.log(error)
    }
    return true;
  }

const handleCameraPress = async () => {
  console.log("camera acces")
  const hasPermission = await requetCameraPermission();
  if (!hasPermission) return;

  const options = {
    mediaType: 'photo',
    quality: 0.7,
    saveToPhotos: true,
  };

  launchCamera(options, (response) => {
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

 const removeImage = async () => {
    setSelectedImage(null)
        setShowImage(false)
    }

 

const toggleLike = async (storyId) => {
  // 1. Find the story
  const currentStory = storiesList.find(s => s.id === storyId);
  const currentIsLiked = currentStory.isLiked;
  const newIsLiked = !currentIsLiked;

  // 2. Optimistic update (update UI immediately)
  setStoriesList(prevStories =>
    prevStories.map(story =>
      story.id === storyId
        ? {
            ...story,
            isLiked: newIsLiked,
            likeCount: newIsLiked 
              ? story.likeCount + 1    // Increment if liking
              : story.likeCount - 1    // Decrement if unliking
          }
        : story
    )
  );

  // 3. Call API
  try {
    await addStoryLike({ storyId, isLiked: newIsLiked }).unwrap();
    
  } catch (error) {
    // 4. Revert on error
    setStoriesList(prevStories =>
      prevStories.map(story =>
        story.id === storyId
          ? { ...story, isLiked: currentIsLiked, likeCount: currentStory.likeCount }
          : story
      )
    );
  }
};
const handleDeleteStory = (storyId) => async () => {
  console.log("Removing story with ID:", storyId);
  try{
    const payload={
    storyId: storyId,
  }
console.log("Payload for deletion:", payload);
const res=await triggerDeleteStory(storyId).unwrap();
    setDeleteStory(prev => ({ ...prev, [storyId]: true }));
        Toast.show({ type: "success", text1: "Story Deleted!" , position:'bottom'});

console.log(res,'delete story response>>>>>>>>>>.'); 
   
}catch(error){    
  console.error("❌ Error deleting story:", error); 
}
};
  const StoryCard = ({ story }) => {
    console.log(story,"stroy......")
    if(deleteStory[story.id]){
      return     <View style={styles.postCard}></View>

    }
    const postTime=moment(story.createdOn).fromNow()
    return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Image source={{ uri: story?.user.profilePicture ? story?.user.profilePicture : "https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png"  }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{story.user?.firstName} {story.user.lastName}</Text>
          <Text style={styles.postTime}>{postTime || 'unknown time'}</Text>
        </View>
        <TouchableOpacity style={styles.moreButton}         onPress={() => toggleMenu(story.id)}
>
         <Dots
         name='dots-three-vertical'
         size={20}
         color={COLORS.lightGray}
         />
        </TouchableOpacity>
      </View>
        {/* Show menu when this story is active */}
   {activeMenu === story.id && (
  <View style={styles.dropdownMenu}>
    <TouchableOpacity 
      style={styles.removeRow}
      onPress={handleDeleteStory(story.id)}
    >
      <Trash name='trash' color={COLORS.red} size={20} style={styles.trash} />
      <Text style={styles.menuItem}>Remove</Text>
    </TouchableOpacity>
  </View>
)}


     {story.type === 'bookReview' ? (
  <View style={styles.bookReview}>
    <Text style={styles.bookTitle}>{story.bookTitle}</Text>
    <Text style={styles.bookReviewText}>{story.review}</Text>
  </View>
) : story.description ? (
  <Text style={styles.postText}>{story.description}</Text>
) : null}

      {story.storyPicture ? (
        <Image source={{ uri: story.storyPicture }} style={styles.postImage} />
      ) : null}
      
 <StoryLike 
  storyId={story.id}
  likeCount={story.likeCount}
  isLiked={story.isLiked}
  onToggleLike={toggleLike}
/>


    </View>
    )
  };
if (loading) {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: COLORS.white
    }}>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  );
}

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.lightBackground} />
      
      <ScrollView 
        style={styles.scrollContainer}
        contentContainerStyle={{ paddingBottom: Metrix.VerticalSize(20) }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <GoBack />
          {/* <View style={styles.headerRight} /> */}
        </View>
          <Text style={styles.headerTitle}>Community Stories</Text>


     <View style={styles.addPostSection}>
  <View style={styles.row}>
    <Image
      source={{ uri: getProfileImageUrl(user?.profilePicture) }} // ✅ Use helper function
      style={styles.userAvatar}
      key={`${getProfileImageUrl(user?.profilePicture)}_${refreshKey}`} // ✅ Force re-render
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

  {/* Expanded UI appears BELOW the first row */}
   {addPost && (
                        <>
                          <TextInput
  style={[styles.inputContainer, {
    marginTop: Metrix.VerticalSize(8),
    marginLeft: Metrix.HorizontalSize(1),
    marginRight: Metrix.HorizontalSize(11)
  }]}
  placeholder="Type something"
  placeholderTextColor={COLORS.tertiaryText}
  value={postText}
  onChangeText={setPostText}
  multiline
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

        {/* Posts Feed */}
        <View style={styles.feedContainer}>
          {storiesList.map((post) => (
            <StoryCard key={post.id} story={post} />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
  },
  header: { paddingHorizontal: Metrix.HorizontalSize(20), paddingTop: Metrix.VerticalSize(5) },

  headerTitle: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    fontWeight: '700',
    marginLeft:Metrix.HorizontalSize(30),
    marginBottom:Metrix.VerticalSize(30)
  },
  headerRight: {
    width: Metrix.HorizontalSize(40),
  },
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
  height: Metrix.HorizontalSize(40),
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

textInput: {
  marginTop: Metrix.VerticalSize(10),
  borderWidth: 1,
  borderColor: COLORS.softBlue,
  borderRadius: Metrix.Radius,
  paddingHorizontal: Metrix.HorizontalSize(10),
  paddingVertical: Metrix.VerticalSize(8),
  fontSize: Metrix.FontRegular,
  fontFamily: FONTS.GilroyRegular,
  color: COLORS.primaryText,
  textAlignVertical: 'top',
},

  feedContainer: {
    paddingHorizontal: Metrix.HorizontalSize(15),
  },
  postCard: {
    backgroundColor: COLORS.white,
    marginBottom: Metrix.VerticalSize(8),
    borderRadius: Metrix.LightRadius,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Metrix.HorizontalSize(15),
    paddingTop: Metrix.VerticalSize(15),
    paddingBottom: Metrix.VerticalSize(10),
  },
  avatar: {
    width: Metrix.HorizontalSize(45),
    height: Metrix.HorizontalSize(45),
    borderRadius: Metrix.HorizontalSize(22.5),
  },
  userInfo: {
    flex: 1,
    marginLeft: Metrix.HorizontalSize(12),
  },
  userName: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    fontWeight: '700',
  },
  postTime: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
    // marginTop: Metrix.VerticalSize(2),
  },
  moreButton: {
    padding: Metrix.HorizontalSize(5),
  },
  moreIcon: {
    fontSize: Metrix.FontLarge,
    color: COLORS.tertiaryText,
    fontWeight: 'bold',
    transform: [{ rotate: '90deg' }],
  },
  postText: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
    lineHeight: 22,
    paddingHorizontal: Metrix.HorizontalSize(15),
    paddingBottom: Metrix.VerticalSize(10),
  },
  postImage: {
    width: '100%',
    height: Metrix.VerticalSize(200),
    resizeMode: 'cover',
  },
  likesSection: {
    paddingHorizontal: Metrix.HorizontalSize(15),
    paddingVertical: Metrix.VerticalSize(12),
    borderTopWidth: 0.5,
    borderTopColor: COLORS.softBlue,
    flexDirection:'row'
  },
  likeCount: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    paddingLeft: Metrix.HorizontalSize(5),
    color: COLORS.likeColor,
    marginTop:Metrix.VerticalSize(4)
  },
   
    username:{
      fontWeight:'700',
      fontSize:Metrix.FontRegular,
      fontFamily:FONTS.GilroyBold,
      marginLeft:Metrix.HorizontalSize(10)
    },
    dropdownMenu: {
  backgroundColor: COLORS.white,
  position: 'absolute',
  top: Metrix.VerticalSize(35),
  right: Metrix.HorizontalSize(35),
  borderRadius: 8,
  shadowColor: '#000',
  shadowOpacity: 0.1,
  shadowOffset: { width: 0, height: 2 },
  shadowRadius: 4,
  elevation: 3,
  padding: 8,
  zIndex: 999,
  flexDirection:'row',
    alignItems:'center'

},
menuItem: {
  fontSize: Metrix.FontRegular,
  fontFamily: FONTS.GilroyRegular,
  // paddingVertical: Metrix.VerticalSize(8),
  color: COLORS.error,
  textDecorationLine: 'underline',
  paddingHorizontal: Metrix.HorizontalSize(5),
  paddingVertical: Metrix.VerticalSize(5)

},
removeRow: {
  flexDirection: 'row',
  alignItems: 'center',
},
bookReview: {
  paddingHorizontal: Metrix.HorizontalSize(15),
  paddingVertical: Metrix.VerticalSize(10),
  borderRadius: Metrix.Radius,
  marginBottom: Metrix.VerticalSize(10),
},
bookTitle: {
  fontFamily: FONTS.GilroyBold,
  fontSize: Metrix.FontRegular,
  color: COLORS.primary,
  marginBottom: Metrix.VerticalSize(4),
},
bookReviewText: {
  fontFamily: FONTS.GilroyRegular,
  fontSize: Metrix.FontSmall,
  color: COLORS.primaryText,
  lineHeight: 20,
},
});

export default CommunityStories;