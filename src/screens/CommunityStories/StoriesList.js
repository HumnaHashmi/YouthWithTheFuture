import React from 'react';
import { View,FlatList,Text,StyleSheet } from 'react-native';
import { COLORS,FONTS,Metrix } from '../../constants';
import StoryCard from './StoryCard';

const StoriesList = ({ stories, setStories }) => {
  console.log(stories, 'stories in StoriesList');
  const renderStories=({item})=>{
  return (<StoryCard story={item} stories={stories} setStories={setStories} />)
  }
  return (
    <View>
      <FlatList
        data={stories}
        renderItem={renderStories}
        keyExtractor={item => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={stories.length === 0 && styles.emptyContainer}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No stories found</Text>
        }
      />
    </View>
  );
};
const styles = StyleSheet.create({
  emptyContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Metrix.VerticalSize(50),
  },
  emptyText: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.darkGray,
  },
});


export default StoriesList;
