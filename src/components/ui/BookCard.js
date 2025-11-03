import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, Linking } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import BookDetailsScreen from '../../screens/BookDetailsScreen';
const BookCard = ({ book, onPress, showInfo = true }) => {
  const navigation=useNavigation()
console.log(book,'only books')
const handleBookPress = (book) => {
  // example fallback purchase link
  const purchaseLink = book.purchaseLink || 
    'https://www.amazon.com/48-Laws-Power-Robert-Greene/dp/0140280197';

  if (book.isFree === true || book.price === 0) {
    // Free book → open inside app
    navigation.navigate('BookDetailsScreen', { book });
  } else {
    // Paid book → redirect to external purchase page
    Linking.openURL(purchaseLink);
  }
};

const bookCategory = (book) => {
  if(book.bookingTypeId===1){
    return 'Free';
  }if(book.bookingTypeId===2){
    return 'Paid';
  }if(book.bookingTypeId===3){
    return 'Devotional';
}
}
  return (
    <TouchableOpacity style={styles.container} onPress={()=>handleBookPress(book)}>
      <Image 
        source={typeof book.bookPicturePath === 'string' ? { uri: book.bookPicturePath } : book.bookPicturePath} 
        style={styles.cover} 
      />
      
      {/* Price Tag */}
      <View style={styles.priceTag}>
        <Text style={styles.priceText}>
          {bookCategory(book)}
        </Text>
      </View>

  
      {showInfo && (
        <View style={styles.info}>
          <Text style={styles.title} numberOfLines={2}>
            {book.title}
          </Text>
          <Text style={styles.author} numberOfLines={1}>
            {book.author}
          </Text>
          {/* {book.price > 0 && (
            <Text style={styles.price}>
              ${book.price.toFixed(2)}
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
  },
  cover: {
    width: '90%',
    height: Metrix.VerticalSize(160),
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
    fontSize: Metrix.FontTiny,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    marginBottom: Metrix.VerticalSize(2),
  },
  price: {
    fontSize: Metrix.FontTiny,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primary,
  },
priceTag: {
    position: 'absolute',
    top: Metrix.VerticalSize(8),
    right: Metrix.HorizontalSize(15),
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

  devotionalBadge: {
    position: 'absolute',
    top: Metrix.VerticalSize(40),
    right: Metrix.HorizontalSize(15),
    backgroundColor: '#9C27B0',
    borderRadius: Metrix.Radius,
    paddingHorizontal: Metrix.HorizontalSize(6),
    paddingVertical: Metrix.VerticalSize(2),
    zIndex: 1,
  },
  devotionalText: {
    fontSize: Metrix.FontTiny - 1,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.white,
  },
});

export default BookCard;