import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';

const FilterTabs = ({ options, activeFilter, onFilterChange }) => {
  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContainer}
      >
        {options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.tab,
              activeFilter === option.id && styles.activeTab
            ]}
            onPress={() => onFilterChange(option.id)}
          >
            <Text
              style={[
                styles.tabText,
                activeFilter === option.id && styles.activeTabText
              ]}
            >
              {option.label}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Metrix.VerticalSize(15),
  },
  scrollContainer: {
    paddingHorizontal: Metrix.HorizontalSize(10),
  },
  tab: {
    paddingHorizontal: Metrix.HorizontalSize(12),
    paddingVertical: Metrix.VerticalSize(8),
    // marginRight: Metrix.HorizontalSize(-20),
    borderRadius: Metrix.Radius,
    // paddingHorizontal:Metrix.HorizontalSize(20)
    // backgroundColor: COLORS.lightGray,
    // borderWidth: 1,
    // borderColor: COLORS.border,
  },
  activeTab: {
    backgroundColor: COLORS.accent,
    borderColor: COLORS.primary,
  },
  tabText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyMedium,
    color: COLORS.lightGray,
  },
  activeTabText: {
    color: COLORS.white,
    fontFamily: FONTS.GilroyBold,
  },
});

export default FilterTabs;