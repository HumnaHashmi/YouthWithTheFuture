import { View, Text,StyleSheet,FlatList,SafeAreaView,ScrollView, ActivityIndicator} from 'react-native'
import React, { useEffect } from 'react'
import Header from '../components/ui/Header'
import SearchComp from '../components/ui/SearchComp'
import SectionHeader from '../components/ui/SectionHeader'
import CommonHeader from '../components/ui/CommonHeader'
import MentorCard from '../components/ui/MentorCard'
import { useHomeData } from '../hooks/useHomeData'
import { COLORS, Metrix } from '../constants'
import { useNavigation } from '@react-navigation/native'
import { useGetMentorPageListMutation } from '../api/mainApi';

const Mentorship = () => {
  const navigation=useNavigation()
  const [getMentors, { data: mentorData, isLoading: loadingMentors, error: mentorError }] =useGetMentorPageListMutation();


  useEffect(() => {
    const payload = {
        pageNumber: 1,
        pageSize: 10,
        recordCount: 0,
        searchTerm:"",
        bookTypeId: 0,
        eventTypeId: 0,
        filterTypeId: 0,
        storyTypeId: 0,
        userId: 0
    };

    getMentors(payload);
  }, []);

  const mentor = mentorData?.data?.list || [];
  console.log(mentor,'mentors page list >>>>>>>>>>>>.');

  const renderMentorItem = ({ item }) => {
  return (
    <MentorCard 
      mentor={item} 
      onPress={() => handleShowMentorsaCard(item)} 
    />
  );
};

const handleShowMentorsaCard = (mentor) => {
  navigation.navigate("Mentors", { mentor })
}

const handleShowMentors = (item) => {
  navigation.navigate("MyMentor", { mentors: item })
}
if(loadingMentors){
  return(
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <ActivityIndicator  size="large"  color={COLORS.primary}/>
    </View>
  )
} 
  return (
        <ScrollView
              style={styles.scrollView}
              showsVerticalScrollIndicator={false}
              bounces={false}
            >
      <View>
        <Header title="Mentors" />
        <CommonHeader
          sectionTitle="Mentors"
          buttonType="mentors"
          showButton={true}
          onButtonPress={() => handleShowMentors('item')}
        />
        <SearchComp />
        <View style={styles.booksContainer}>
          <FlatList
            data={mentor}
            renderItem={renderMentorItem}
            keyExtractor={(item) => item.id.toString()}
            numColumns={3}
            columnWrapperStyle={styles.row}
            contentContainerStyle={{
              paddingHorizontal: Metrix.HorizontalSize(20),
              paddingBottom: Metrix.VerticalSize(20),
              marginVertical:Metrix.VerticalSize(10)
              
            }}
            showsVerticalScrollIndicator={true}
            scrollEnabled={true}
            removeClippedSubviews={true}
            maxToRenderPerBatch={15}
            updateCellsBatchingPeriod={100}
            windowSize={10}
          />
        </View>
      </View>
      </ScrollView>
  );
};


const styles=StyleSheet.create({
   container: {
    flex: 1,

  },
booksContainer:{
}
})

export default Mentorship;