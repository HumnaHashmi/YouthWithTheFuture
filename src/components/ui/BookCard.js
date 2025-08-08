import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';

const BookCard = ({ book, onPress }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Image 
        source={typeof book.cover === 'string' ? { uri: book.cover } : book.cover} 
        style={styles.cover} 
      />
       <View style={styles.freeTag}>
                  <Text style={styles.freeText}>Free</Text>
                </View>
      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          By {book.author}
        </Text>
      </View>
      
    </TouchableOpacity>
    
  );
};

const styles = StyleSheet.create({
  container: {
    width: Metrix.HorizontalSize(120),
    marginRight: Metrix.HorizontalSize(15),
  },
  cover: {
    width: '100%',
    height: Metrix.VerticalSize(160),
    borderRadius: Metrix.LightRadius,
    marginBottom: Metrix.VerticalSize(8),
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
  author: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
  },
  freeTag: {
    position: 'absolute',
    top: Metrix.VerticalSize(3),
    right: Metrix.HorizontalSize(3),
    backgroundColor:'#03030380',
    borderRadius: Metrix.Radius,
    paddingHorizontal: Metrix.HorizontalSize(10),
    paddingVertical: Metrix.VerticalSize(4),
  },
  freeText: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.white,
  },
});

export default BookCard;