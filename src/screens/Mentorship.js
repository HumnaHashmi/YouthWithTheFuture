import { View, Text,StyleSheet,FlatList,SafeAreaView,ScrollView, ActivityIndicator} from 'react-native'
import React from 'react'
import Header from '../components/ui/Header'
import SearchComp from '../components/ui/SearchComp'
import SectionHeader from '../components/ui/SectionHeader'
import CommonHeader from '../components/ui/CommonHeader'
import MentorCard from '../components/ui/MentorCard'
import { useHomeData } from '../hooks/useHomeData'
import { COLORS, Metrix } from '../constants'
import { useNavigation } from '@react-navigation/native'
const Mentorship = () => {
  const { mentor,loading } = useHomeData();
  const navigation=useNavigation()
 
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
    </SafeAreaView>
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