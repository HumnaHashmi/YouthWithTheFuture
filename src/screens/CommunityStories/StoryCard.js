import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import React from 'react';
import { COLORS, FONTS, Metrix } from '../../constants';
import Dots from 'react-native-vector-icons/Entypo';
import Trash from 'react-native-vector-icons/Feather';
import StoryLike from './StoryLike';
import moment from 'moment';
import {
  useAddStoryLikeMutation,
  useLazyDeleteStoryQuery,
} from '../../api/mainApi';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';
const StoryCard = ({ story, stories, setStories }) => {
  const user = useSelector(state => state.auth.user);
  console.log(story, 'stroy......');
  console.log(stories, 'stories in StoryCard');
  console.log(user, 'current user in StoryCard');
  const [deleteStory, setDeleteStory] = React.useState({});
  const [activeMenu, setActiveMenu] = React.useState(null);
  const [addStoryLike] = useAddStoryLikeMutation();
  const [triggerDeleteStory] = useLazyDeleteStoryQuery();
  if (deleteStory[story.id]) {
    return <View style={styles.postCard}></View>;
  }

  const postTime = moment(story.createdOn).fromNow();
  const toggleMenu = postId => {
    setActiveMenu(activeMenu === postId ? null : postId);
  };
  const handleDeleteStory = storyId => async () => {
    console.log('Removing story with ID:', storyId);
    try {
      const payload = {
        storyId: storyId,
      };
      console.log('Payload for deletion:', payload);
      const res = await triggerDeleteStory(storyId).unwrap();
      setDeleteStory(prev => ({ ...prev, [storyId]: true }));
      Toast.show({
        type: 'success',
        text1: 'Story Deleted!',
        position: 'bottom',
      });

      console.log(res, 'delete story response>>>>>>>>>>.');
    } catch (error) {
      console.error('Error deleting story:', error);
    }
  };

  const toggleLike = async storyId => {
    console.log('Toggling like for story ID:', storyId);
    const currentStory = stories.find(s => s.id === storyId);
    const currentIsLiked = currentStory.isLiked;
    const newIsLiked = !currentIsLiked;
    console.log(
      currentStory,
      currentIsLiked,
      newIsLiked,
      'currentStory,currentIsLiked,newIsLiked',
    );
    setStories(prevStories =>
      prevStories.map(story =>
        story.id === storyId
          ? {
              ...story,
              isLiked: newIsLiked,
              likeCount: newIsLiked
                ? story.likeCount + 1 // Increment if liking
                : story.likeCount - 1, // Decrement if unliking
            }
          : story,
      ),
    );

    // 3. Call API
    try {
      const res = await addStoryLike({ storyId, isLiked: newIsLiked }).unwrap();
      console.log(res, 'like/unlike response>>>>>>>>>>.');
    } catch (error) {
      // 4. Revert on error
      setStories(prevStories =>
        prevStories.map(story =>
          story.id === storyId
            ? {
                ...story,
                isLiked: currentIsLiked,
                likeCount: currentStory.likeCount,
              }
            : story,
        ),
      );
    }
  };
  return (
    <View style={styles.postCard}>
      <View style={styles.postHeader}>
        <Image
          source={
            story?.user?.profilePicture
              ? { uri: story.user.profilePicture }
              : require('../../Assets/images/dummy.png')
          }
          style={styles.avatar}
        />

        <View style={styles.userInfo}>
          <Text style={styles.userName}>
            {story.user?.firstName} {story.user.lastName}
          </Text>
          <Text style={styles.postTime}>{postTime}</Text>
        </View>
        {user.id === story.user.id && (
          <TouchableOpacity
            style={styles.moreButton}
            onPress={() => toggleMenu(story.id)}
            activeOpacity={0.6}
          >
            <Dots
              name="dots-three-vertical"
              size={20}
              color={COLORS.lightGray}
            />
          </TouchableOpacity>
        )}
      </View>
      {/* Show menu when this story is active */}
      {activeMenu === story.id && (
        <View style={styles.dropdownMenu}>
          <TouchableOpacity
            style={styles.removeRow}
            onPress={handleDeleteStory(story.id)}
            activeOpacity={0.6}
          >
            <Trash
              name="trash"
              color={COLORS.red}
              size={20}
              style={styles.trash}
            />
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
        <View style={styles.imageContainer} pointerEvents="none">
          <Image
            source={{ uri: story.storyPicture }}
            style={styles.postImage}
          />
        </View>
      ) : null}

      <StoryLike
        storyId={story.id}
        likeCount={story.likeCount}
        isLiked={story.isLiked}
        onToggleLike={toggleLike}
      />
    </View>
  );
};

export default StoryCard;

const styles = StyleSheet.create({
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
  userName: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    fontWeight: '700',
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
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItem: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    // paddingVertical: Metrix.VerticalSize(8),
    color: COLORS.error,
    textDecorationLine: 'underline',
    paddingHorizontal: Metrix.HorizontalSize(5),
    paddingVertical: Metrix.VerticalSize(5),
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
  imageContainer: {
    width: '100%',
    overflow: 'hidden',
  },
});
