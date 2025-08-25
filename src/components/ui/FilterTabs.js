// FilterTabs.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';

const FilterTabs = ({ options, activeFilter, onFilterChange, tabSpacing = Metrix.HorizontalSize(0) }) => {
  return (
    <View style={styles.container}>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 12 }}
      >
        {options.map((option, index) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.tab,
              activeFilter === option.id && styles.activeTab,
              { marginRight: index === options.length - 1 ? 0 : tabSpacing } 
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
  
  tab: {
    paddingHorizontal: Metrix.HorizontalSize(12),
    paddingVertical: Metrix.VerticalSize(8),
    borderRadius: Metrix.Radius,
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
