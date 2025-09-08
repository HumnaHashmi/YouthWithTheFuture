import { View, Text, StyleSheet,SafeAreaView,ScrollView } from 'react-native'
import {React,useState,useMemo} from 'react'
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

const Ebooks = () => {
  const { books, freshReads, upcomingEvents, loading } = useHomeData();
  const navigation=useNavigation()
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
    <BookCard book={item} onPress={() => handleBookPress(item)} />
  );


   const [activeFilter, setActiveFilter] = useState('All');
  const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
  };
  const filterOptions = [
    { id: 'All', label: 'All' },
    { id: 'Free', label: 'Free' },
    { id: 'Paid', label: 'Paid' },
    { id: 'Devotionals', label: 'Devotionals' },


  ];

  // Filter books based on active filter
  const filteredBooks = useMemo(() => {
    if (activeFilter === 'All') return books;
    
    return books.filter(book => {
      switch (activeFilter) {
        case 'Free':
          return book.price === 0 || book.isFree === true;
        case 'Paid':
          return book.price > 0 || book.isFree === false;
        case 'Devotionals':
          return book.category === 'devotional' || 
                 book.genre === 'devotional' ||
                 book.tags?.includes('devotional');
        default:
          return true;
      }
    });
  }, [books, activeFilter]);

if(loading){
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
    justifyContent: 'space-between',
    marginBottom: Metrix.VerticalSize(15),
    // paddingRight: Metrix.HorizontalSize(23),

  },
});

export default Ebooks;