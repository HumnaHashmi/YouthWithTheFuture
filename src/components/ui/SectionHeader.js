// src/components/SectionHeader.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Ionicons from 'react-native-vector-icons/Ionicons';

const SectionHeader = ({ title, showSeeMore = true, onSeeMorePress }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {showSeeMore && (
        <TouchableOpacity style={styles.seeMoreContainer} onPress={onSeeMorePress}>
          <Text style={styles.seeMore}>See More</Text>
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
    paddingLeft: Metrix.HorizontalSize(20),
    // marginRight:Metrix.HorizontalSize(8),
    marginBottom: Metrix.VerticalSize(15),
  },
  title: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    fontWeight: 'bold',
  },
  seeMoreContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    fontFamily: FONTS.GilroyRegular,
  },
  seeMore: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyMedium,
    color: COLORS.secondaryText,
    textDecorationLine: 'underline',
    // marginRight: Metrix.HorizontalSize(1),
  },
  icon: {
    marginTop: 1,
        marginRight: Metrix.HorizontalSize(12),
  },
});

export default SectionHeader;
