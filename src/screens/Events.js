import { View, Text,StyleSheet,FlatList,SafeAreaView,ScrollView} from 'react-native'
import {React,useMemo,useState} from 'react'
import Header from '../components/ui/Header'
import SearchComp from '../components/ui/SearchComp'
import SectionHeader from '../components/ui/SectionHeader'
import CommonHeader from '../components/ui/CommonHeader'
import FilterTabs from '../components/ui/FilterTabs'
import { useHomeData } from '../hooks/useHomeData'
import { COLORS,Metrix } from '../constants'
import { useNavigation } from '@react-navigation/native'
import EventCard from '../components/ui/EventCard'

const Events = () => {
const navigation=useNavigation()
  const filterOptions=[
    {id:'All',label:"All"},
    {id:"Events",label:"Events"},
    {id:"Workshops",label:"Workshops"},
    {id:"Conferences",label:"Conferences"}
  ]

const {upcomingEvents}= useHomeData()
   const [activeFilter, setActiveFilter] = useState('All');
 const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
  };
   const filteredEvents = useMemo(() => {
      if (activeFilter === 'All') return upcomingEvents;
      
      return upcomingEvents.filter(event => {
        switch (activeFilter) {
          case 'Events':
            return 
          case 'Workshops':
            return
          case 'Conferences':
            return 
          default:
            return true;
        }
      });
    }, [upcomingEvents, activeFilter]);

    const renderEventItem = ({ item }) => (
    <EventCard event={item} />
  );

    const handleShowEvents = (type) => {
      console.log("Type:", type);
      navigation.navigate("mySpot", { type });
    };
  return (
     <SafeAreaView style={styles.container}>
      <ScrollView
                    style={styles.scrollView}
                    showsVerticalScrollIndicator={false}
                    bounces={false}
                  >
        {/* Fixed Header Section */}
        <View>
          <Header title="Ebooks" />
         <CommonHeader
            sectionTitle="Events"
            buttonType="events"
            showButton={true}
            onButtonPress={() => handleShowEvents('events')}
          />
          <SearchComp />
          
           <View style={{flexDirection:'row' }}>
           <SectionHeader title="Upcoming" showSeeMore={false} />
          {/* Filter Tabs */}
          <FilterTabs
            options={filterOptions}
            activeFilter={activeFilter}
            onFilterChange={handleFilterChange}
          />
         </View>
             <FlatList
                      data={filteredEvents}
                      renderItem={renderEventItem}
                      keyExtractor={(item) => item.id.toString()}
                      numColumns={2}
                      columnWrapperStyle={styles.row}
                    contentContainerStyle={{
                        paddingHorizontal: Metrix.HorizontalSize(9),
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
          
  )
}

const styles=StyleSheet.create({
   container: {
    flex: 1,
  },

})

export default Events