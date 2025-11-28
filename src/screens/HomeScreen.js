// src/screens/HomeScreen.js
import {React,useEffect, useState} from 'react';
import {
  View,
  ScrollView,
  FlatList,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { COLORS, Metrix } from '../constants';
import { useHomeData } from '../hooks/useHomeData';
import Header from '../components/ui/Header';
import SectionHeader from '../components/ui/SectionHeader';
import BookCard from '../components/ui/BookCard';
import FreshReadCard from '../components/ui/FreshReadCard';
import EventCard from '../components/ui/EventCard';
import SearchComp from '../components/ui/SearchComp';
import Greeting from '../components/ui/Greeting';
import { useNavigation } from '@react-navigation/native';
import { useGetBookPageListMutation, useGetFreshReadBookPageListMutation,useGetEventPageListMutation } from '../api/mainApi';
import { useSelector } from 'react-redux';
const HomeScreen = () => {

  const [refreshKey,setRefreshKey]=useState(0)

  const navigation = useNavigation();

const { user, token, userId } = useSelector((state) => state.auth);

console.log("User email:", user?.email);
console.log("user name",user?.fullName)
console.log("User ID:", userId);
console.log("Token:", token);
  // ✅ Hooks from RTK Query
  const [getBooks, { data: bookData, isLoading: loadingBooks, error: bookError }] =
    useGetBookPageListMutation();
 
  const [getFreshReads, { data: freshReadData, isLoading: loadingFreshReads, error: freshReadError }] =
    useGetFreshReadBookPageListMutation();

    const [getEvents, { data: eventData, isLoading: loadingEvents, error: eventError }] =
    useGetEventPageListMutation();
  // 🟡 Fetch books and fresh reads when component mounts
  useEffect(() => {
    console.log('Fetching books');
    const payload = {
      pageNumber: 1,
      pageSize: 10,
      recordCount: 0,
      searchTerm: '',
      bookTypeId: 0,
      eventTypeId: 0,
      userId: 1,
    };

    getBooks(payload);
    getFreshReads(payload);
    getEvents(payload);
  }, []);

   useEffect(() => {
    console.log('User data changed in HomeScreen:', {
      firstName: user?.firstName,
    });
    setRefreshKey(prev => prev + 1);
  }, [user?.firstName]);

  // Extracting data
  const books = bookData?.data?.list || [];
  console.log(books,'books')

  const freshReads = freshReadData?.data?.list || [];
  console.log(freshReads,'freshReads')

  const loading = loadingBooks || loadingFreshReads;

  const upcomingEvents = eventData?.data?.list || [];
  console.log(upcomingEvents,'upcomingEvents>>>>>>>>>>>>>>>>')
  // Handle errors (optional)
  useEffect(() => {
    if (bookError ) {
      console.log('❌ Error fetching data:', bookError);
    }
  }, [bookError]);


  const handleBookPress = (book) => {
    console.log('Book pressed:', book.title);
    // Navigate to book details
  };

  const handleReadNowPress = (book) => {
    console.log('Read now pressed:', book.title);
    // Navigate to book reader
  };

  const handleEventPress = (event) => {
    console.log('Event pressed:', event.title);
    // Navigate to event details
  };


  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  const renderBookItem = ({ item,index }) => (
    <View style={{ width: Metrix.HorizontalSize(120) }}>
      <BookCard book={item} index={index} onPress={() => handleBookPress(item)} />
    </View>
  );

  const renderEventItem = ({ item }) => (
    console.log(item,'event item???????????'),
    <EventCard item={item} onPress={() => handleEventPress(item)} />
  );

  const renderFreshReadItem = ({ item,index }) => (
    <FreshReadCard item={item} index={index} loading={loadingBooks} onPress={() => handleReadNowPress(item)} />
  );

  return (
       <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={false}
         key={refreshKey}
      >
      <Header  />
      <Greeting name={user?.firstName} key={`greeting_${user?.firstName}_${refreshKey}`} /> {/* ✅ Add key to force re-render */}
      <SearchComp />

     
        {/* Book Library Section */}
        <SectionHeader
          title="Book Library"
          onSeeMorePress={() => navigation.navigate('Ebooks')}
        />
        <FlatList
          data={books}
          renderItem={renderBookItem}
          keyExtractor={(item,index) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
              contentContainerStyle={{
                        paddingLeft: Metrix.HorizontalSize(15),
                        paddingBottom: Metrix.VerticalSize(20)
                      }}
        />

        {/* Fresh Read Section */}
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
          contentContainerStyle={styles.freshReadList}
        />

        {/* Upcoming Events Section */}
        <SectionHeader
          title="Upcoming Events"
          onSeeMorePress={() => navigation.navigate('Events')}
        />
        <FlatList
          data={upcomingEvents}
          renderItem={renderEventItem}
          keyExtractor={(item) => item.id.toString()}
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.horizontalList}
          
        />

        <View style={styles.bottomSpacing} />
      </ScrollView>
  );
};

const styles = StyleSheet.create({

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background,
  },
  scrollView: {
    flex: 1,
  },

  horizontalList: {
    paddingHorizontal: Metrix.HorizontalSize(10),
    paddingBottom: Metrix.VerticalSize(10),
  },
  freshReadList: {
    paddingBottom: Metrix.VerticalSize(10),
  },
  bottomSpacing: {
    height: Metrix.VerticalSize(30),
  },
});

export default HomeScreen;