// src/screens/HomeScreen.js
import React from 'react';
import {
  View,
  ScrollView,
  FlatList,
  ActivityIndicator,
  StyleSheet,
  SafeAreaView,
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

const HomeScreen = () => {
  const { books, freshReads, upcomingEvents, loading } = useHomeData();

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

  const handleSeeMorePress = (section) => {
    console.log('See more pressed:', section);
    // Navigate to respective section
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
    <EventCard event={item} onPress={() => handleEventPress(item)} />
  );

  const renderFreshReadItem = ({ item,index }) => (
    <FreshReadCard item={item} index={index} onPress={() => handleReadNowPress(item)} />
  );

  return (
    <SafeAreaView style={styles.container}>
       <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
      <Header  />
      <Greeting name="Adrian" />
      <SearchComp />

     
        {/* Book Library Section */}
        <SectionHeader
          title="Book Library"
          onSeeMorePress={() => handleSeeMorePress('library')}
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
          onSeeMorePress={() => handleSeeMorePress('events')}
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,

  },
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