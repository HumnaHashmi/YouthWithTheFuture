import { View, Text,StyleSheet,FlatList,SafeAreaView,ScrollView} from 'react-native'
import {React,useEffect,useMemo,useState} from 'react'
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
import { useGetEventPageListMutation } from '../api/mainApi';
const Events = () => {
const navigation=useNavigation()
const [searchTerm,setSearchTerm]=useState('');
  const [getEvents, { data: eventData,  error: eventError }] =useGetEventPageListMutation();
  const [loadingEvents,setLoadingEvent]=useState(false)

useEffect(() => {
  const fetchEvents = async () => {
    try {
      setLoadingEvent(true);
      const payload = {
        pageNumber: 1,
        pageSize: 10,
        recordCount: 0,
        searchTerm: '' ,
        bookTypeId: 0,
        eventTypeId: 0,
        filterTypeId: 0,
        storyTypeId: 0,
        userId: 0
      };

      await getEvents(payload).unwrap(); 
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoadingEvent(false);
    }
  };

  fetchEvents();
}, []);

  const upcomingEvents = eventData?.data?.list || [];
  console.log(upcomingEvents,'events>>>>>>>>>>>>.');

    const filterOptions=[
    {id:0,label:"All"},
    {id:2,label:"Events"},
    {id:3,label:"Workshops"},
    {id:1,label:"Conferences"}]

   const [activeFilter, setActiveFilter] = useState('All');
 const handleFilterChange = (filterId) => {
    setActiveFilter(filterId);
  };
   const filteredEvents = useMemo(() => {

    if(searchTerm.trim()){
      const term = searchTerm.toLowerCase();
      return upcomingEvents.filter(event => 
        event?.title?.includes(term) 
      );
    }

      if (activeFilter === 0) return upcomingEvents;
      
      return upcomingEvents.filter(event => {
        switch (activeFilter) {
          case 2:
            return event.eventTypeId===2;
          case 3:
            return  event.eventTypeId===3;
          case 1:
            return event.eventTypeId === 1;
          default:
            return true;
        }
      });
    }, [upcomingEvents, activeFilter, searchTerm]);

const renderEventItem = ({ item }) => {
  let statusText;

  // Handle 0 or undefined eventTypeId
  if (item.eventTypeId === 0 || item.eventTypeId === undefined) {
    statusText = 'All';
  } else {
    statusText = filterOptions.find(f => f.id === item.eventTypeId)?.label || 'All';
  }

  return (
    <View style={{ position: 'relative' }}>
      <EventCard item={item} />

      <View style={styles.statusBadge}>
        <Text style={styles.statusText}>{statusText}</Text>
      </View>
    </View>
  );
};



    const handleShowEvents = (type) => {
      console.log("Type:", type);
      navigation.navigate("mySpot", { type });
    };

    if(loadingEvents){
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
        {/* Fixed Header Section */}
        <View>
          <Header title="Ebooks" />
         <CommonHeader
            sectionTitle="Events"
            buttonType="events"
            showButton={true}
            onButtonPress={() => handleShowEvents('events')}
          />
          <SearchComp  onSearch={setSearchTerm} />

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