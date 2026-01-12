// src/screens/CommunityStories.js
import React, { useState, useEffect, use } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import GoBack from '../../components/ui/GoBack';
import { ActivityIndicator } from 'react-native';
import { useGetUserFeedStoriesPageListMutation } from '../../api/mainApi';
import { useSelector } from 'react-redux';

import AddPostSection from './AddPostSection';
import StoriesList from './StoriesList';

const CommunityStories = () => {
  const { user } = useSelector(state => state.auth);
  console.log(user, 'user????????/');
  const [postText, setPostText] = useState('');
  const [storiesList, setStoriesList] = useState([]);
  const [loading, setLoading] = useState(false);

  const [getStories, { data: storiesData, isLoading, error }] =
    useGetUserFeedStoriesPageListMutation();

  const [likedStories, setLikedStories] = useState({});
  const [selectedImage, setSelectedImage] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    console.log('User data changed in CommunityStories:', {
      profilePicture: user?.profilePicture,
      fullName: user?.fullName,
    });
    setRefreshKey(prev => prev + 1);
  }, [user?.profilePicture, user?.fullName]);

  const fetchStories = async () => {
    setLoading(true);
    try {
      const payload = {
        pageNumber: 1,
        pageSize: 10,
        recordCount: 0,
        searchTerm: '',
        bookTypeId: 0,
        eventTypeId: 0,
        filterTypeId: 0,
        storyTypeId: 0,
        userId: 0,
      };
      const result = await getStories(payload).unwrap();
      console.log('GET STORIES API Response:', result);
      const stories = result?.list || [];

      setStoriesList(stories);

      const initialLikedStories = {};
      stories.forEach(story => {
        // If story belongs to current user, mark as liked
        if (story.user.id === user.id) {
          console.log(user.id, story.user.id, 'user id');

          initialLikedStories[story.id] = true;
        } else {
          initialLikedStories[story.id] = false;
        }
      });
      setLikedStories(initialLikedStories);

      console.log(stories, 'mapped stories>>>>>>>>>>.');
    } catch (error) {
      console.error('❌ Error fetching stories:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStories();
  }, []);

  const stories = storiesData?.list || [];
  console.log(stories, 'stories data>>>>>>>>>>>>>.');

  if (loading) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: COLORS.white,
        }}
      >
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.scrollContainer}
      contentContainerStyle={{ paddingBottom: Metrix.VerticalSize(20) }}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <GoBack />
        {/* <View st yle={styles.headerRight} /> */}
      </View>
      <Text style={styles.headerTitle}>Community Stories</Text>

      <AddPostSection
        postText={postText}
        setPostText={setPostText}
        selectedImage={selectedImage}
        setSelectedImage={setSelectedImage}
        fetchStories={fetchStories}
        refreshKey={refreshKey}
      />

      {/* Posts Feed */}
      <View style={styles.feedContainer}>
        <StoriesList stories={storiesList} setStories={setStoriesList} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingTop: Metrix.VerticalSize(5),
  },

  headerTitle: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    fontWeight: '700',
    marginLeft: Metrix.HorizontalSize(30),
    marginBottom: Metrix.VerticalSize(30),
  },
  headerRight: {
    width: Metrix.HorizontalSize(40),
  },

  feedContainer: {
    paddingHorizontal: Metrix.HorizontalSize(15),
  },
});

export default CommunityStories;
