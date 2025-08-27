import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';

const FilterTabs = ({ options, activeFilter, onFilterChange, tabSpacing = 10 }) => {
  const renderItem = ({ item, index }) => (
    <TouchableOpacity
      key={item.id}
      style={[
        styles.tab,
        activeFilter === item.id && styles.activeTab 
           ]}
      onPress={() => onFilterChange(item.id)}
    >
      <Text
        style={[
          styles.tabText,
          activeFilter === item.id && styles.activeTabText,
        ]}
      >
        {item.label}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <FlatList
        horizontal
        data={options}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
      />
      
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: Metrix.VerticalSize(15),
  },
  flatListContent: {
    alignItems: 'center',
    // paddingHorizontal: Metrix.HorizontalSize(5),
  },
  tab: {
    paddingHorizontal: Metrix.HorizontalSize(13),
    paddingVertical: Metrix.VerticalSize(4),
    borderRadius: Metrix.Radius,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: COLORS.transparent,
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
