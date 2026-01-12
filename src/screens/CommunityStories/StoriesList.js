import React from 'react';
import { View } from 'react-native';
import StoryCard from './StoryCard';

const StoriesList = ({ stories, setStories }) => {
  console.log(stories, 'stories in StoriesList');
  return (
    <View>
      {stories.map(story => (
        <StoryCard
          key={story.id}
          story={story}
          stories={stories}
          setStories={setStories}
        />
      ))}
    </View>
  );
};

export default StoriesList;
