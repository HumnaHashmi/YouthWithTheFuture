import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import { useNavigation } from '@react-navigation/native';
const MentorCard = ({ mentor,onPress, showInfo = true }) => {
  console.log(mentor,'mentorcard>>>>>>.');  
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image 
        source={
          mentor.mentorPircture ? { uri: mentor.mentorPircture } : require('../../Assets/images/dummy.png')}  
        style={styles.cover} 
      />
      
     

  
      {showInfo && (
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {mentor.profession}
          </Text>
          <Text style={styles.description} numberOfLines={1}>
            {mentor.description}
          </Text>
          {/* {mentor.price > 0 && (
            <Text style={styles.price}>
              ${mentor.price.toFixed(2)}
            </Text>
          )} */}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: Metrix.HorizontalSize(117),
    position: 'relative',
        marginBottom: Metrix.VerticalSize(20),

  },
  cover: {
    width: '90%',
    height: Metrix.VerticalSize(140),
    // borderRadius: Metrix.LightRadius,
    marginBottom: Metrix.VerticalSize(5),
  },
  info: {
    flex: 1,
    fontFamily: FONTS.GilroyBold,
  },
  title: {
    fontSize: Metrix.FontExtraSmall,
    fontWeight: 'bold',
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(4),
  },
  description: {
    fontSize: Metrix.FontTiny,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    marginBottom: Metrix.VerticalSize(2),
  },
 
});

export default MentorCard;