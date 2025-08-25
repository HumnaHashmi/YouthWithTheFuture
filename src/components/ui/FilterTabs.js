import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

const FilterTabs = ({ options, activeFilter, onFilterChange, tabSpacing = 0 }) => {
  return (
    <View style={styles.container}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: tabSpacing,
          // ensure tabs are centered if total width is smaller than screen
          minWidth: SCREEN_WIDTH,
          flexDirection: 'row',
        }}
      >
        {options.map((option, index) => (
          <TouchableOpacity
            key={option.id}
            style={[
              styles.tab,
              activeFilter === option.id && styles.activeTab,
              { marginRight: index === options.length - 1 ? 0 : tabSpacing },
            ]}
            onPress={() => onFilterChange(option.id)}
          >
            <Text
              style={[
                styles.tabText,
                activeFilter === option.id && styles.activeTabText,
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
    minWidth: 30, // ensures small screens still render correctly
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeTab: {
    backgroundColor: COLORS.accent,
  },
  tabText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyMedium,
    color: COLORS.lightGray,
    textAlign: 'center',
  },
  activeTabText: {
    color: COLORS.white,
    fontFamily: FONTS.GilroyBold,
  },
});

export default FilterTabs;
