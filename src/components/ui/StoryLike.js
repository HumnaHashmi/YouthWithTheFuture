// src/components/ui/LikeButton.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { COLORS, FONTS, Metrix } from '../../constants';

const StoryLike = ({ storyId, likeCount, isLiked, onToggleLike }) => {
  return (
    <View style={styles.likesSection}>
      <TouchableOpacity onPress={() => onToggleLike(storyId)}>
        <AntDesign
          name={isLiked ? "like1" : "like2"}
          size={23}
  color={isLiked ? COLORS.primary : "#999999"}  // purple if liked, gray if not

/>
      </TouchableOpacity>
      <Text style={styles.likeCount}>{likeCount}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  likesSection: {
    paddingHorizontal: Metrix.HorizontalSize(15),
    paddingVertical: Metrix.VerticalSize(12),
    borderTopWidth: 0.5,
    borderTopColor: COLORS.softBlue,
    flexDirection: 'row',
  },
  likeCount: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    paddingLeft: Metrix.HorizontalSize(5),
    color: COLORS.likeColor,
    marginTop: Metrix.VerticalSize(4),
  },
});

export default StoryLike;