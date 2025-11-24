import { View, Text, StyleSheet,SafeAreaView,ScrollView } from 'react-native'
import {React,useState,useMemo,useEffect} from 'react'
import Header from '../components/ui/Header'
import CommonHeader from '../components/ui/CommonHeader'
import SearchComp from '../components/ui/SearchComp'
import { FlatList } from 'react-native'
import { useHomeData } from '../hooks/useHomeData'
import FreshReadCard from '../components/ui/FreshReadCard'
import SectionHeader from '../components/ui/SectionHeader'
import BookCard from '../components/ui/BookCard'
import { Metrix } from '../constants'
import FilterTabs from '../components/ui/FilterTabs'
import { useNavigation } from '@react-navigation/native'
import { ActivityIndicator } from 'react-native'
import { COLORS } from '../constants'
import { useGetBookPageListMutation, useGetFreshReadBookPageListMutation } from '../api/mainApi';

const Ebooks = () => {

  const navigation = useNavigation();

  // API hooks
  const [getBooks, { data: bookData, isLoading: loadingBooks, error: bookError }] =
    useGetBookPageListMutation();

  const [getFreshReads, { data: freshReadData, isLoading: loadingFreshReads, error: freshReadError }] =
    useGetFreshReadBookPageListMutation();

  // Load Books + Fresh Reads when screen mounts
  useEffect(() => {
    const payload = {
      pageNumber: 1,
      pageSize: 10,
      recordCount: 0,
      searchTerm: '',
      bookTypeId: 0,
      eventTypeId: 0,
      filterTypeId: 0,
      storyTypeId: 0,
      userId: 1,
    };
    getBooks(payload);
    getFreshReads(payload);
  }, []);

  const books = bookData?.data?.list || [];
  const freshReads = freshReadData?.data?.list || [];

  console.log('Books:', books);
  console.log('Fresh Reads:', freshReads);

  const handleReadNowPress = (item) => {
    console.log('Read now pressed:', item);
  };

  const handleBookPress = (item) => {
    console.log('Book pressed:', item);
  };

    const handleShowMyBooks = (type) => {
      console.log("Type:", type);
      navigation.navigate("MyBooks", { type });
    };

  const renderFreshReadItem = ({ item,index }) => (
    <FreshReadCard item={item} index={index} onPress={() => handleReadNowPress(item)} />
  );
 
  const renderBookItem = ({ item }) => (
    console.log(item,'e book item'),
    <BookCard book={item} onPress={() => handleBookPress(item)} />
  );


  // Filters
  const [activeFilter, setActiveFilter] = useState('All');
  const handleFilterChange = (filterId) => setActiveFilter(filterId);

  const filterOptions = [
    
    { id: 0, label: 'All' },
    { id: 1, label: 'Free' },
    { id: 2, label: 'Paid' },
    { id: 3, label: 'Devotionals' },

  ];

// Filter books based on active filter
const filteredBooks = useMemo(() => {
  console.log(activeFilter,'active filter');
  if (activeFilter === 0) return books;

  return books.filter(book => {
    console.log(book,'book for filtering');
    switch (activeFilter) {
      case 1:
        console.log('Filtering Free books');
        return book.bookingTypeId === 1;
      case 2:
        console.log('Filtering Paid books');
        return book.bookingTypeId === 2;
      case 3:
        console.log('Filtering Devotional books');
        return book.bookingTypeId === 3;
      default:
        return true;
    }
  });
}, [books, activeFilter]);

if(loadingBooks || loadingFreshReads){
  return(
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <ActivityIndicator  size="large"  color={COLORS.primary}/>
    </View>
  

  )
} 

  return (
    <SafeAreaView style={styles.container}>
         <ScrollView
              style={styles.scrollView}
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
        {/* Fixed Header Section */}
        <View style={styles.headerSection}>
          <Header title="Ebooks" />
        <CommonHeader
        sectionTitle="Books"
        buttonType="books"
        showButton={true}
        onButtonPress={() => handleShowMyBooks('library')}
      />
          <SearchComp />
          
          <SectionHeader
            title="Fresh Read"
            showSeeMore={false}
          />
          
          <FlatList
            data={freshReads}
            renderItem={renderFreshReadItem}
            keyExtractor={(item,index) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
          />
          
   <View style={styles.filterSection}>
          <View style={styles.sectionHeaderContainer}>
            <SectionHeader title="Book Library" showSeeMore={false} />
          </View>
          <View style={styles.filterTabsContainer}>
            <FilterTabs
              options={filterOptions}
              activeFilter={activeFilter}
              onFilterChange={handleFilterChange}
            />
          </View>
        </View>

        
        </View>

        {/* Scrollable Books Section */}
        <View style={styles.booksContainer}>
          <FlatList
            data={filteredBooks}
            renderItem={renderBookItem}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={styles.row}
          contentContainerStyle={{
              paddingHorizontal: Metrix.HorizontalSize(20),
              paddingBottom: Metrix.VerticalSize(20)
            }}
            showsVerticalScrollIndicator={true}
            scrollEnabled={true}
            removeClippedSubviews={true}
            maxToRenderPerBatch={15}
            updateCellsBatchingPeriod={100}
            windowSize={10}
          />
        </View>
        </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
 sectionHeaderContainer: {
    flex: 0,
    minWidth: Metrix.HorizontalSize(100), // Give enough space for the header
  },
   filterSection: {
    flexDirection: 'row',
    alignItems: 'center',
    // paddingHorizontal: Metrix.HorizontalSize(20),
    marginBottom: Metrix.VerticalSize(10),
    justifyContent: 'space-between',
  },
  filterTabsContainer: {
    flex: 1,
    marginLeft: Metrix.HorizontalSize(13), // Space between header and tabs
        marginRight: Metrix.HorizontalSize(13), // Space between header and tabs

  },
  booksContainer: {
    flex: 1,    
  },
  booksList: {
    paddingBottom: Metrix.VerticalSize(20),
  },
  row: {
    // justifyContent: 'space-between',
    marginBottom: Metrix.VerticalSize(15),
    // paddingRight: Metrix.HorizontalSize(23),

  },
});

export default Ebooks;