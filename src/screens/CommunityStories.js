// src/screens/CommunityStories.js
import React, { useState } from 'react';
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
import Button from '../components/ui/Button';
import Gallery from 'react-native-vector-icons/FontAwesome';
import Camera from 'react-native-vector-icons/Octicons'
import CloseIcon from 'react-native-vector-icons/AntDesign'
import Trash from 'react-native-vector-icons/FontAwesome'
import AntDesign from 'react-native-vector-icons/AntDesign';
import Toast from 'react-native-toast-message';

const CommunityStories = ({ navigation }) => {

    const [addPost , setAddPost]=useState(false)
    const [createPost , setCreatePost]=useState(false)
    const [showImage, setShowImage] = useState(false)
    const [postText, setPostText] = useState("");
    const [activeMenu, setActiveMenu] = useState(null);
    const [like,setLike]=useState(false)
    const toggleMenu = (postId) => {
      setActiveMenu(activeMenu === postId ? null : postId);
    };

    const handlePost =()=>{
        setCreatePost(true)
    }
     const handleGalleryPress = () => {
        setShowImage(true)
    }
 const removeImage = () => {
        setShowImage(false)
    }

  const [posts, setPosts] = useState([
    {
      id: 1,
        name: 'Alexander Kane',
      time: '20 July',
    type: 'bookReview',
    bookTitle: 'Atomic Habits',
    review: 'An amazing book that really changed how I approach daily habits.',
 avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop',
      likes: 5,
      liked: false,
    },
    {
      id: 2,
      name: 'Alexander Kane',
      time: '20 July',
    type: 'bookReview',
    bookTitle: 'Atomic Habits',
    review: 'An amazing book that really changed how I approach daily habits.',
 avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop',
      likes: 0,
      liked: false,
    },
     {
      id: 3,
      name: 'Alexander Kane',
      time: '20 July',
    type: 'bookReview',
    bookTitle: 'Atomic Habits',
    review: 'An amazing book that really changed how I approach daily habits.',
 avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop',
      liked: false,
      likes: 0,
    },
     {
    id: 4,
    name: 'Alexander Kane',
      time: '20 July',
    type: 'bookReview',
    bookTitle: 'Atomic Habits',
    review: 'An amazing book that really changed how I approach daily habits.',
 avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    image: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=400&h=300&fit=crop',
       likes: 10,
    liked: false,
  },
  ]);

const toggleLike = (postId) => {
  setPosts((prevPosts) =>
    prevPosts.map((post) =>
      post.id === postId
        ? {
            ...post,
            liked: !post.liked,
            likes: post.liked ? post.likes - 1 : post.likes + 1,
          }
        : post
    )
  );
};


  const PostCard = ({ post }) => (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Image source={{ uri: post.avatar }} style={styles.avatar} />
        <View style={styles.userInfo}>
          <Text style={styles.userName}>{post.name}</Text>
          <Text style={styles.postTime}>{post.time}</Text>
        </View>
        <TouchableOpacity style={styles.moreButton}         onPress={() => toggleMenu(post.id)}
>
         <Dots
         name='dots-three-vertical'
         size={20}
         color={COLORS.lightGray}
         />
        </TouchableOpacity>
      </View>
        {/* Show menu when this post is active */}
   {activeMenu === post.id && (
  <View style={styles.dropdownMenu}>
    <TouchableOpacity 
      style={styles.removeRow}
      onPress={() => Toast.show({
        text1: 'Removed',
        text2: 'Post Removed Successfully!',
        position:'bottom',
      })}
    >
      <Trash name='trash' color={COLORS.red} size={20} style={styles.trash} />
      <Text style={styles.menuItem}>Remove</Text>
    </TouchableOpacity>
  </View>
)}


     {post.type === 'bookReview' ? (
  <View style={styles.bookReview}>
    <Text style={styles.bookTitle}>{post.bookTitle}</Text>
    <Text style={styles.bookReviewText}>{post.review}</Text>
  </View>
) : post.text ? (
  <Text style={styles.postText}>{post.text}</Text>
) : null}

      {post.image ? (
        <Image source={{ uri: post.image }} style={styles.postImage} />
      ) : null}
      
    <View style={styles.likesSection}>
  <TouchableOpacity onPress={() => toggleLike(post.id)}>
    <AntDesign
      name={post.liked ? "like1" : "like2"}
      size={23}
      color={post.liked ? COLORS.primary : COLORS.likeColor}
    />
  </TouchableOpacity>
  <Text style={styles.likeCount}>{post.likes}</Text>
</View>


    </View>
  );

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
      source={{ uri: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face" }}
      style={styles.userAvatar}
    />
    
{!addPost ? (
      <TouchableOpacity
      style={styles.inputContainer}
      onPress={() => setAddPost(true)}
    >
      <Text style={styles.addPostText}>Type something</Text>
    </TouchableOpacity>
) : (
  <Text style={styles.username}>Adrian John</Text>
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

                            <View style={styles.actionRow}>
                                <TouchableOpacity
                                    style={[styles.mediaButton, { backgroundColor: "#FDB8241A" }]}
                                    onPress={handleGalleryPress}
                                >
                                    <Gallery name="photo" size={18} color={COLORS.secondary} />
                                </TouchableOpacity>
                                
                                <TouchableOpacity style={[styles.mediaButton, { backgroundColor: "#6E5FF41A" }]}>
                                    <Camera name="device-camera" size={18} color={COLORS.primary} />
                                </TouchableOpacity>
                                
                                <View style={styles.postButton}>
                                    <Button text="Post" style={styles.postButtonText}
                                        onPress={handlePost}
                                    />
                                </View>
                            </View>
                            {showImage && (
                                <View style={styles.selectedImageContainer}>
                                    <Image
                                        source={{ uri: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }}
                                        style={styles.selectedImage}
                                    />
                                    <TouchableOpacity
                                        style={styles.removeImageButton}
                                        onPress={removeImage}
                                    >
                                        <CloseIcon name="close" size={12} color={COLORS.white} />
                                    </TouchableOpacity>
                                </View>
                            )}
                        </>
                    )}
                </View>






        {/* Posts Feed */}
        <View style={styles.feedContainer}>
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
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

actionRow: {
  flexDirection: 'row',
  justifyContent: 'flex-start',
  alignItems: 'center',
  marginTop: Metrix.VerticalSize(10),
},

mediaButton: {
  width: Metrix.HorizontalSize(35),
  height: Metrix.HorizontalSize(35),
  borderRadius: Metrix.Radius,
  justifyContent: 'center',
  alignItems: 'center',
  marginRight: Metrix.HorizontalSize(10),
},

mediaButtonText: {
  fontSize: Metrix.FontSmall,
  fontFamily: FONTS.GilroyBold,
  color: COLORS.white,
  fontWeight: 'bold',
},

postButton:{
    marginLeft:Metrix.HorizontalSize(120),
    marginTop:Metrix.VerticalSize(20)
},

postButtonText: {
  color: COLORS.white,
  fontFamily: FONTS.GilroyBold,
  fontSize: Metrix.FontSmall,
  paddingHorizontal: Metrix.HorizontalSize(35),
  paddingVertical: Metrix.VerticalSize(12),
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
    selectedImageContainer: {
        borderRadius: Metrix.Radius,
        paddingTop:'5'
    },

    selectedImage: {
        width: '29%',
        height: Metrix.VerticalSize(100),
        borderRadius: Metrix.LightRadius,
        resizeMode: 'cover',

    },

    removeImageButton: {
        position: 'absolute',
        top: Metrix.VerticalSize(0),
        left : Metrix.HorizontalSize(75),
        backgroundColor: COLORS.red,
        borderRadius: Metrix.LightRadius,
        width: Metrix.HorizontalSize(21),
        height: Metrix.VerticalSize(21),
        justifyContent: 'center',
        alignItems: 'center',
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