// src/components/ui/SearchComp.js
import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, FONTS, Metrix } from '../../constants';

const SearchComp = ({ placeholder = "Search", onSearch, onFilter }) => {
  const [searchText, setSearchText] = useState('');

  const handleSearch = () => {
    if (onSearch) {
      onSearch(searchText);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <Icon name="search" size={25} color={COLORS.primary} style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder={placeholder}
          placeholderTextColor={COLORS.tertiaryText}
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />
      </View>
      {/* <TouchableOpacity style={styles.filterButton} onPress={onFilter}>
        <Icon name="options-outline" size={20} color={COLORS.primary} />
      </TouchableOpacity> */}
    </View>
  );
};

export default SearchComp;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Metrix.HorizontalSize(20),
    marginBottom: Metrix.VerticalSize(20),
  },
  searchContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: Metrix.Radius,
    paddingHorizontal: Metrix.HorizontalSize(15),
    marginRight: Metrix.HorizontalSize(10),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  searchIcon: {
    marginRight: Metrix.HorizontalSize(10),
  },
  searchInput: {
    flex: 1,
    height: Metrix.VerticalSize(45),
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  filterButton: {
    width: Metrix.HorizontalSize(45),
    height: Metrix.VerticalSize(45),
    backgroundColor: COLORS.white,
    borderRadius: Metrix.Radius,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
});
