import React, { useRef, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';

const FilterTabs = ({ options, activeFilter, onFilterChange, tabSpacing = 10 }) => {
  const flatListRef = useRef(null);

  useEffect(() => {
    const index = options.findIndex((item) => item.id === activeFilter);
    if (index !== -1 && flatListRef.current) {
      flatListRef.current.scrollToIndex({
        index,
        animated: true,
        viewPosition: 0.5, // keeps active tab centered
      });
    }
  }, [activeFilter, options]);

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.tab,
        activeFilter === item.id && styles.activeTab,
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
        ref={flatListRef}
        horizontal
        data={options}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.flatListContent}
        getItemLayout={(data, index) => ({
          length: Metrix.HorizontalSize(60), // estimated tab width
          offset: Metrix.HorizontalSize(60) * index,
          index,
        })}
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
  },
  tab: {
    paddingHorizontal: Metrix.HorizontalSize(13),
    paddingVertical: Metrix.VerticalSize(4),
    borderRadius: Metrix.Radius,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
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
