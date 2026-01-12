// src/components/ui/SearchComp.js
import React, { useState } from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Text,
} from 'react-native';
import Search from 'react-native-vector-icons/Ionicons';
import { COLORS, FONTS, Metrix } from '../../constants';
import AntDesign from 'react-native-vector-icons/AntDesign';
const SearchComp = ({ placeholder = 'Search', onSearch }) => {
  const [searchText, setSearchText] = useState('');

  const handleSearch = () => {
    if (onSearch) {
      onSearch(searchText);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.searchContainer}>
        <TouchableOpacity onPress={handleSearch}>
          <Search
            name="search"
            size={25}
            color={COLORS.primary}
            style={styles.searchIcon}
          />
        </TouchableOpacity>
        <TextInput
          style={styles.searchInput}
          placeholder={placeholder}
          placeholderTextColor={COLORS.subText}
          value={searchText}
          onChangeText={setSearchText}
          onSubmitEditing={handleSearch}
          returnKeyType="search"
        />

        {searchText.length > 0 && (
          <TouchableOpacity
            onPress={() => {
              setSearchText('');
              if (onSearch) {
                onSearch('');
              }
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={styles.clear}>Clear</Text>
              <AntDesign
                name="close"
                size={18}
                color={COLORS.closeIcon}
                style={{ marginLeft: Metrix.HorizontalSize(4) }}
              />
            </View>
          </TouchableOpacity>
        )}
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
    paddingHorizontal: Metrix.HorizontalSize(18),
    paddingVertical: Metrix.HorizontalSize(3),
    marginRight: Metrix.HorizontalSize(2),
    shadowColor: '#673DE614',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 5,

    // Android shadow
    elevation: 6,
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
  clear: {
    textDecorationLine: 'underline',
    fontSize: Metrix.FontRegular,
    marginHorizontal: Metrix.HorizontalSize(6),
    color: COLORS.closeIcon,
  },
});
