// src/components/SectionHeader.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Ionicons from 'react-native-vector-icons/Ionicons';
const BookHeader = ({ title, showMyBooks = true, myBooks }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {showMyBooks && (
        <TouchableOpacity style={styles.myBooksContainer} onPress={myBooks}>
          <Text style={styles.myBooks}>My Books</Text>
          <Ionicons
            name="arrow-forward"
            size={16}
            color={COLORS.secondaryText}
            style={styles.icon}
          />
        </TouchableOpacity>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Metrix.HorizontalSize(20),
    marginBottom: Metrix.VerticalSize(15),
  },
  title: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    fontWeight: 'bold',
  },
  myBooksContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: Metrix.HorizontalSize(100),
    height: Metrix.VerticalSize(40),
    borderRadius: Metrix.Radius,
    backgroundColor:COLORS.secondary,
    justifyContent: 'center',
  
  },
  myBooks: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyMedium,
    color: COLORS.secondaryText,
    marginRight: Metrix.HorizontalSize(4),
    fontWeight: '700',
  },
  icon: {
    marginTop: 1,
  },
});

export default BookHeader ;
