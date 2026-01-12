// src/screens/HomeScreen.js
import { React, useEffect, useMemo, useState } from 'react';
import {
  View,
  ScrollView,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  Text
} from 'react-native';
import { COLORS, Metrix,FONTS } from '../constants';
import { useHomeData } from '../hooks/useHomeData';
import Header from '../components/ui/Header';
import SectionHeader from '../components/ui/SectionHeader';
import BookCard from '../components/ui/BookCard';
import FreshReadCard from '../components/ui/FreshReadCard';
import EventCard from '../components/ui/EventCard';
import SearchComp from '../components/ui/SearchComp';
import Greeting from '../components/ui/Greeting';
import { useNavigation } from '@react-navigation/native';
import {
  useGetBookPageListMutation,
  useGetFreshReadBookPageListMutation,
  useGetEventPageListMutation,
} from '../api/mainApi';
import { useSelector } from 'react-redux';
const HomeScreen = () => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [searchTerm,setSearchTerm]=useState('')
  const navigation = useNavigation();

  const { user, token, userId } = useSelector(state => state.auth);

  console.log('User email:', user?.email);
  console.log('user name', user?.fullName);
  console.log('User ID:', userId);
  console.log('Token:', token);
  // ✅ Hooks from RTK Query
  const [
    getBooks,
    { data: bookData, isLoading: loadingBooks, error: bookError },
  ] = useGetBookPageListMutation();

  const [
    getFreshReads,
    {
      data: freshReadData,
      isLoading: loadingFreshReads,
      error: freshReadError,
    },
  ] = useGetFreshReadBookPageListMutation();

  const [
    getEvents,
    { data: eventData, isLoading: loadingEvents, error: eventError },
  ] = useGetEventPageListMutation();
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


  const filterBySearch = (items, fields) => {
    if (!searchTerm.trim()) return items;

    const term = searchTerm.toLowerCase();
    return items.filter(item =>
      fields.some(field => item?.[field]?.toLowerCase().includes(term)),
    );
  };
  // Extracting data
  const allBooks = bookData?.data?.list || [];

  const books = useMemo(()=>{
   return filterBySearch(allBooks,['title','auther'])
  } ,[searchTerm,allBooks])

  const allFreshReads = freshReadData?.data?.list || [];
  const freshReads=useMemo(()=>{
   return  filterBySearch(allFreshReads, ['freshReadContent']);
  },[allFreshReads,searchTerm])


  const allUpcomingEvents = eventData?.data?.list || [];

  const upcomingEvents=useMemo(()=>{
    return filterBySearch(allUpcomingEvents,['title'])
  },[searchTerm,allUpcomingEvents])

  const loading = loadingBooks || loadingFreshReads;

  useEffect(() => {
    if (bookError) {
      console.log('❌ Error fetching data:', bookError);
    }
  }, [bookError]);

  const handleBookPress = book => {
    console.log('Book pressed:', book.title);
    // Navigate to book details
  };

  const handleReadNowPress = book => {
    console.log('Read now pressed:', book.title);
    // Navigate to book reader
  };

  const handleEventPress = event => {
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

  const renderBookItem = ({ item, index }) => (
    <View style={{ width: Metrix.HorizontalSize(120) }}>
      <BookCard
        book={item}
        index={index}
        loading={loadingBooks}
        onPress={() => handleBookPress(item)}
      />
    </View>
  );

  const renderEventItem = ({ item }) => (
    (<EventCard item={item} loading={loadingEvents} onPress={() => handleEventPress(item)} />)
  );

  const renderFreshReadItem = ({ item, index }) => (
    <FreshReadCard
      item={item}
      index={index}
      loading={loadingFreshReads}
      onPress={() => handleReadNowPress(item)}
    />
  );

  return (
    <ScrollView
      style={styles.scrollView}
      showsVerticalScrollIndicator={false}
      bounces={false}
      key={refreshKey}
    >
      <Header />
      <Greeting
        name={user?.firstName}
        key={`greeting_${user?.firstName}_${refreshKey}`}
      />{' '}
      {/* ✅ Add key to force re-render */}
      <SearchComp
        onSearch={text => {
          setSearchTerm(text);
        }}
      />
      {/* Book Library Section */}
      <SectionHeader
        title="Book Library"
        onSeeMorePress={() => navigation.navigate('Ebooks')}
      />
      <FlatList
        data={books}
        renderItem={renderBookItem}
        keyExtractor={(item, index) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{
          paddingLeft: Metrix.HorizontalSize(15),
          paddingBottom: Metrix.VerticalSize(20),
        }}
        ListEmptyComponent={
          searchTerm.trim() ? (
            <View
              style={[
                styles.noDataContainer,
                { marginLeft: Metrix.HorizontalSize(5) },
              ]}
            >
              <Text style={styles.noDataText}>No Data found</Text>
            </View>
          ) : null
        }
      />
      {/* Fresh Read Section */}
      <SectionHeader title="Fresh Read" showSeeMore={false} />
      <FlatList
        data={freshReads}
        renderItem={renderFreshReadItem}
        keyExtractor={(item, index) => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.freshReadList}
        ListEmptyComponent={
          searchTerm.trim() ? (
            <View
              style={[
                styles.noDataContainer,
                { marginLeft: Metrix.HorizontalSize(17) },
              ]}
            >
              <Text style={styles.noDataText}>No Data found</Text>
            </View>
          ) : null
        }
      />
      {/* Upcoming Events Section */}
      <SectionHeader
        title="Upcoming Events"
        onSeeMorePress={() => navigation.navigate('Events')}
      />
      <FlatList
        data={upcomingEvents}
        renderItem={renderEventItem}
        keyExtractor={item => item.id.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.horizontalList}
        ListEmptyComponent={
          searchTerm.trim() ? (
            <View
              style={[
                styles.noDataContainer,
                { marginLeft: Metrix.HorizontalSize(11) },
              ]}
            >
              <Text style={styles.noDataText}>No Data found</Text>
            </View>
          ) : null
        }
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
  noDataContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 25,
    width: Metrix.HorizontalSize(340),
    },
  noDataText: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.darkGray,
  },
});

export default HomeScreen;
