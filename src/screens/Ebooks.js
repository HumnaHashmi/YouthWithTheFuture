import { View, Text, StyleSheet } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../components/ui/Header'
import BookHeader from '../components/ui/BookHeader'
import SearchComp from '../components/ui/SearchComp'
import { FlatList } from 'react-native'
import { useHomeData } from '../hooks/useHomeData'
import FreshReadCard from '../components/ui/FreshReadCard'
import SectionHeader from '../components/ui/SectionHeader'
import BookCard from '../components/ui/BookCard'
import { Metrix } from '../constants'

const Ebooks = () => {
  const { books, freshReads, upcomingEvents, loading } = useHomeData();

  const handleReadNowPress = (item) => {
    console.log('Read now pressed:', item);
  };

  const handleBookPress = (item) => {
    console.log('Book pressed:', item);
  };

  const handleShowMyBooks = (type) => {
    console.log('Show my books:', type);
  };

  const renderFreshReadItem = ({ item }) => (
    <FreshReadCard item={item} onPress={() => handleReadNowPress(item)} />
  );

  const renderBookItem = ({ item }) => (
    <BookCard book={item} onPress={() => handleBookPress(item)} />
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.mainContainer}>
        {/* Fixed Header Section */}
        <View style={styles.headerSection}>
          <Header title="Ebooks" />
          <BookHeader
            title="Books"
            showMyBooks={() => handleShowMyBooks('library')}
            showSeeMore={false}
          />
          <SearchComp />
          
          <SectionHeader
            title="Fresh Read"
            showSeeMore={false}
          />
          
          {/* Fresh Reads - Horizontal Scroll */}
          <FlatList
            data={freshReads}
            renderItem={renderFreshReadItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.freshReadList}
          />
          
          <SectionHeader title="All Books" showSeeMore={false} />
        </View>

        {/* Scrollable Books Section */}
        <View style={styles.booksContainer}>
          <FlatList
            data={books}
            renderItem={renderBookItem}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.booksList}
            showsVerticalScrollIndicator={true}
            scrollEnabled={true}
            removeClippedSubviews={true}
            maxToRenderPerBatch={15}
            updateCellsBatchingPeriod={100}
            windowSize={10}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  mainContainer: {
    flex: 1,
  },
  headerSection: {
    // This section will take only the space it needs
  },
  // freshReadList: {
  //   paddingLeft: Metrix.HorizontalSize(15),
  //   paddingBottom: Metrix.VerticalSize(15),
  // },
  booksContainer: {
    flex: 1, 
  },
  booksList: {
    paddingHorizontal: Metrix.HorizontalSize(23),
    paddingBottom: Metrix.VerticalSize(20),
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: Metrix.VerticalSize(15),
  },
});

export default Ebooks;