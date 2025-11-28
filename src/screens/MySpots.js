import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  Image, 
  StyleSheet, 
  TouchableOpacity, 
  SafeAreaView,
  ScrollView,
  ImageBackground 
} from 'react-native';
import GoBack from '../components/ui/GoBack';
import Button from '../components/ui/Button';
import { COLORS, FONTS, Metrix } from '../constants';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useHomeData } from '../hooks/useHomeData';
import { ActivityIndicator } from 'react-native';
import { useGetUserEventReservationMutation } from '../api/mainApi';
import moment from 'moment';
const MySpots = () => {

  const [getEvents, { data: eventData, isLoading: loadingEvents, error: eventError }] = useGetUserEventReservationMutation();
const [isReady, setIsReady] = useState(false);
const [imagesLoaded, setImagesLoaded] = useState(false);

  const fetchEvents = () => {
    const payload = {
        pageNumber: 1,
        pageSize: 10,
        recordCount: 0,
        searchTerm: "",
        bookTypeId: 0,
        eventTypeId: 0,
        filterTypeId: 0,
        storyTypeId: 0,
        userId: 0
    };

    getEvents(payload);
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const upcomingEvents = eventData?.data?.list || [];
  console.log(upcomingEvents,'my spots events>>>>>>>>>>>>.');

  useEffect(() => {
  if (eventData?.data?.list) {
    setIsReady(true);
  }
}, [eventData]);

  const navigation = useNavigation();
if (loadingEvents || !isReady) {
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  );
}
 
const calculateTimeLeft = (date, time) => {
    if (!date) return { days: 0, hours: 0, minutes: 0 };
    const dateTimeString = time ? `${date} ${time}` : `${date} 09:00`;
    const eventDateTime = moment(dateTimeString, ['YYYY-MM-DD HH:mm', 'MMMM D, YYYY hh:mm A']);
    const now = moment();
    const diff = moment.duration(eventDateTime.diff(now));

    if (diff.asMilliseconds() <= 0) return { days: 0, hours: 0, minutes: 0 };

    return {
      days: Math.floor(diff.asDays()),
      hours: diff.hours(),
      minutes: diff.minutes(),
    };
};



   const TimeBox = ({ value, label }) => (
    <View style={styles.timeBox}>
      <Text style={styles.timeValue}>{value.toString().padStart(2, '0')}</Text>
      <Text style={styles.timeLabel}>{label}</Text>
    </View>
  );

  const EventCard = ({ event, index }) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(event.date, event.time));

useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft(calculateTimeLeft(event.date, event.time));
  }, 1000);

  return () => clearInterval(timer);
}, [event.date, event.time]);


// Format date safely
 const formatEventDate = (dateValue) => {
      if (!dateValue) return 'Date: TBD';
      const date = moment(dateValue);
      return date.isValid() ? `Date: ${date.format('MMMM DD, YYYY')}` : 'Date: TBD';
    };


const getEventTypeLabel = (typeId) => {
    switch(typeId) {
      case 1: return 'Conference';
      case 2: return 'Event';
      case 3: return 'Workshop';
      default: return '';
    }
  };


useEffect(() => {
  const timer = setInterval(() => {
    setTimeLeft(calculateTimeLeft(event.date, event.time));
  }, 1000);

  return () => clearInterval(timer);
}, [event.date, event.time]);

return (
      <TouchableOpacity style={styles.eventCard} onPress={() => navigation.navigate('EventDetails', { item: {...event, alreadyReserved: true} })}>
   <ImageBackground
  source={{ uri: event.eventPicture || 'https://via.placeholder.com/400x200.png?text=No+Image' }}
  style={styles.eventImage}
  imageStyle={styles.eventImageStyle}
  onLoad={() => setImagesLoaded(true)}
>

          {/* Overlay gradient effect */}
          <View style={styles.overlay} />
          
          {/* Timer */}
          <View style={styles.timerContainer}>
  <TimeBox value={timeLeft.days} label="Days" />
  <TimeBox value={timeLeft.hours} label="Hours" />
  <TimeBox value={timeLeft.minutes} label="Mins" />
</View>


          {/* Event Info */}
           <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>{event.title || 'Event Title'}</Text>
            <Text style={styles.eventDate}>{formatEventDate(event.date)}</Text>
          </View>


          {/* Status Badge */}
          <View style={styles.statusBadge}>
          <Text style={styles.statusText}>{getEventTypeLabel(event.eventTypeId)}</Text>
        </View>
        </ImageBackground>
      </TouchableOpacity>
    );
  };

if (!upcomingEvents || upcomingEvents.length === 0) {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <GoBack />
      </View>
      <Text style={[styles.title, {marginLeft:Metrix.HorizontalSize(25)}]}>My Spots</Text>
      <Image
        source={require('../Assets/images/empty.png')} 
        style={styles.emptyImage}
      />
      <View style={styles.assigned}>
        <Text style={styles.subtitle}>No Spot Reserved</Text>
        <Text style={styles.emptyDescription}>
         Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. 
        </Text>
      </View>
      <Button
        text="Explore Events"
        onPress={() => navigation.navigate('Tabs', { screen: 'Events' })}
        style={styles.emptyButton}
      />
    </SafeAreaView>
  );
}


  return (
    <SafeAreaView style={styles.container}>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <GoBack />
        <View style={styles.titleContainer}>
          <Text style={styles.title}>My Spots</Text>
         
        </View>
      </View>

        {upcomingEvents.map((event, index) => (
          <EventCard key={index} event={event} index={index} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingTop: Metrix.VerticalSize(10),
  },
  titleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(10),
  },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontWeight: '700',
    color: COLORS.black || '#000000',
  },
  
  scrollView: {
    flex: 1,
  },
  eventCard: {
    marginVertical: Metrix.VerticalSize(10),
        marginHorizontal: Metrix.HorizontalSize(20),

    borderRadius: Metrix.LightRadius,
    overflow: 'hidden',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  eventImage: {
    width: '100%',
    height: Metrix.VerticalSize(200),
    justifyContent: 'space-between',
  },
  eventImageStyle: {
    borderRadius: Metrix.LightRadius || 15,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: Metrix.LightRadius || 15,
  },
  timerContainer: {
    flexDirection: 'row',
    alignSelf: 'flex-start',
    marginTop: Metrix.VerticalSize(15),
    marginLeft: Metrix.HorizontalSize(15),
  },
  timeBox: {
    backgroundColor: '#03030380',
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 8,
    marginRight: 8,
    alignItems: 'center',
    // backdropFilter: 'blur(10px)',
  },
  timeValue: {
    fontSize: Metrix.FontExtraTiny,
    fontWeight: 'bold',
    color: COLORS.white || '#FFFFFF',
  },
  timeLabel: {
    fontSize: Metrix.FontExtraTiny,
    color: COLORS.white || '#FFFFFF',
    textTransform: 'capitalize',
  },
  eventInfo: {
    padding: Metrix.HorizontalSize(15),
    alignSelf: 'flex-start',
  },
  eventTitle: {
    fontSize: Metrix.FontExtraSmall,
    fontWeight: '700',
    color: COLORS.white || '#FFFFFF',
    marginBottom: 5,
  },
  eventDate: {
    fontSize: Metrix.FontTiny,
    color: COLORS.white || '#FFFFFF',
    opacity: 0.9,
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
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: Metrix.FontRegular || 16,
    color: COLORS.gray || '#666666',
  },
  emptyImage: {
  width: '90%',
  height: Metrix.VerticalSize(180),
  alignSelf: 'center',
  marginTop: Metrix.VerticalSize(15),
  resizeMode: 'contain',
},
assigned: {
  alignItems: 'center',
  marginTop: Metrix.VerticalSize(10),
  paddingHorizontal: Metrix.HorizontalSize(40),
},
subtitle: {
  fontWeight: '700',
  fontSize: Metrix.FontLarge,
  marginBottom: Metrix.VerticalSize(10),
  color: COLORS.primaryText,
  textAlign: 'center',
},
emptyDescription: {
  fontSize: Metrix.FontSmall,
  fontFamily: FONTS.GilroyRegular,
  color: COLORS.gray,
  marginBottom: Metrix.VerticalSize(20),
  lineHeight: Metrix.VerticalSize(20),
  textAlign: 'center',
},
emptyButton:{
  marginHorizontal: Metrix.HorizontalSize(40),
},

});

export default MySpots;