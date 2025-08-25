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

  const renderFreshReadItem = ({ item }) => (
    <FreshReadCard item={item} onPress={() => handleReadNowPress(item)} />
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
    { id: 'Devotionals', label: 'Devotionals' }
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
          
          {/* Fresh Reads - Horizontal Scroll */}
          <FlatList
            data={freshReads}
            renderItem={renderFreshReadItem}
            keyExtractor={(item) => item.id.toString()}
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.freshReadList}
          />
          
       <View style={styles.filterSection}>
          <SectionHeader title="Book Library" showSeeMore={false} />
          <FilterTabs
            options={filterOptions}
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
           tabSpacing={Metrix.HorizontalSize(15)} // this will create horizontal space between tabs

          />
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
filterSection: {
  paddingLeft:0,
  flexDirection:'row',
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
    paddingBottom: Metrix.VerticalSize(20),
  },
  row: {
    justifyContent: 'space-between',
    marginBottom: Metrix.VerticalSize(15),
    // paddingRight: Metrix.HorizontalSize(23),

  },
});

export default Ebooks;