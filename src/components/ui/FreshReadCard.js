import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from './Button';
import { useNavigation } from '@react-navigation/native';
const FreshReadCard = ({ item, onPress,index,loadingBooks }) => {
  const navigation = useNavigation();
  const handleBookPress=(book)=>{
  navigation.navigate('BookDetailsScreen',{book})
}

  return (
    <View style={[styles.container, index === 0 && { marginLeft: Metrix.HorizontalSize(17) }]}>
      <TouchableOpacity style={[styles.card, { backgroundColor: index%2===0 ? COLORS.primary : COLORS.secondary }]} onPress={onPress}>
        {/* Left Text Section */}
        <View style={styles.textContainer}>
        <Text
  style={styles.description}
  numberOfLines={3}       // limit to 3 lines
  ellipsizeMode="tail"    // add "..." at the end if overflow
>
  {item.freshReadContent}
</Text>

          
          <Button
            text="Read Now"
            onPress={() => handleBookPress(item)}
            style={styles.readButton}
            loading={loadingBooks}
            disabled={loadingBooks}
            // textStyle={styles.readButtonText}
          />
        </View>

        {/* Right Image with Free Tag */}
        <View style={styles.imageContainer}>
          <Image
            source={
              item.bookPicturePath ? { uri: item.bookPicturePath } : require('../../Assets/images/dummy.png')
            }
            style={styles.coverImage}
            resizeMode="cover"
          />
          
          <View style={styles.priceTag}>
            <Text style={styles.priceText}>Free</Text>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(25),
    marginLeft: Metrix.HorizontalSize(10),
  },
  card: {
    flexDirection: 'row',
      borderRadius: Metrix.VerticalSize(15),

    paddingTop: Metrix.VerticalSize(10),
    paddingBottom: Metrix.VerticalSize(10),
    paddingLeft: Metrix.HorizontalSize(20),
    // marginLeft:1,
    alignItems: 'center',
    justifyContent: 'space-between',
    width: Metrix.HorizontalSize(300),
    height: Metrix.VerticalSize(130),
  },
  textContainer: {
    flex: 1.5,
    marginRight: Metrix.HorizontalSize(20),
  },
  description: {
    color: COLORS.white,
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    marginBottom: Metrix.VerticalSize(12),
  },
  readButton: {
    backgroundColor: COLORS.white,
    borderRadius: 25,
    alignSelf: 'flex-start',
    paddingHorizontal: Metrix.HorizontalSize(25),
    paddingVertical: Metrix.VerticalSize(10),
    marginBottom: 0,
        backgroundColor: COLORS.accent,

  },

  imageContainer: {
    flex: 1,
    position: 'relative',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  coverImage: {
    height: '100%',
    width: '80%',
  },
priceTag: {
    position: 'absolute',
    top: Metrix.VerticalSize(5),
    right: Metrix.HorizontalSize(18),
    backgroundColor: '#03030380',
    borderRadius: Metrix.Radius,
    paddingHorizontal: Metrix.HorizontalSize(8),
    paddingVertical: Metrix.VerticalSize(4),
    zIndex: 1,
  },
  priceText: {
    fontSize: Metrix.FontTiny,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.white,
  },
});

export default FreshReadCard;