import { View, Text,StyleSheet,FlatList} from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import Header from '../components/ui/Header'
import SearchComp from '../components/ui/SearchComp'
import SectionHeader from '../components/ui/SectionHeader'
import CommonHeader from '../components/ui/CommonHeader'
import MentorCard from '../components/ui/MentorCard'
import { useHomeData } from '../hooks/useHomeData'
import { Metrix } from '../constants'
const Mentorship = () => {
  const { mentor } = useHomeData();

  const renderMentorItem = ({ item }) => {
    return <MentorCard mentor={item} />;
  };

  return (
    <SafeAreaView style={styles.container}>
      <View>
        <Header title="Mentors" />
        <CommonHeader
          sectionTitle="Mentors"
          buttonType="mentors"
          showButton={true}
          onButtonPress={() => handleShowMentors('mentors')}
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
    </SafeAreaView>
  );
};


const styles=StyleSheet.create({
   container: {
    flex: 1,
  },

})

export default Mentorship;