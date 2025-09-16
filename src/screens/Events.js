import { View, Text,StyleSheet,FlatList,SafeAreaView,ScrollView} from 'react-native'
import {React,useMemo,useState} from 'react'
import Header from '../components/ui/Header'
import SearchComp from '../components/ui/SearchComp'
import SectionHeader from '../components/ui/SectionHeader'
import CommonHeader from '../components/ui/CommonHeader'
import FilterTabs from '../components/ui/FilterTabs'
import { useHomeData } from '../hooks/useHomeData'
import { COLORS,Metrix,FONTS} from '../constants'
import { useNavigation } from '@react-navigation/native'
import EventCard from '../components/ui/EventCard'
import { ActivityIndicator } from 'react-native'
const Events = () => {
const navigation=useNavigation()
  const filterOptions=[
    {id:'All',label:"All"},
    {id:"Events",label:"Events"},
    {id:"Workshops",label:"Workshops"},
    {id:"Conferences",label:"Conferences"}]

const {upcomingEvents,loading}= useHomeData()
   const [activeFilter, setActiveFilter] = useState('All');
 const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
  };
   const filteredEvents = useMemo(() => {
      if (activeFilter === 'All') return upcomingEvents;
      
      return upcomingEvents.filter(event => {
        switch (activeFilter) {
          case 'Events':
            return event.category==='event';
          case 'Workshops':
            return  event.category==='workshop';
          case 'Conferences':
            return event.category === 'conference';
          default:
            return true;
        }
      });
    }, [upcomingEvents, activeFilter]);

  const renderEventItem = ({ item }) => (
  <View style={{ position: 'relative' }}>
    <EventCard event={item} />


          <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              Workshop
            </Text>
          </View>
  </View>
);


    const handleShowEvents = (type) => {
      console.log("Type:", type);
      navigation.navigate("mySpot", { type });
    };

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
          
            <View style={styles.filterSection}>
          <View style={styles.sectionHeaderContainer}>
            <SectionHeader title="Upcoming" showSeeMore={false} />
          </View>
          <View style={styles.filterTabsContainer}>
            <FilterTabs
              options={filterOptions}
              activeFilter={activeFilter}
              onFilterChange={handleFilterChange}
            />
          </View>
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
                      ListEmptyComponent={() => (
                        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', marginTop: 30 }}>
                          <Text style={{  fontSize: Metrix.FontMedium, fontFamily: FONTS.GilroyBold, color: COLORS.darkGray }}>
                            No Data found
                          </Text>
                        </View>
                      )}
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
 statusBadge: {
    position: 'absolute',
    top: Metrix.VerticalSize(15),
    right: Metrix.HorizontalSize(15),
    backgroundColor:'#03030380',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    backdropFilter: 'blur(10px)',
  },
  statusText: {
    fontSize: Metrix.FontExtraTiny,
    color: COLORS.white,
    fontWeight: '600',
  },
 sectionHeaderContainer: {
    flex: 0,
    minWidth: Metrix.HorizontalSize(100), // Give enough space for the header
  },
   filterSection: {
    flexDirection: 'row',
    alignItems: 'center',
    // paddingHorizontal: Metrix.HorizontalSize(20),
    marginBottom: Metrix.VerticalSize(10),
    justifyContent: 'space-between',
  },
  filterTabsContainer: {
    flex: 1,
    marginLeft: Metrix.HorizontalSize(13), // Space between header and tabs
            marginRight: Metrix.HorizontalSize(13), // Space between header and tabs

  },


})

export default Events