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
import { COLORS, FONTS, Metrix } from '../constants';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useHomeData } from '../hooks/useHomeData';
import { ActivityIndicator } from 'react-native';
const MyMentor = () => {
  const { mentor, loading } = useHomeData();
  const navigation = useNavigation();
if(loading){
  return(
    <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
      <ActivityIndicator  size="large"  color={COLORS.primary}/>
    </View>
  

  )
}   
const calculateTimeLeft = (eventDate) => {
  if (!eventDate) return { days: 0, hours: 0, minutes: 0 };
  
  const targetDate = new Date(eventDate);
  if (isNaN(targetDate.getTime())) return { days: 0, hours: 0, minutes: 0 };
  
  const difference = targetDate - new Date();
  
  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
    };
  }
  return { days: 0, hours: 0, minutes: 0 };
};

  const TimeBox = ({ value, label }) => (
    <View style={styles.timeBox}>
      <Text style={styles.timeValue}>{value.toString().padStart(2, '0')}</Text>
      <Text style={styles.timeLabel}>{label}</Text>
    </View>
  );

  const EventCard = ({ event, index }) => {
    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(event.date));

    useEffect(() => {
      const timer = setInterval(() => {
        setTimeLeft(calculateTimeLeft(event.date));
      }, 1000);

      return () => clearInterval(timer);
    }, [event.date]);
// Format date safely
const formatEventDate = (dateValue) => {
  if (!dateValue) return 'Date: July 29, 2025';
  
  const date = new Date(dateValue);
  if (isNaN(date.getTime())) {
    return 'Date: July 29, 2025';
  }
  
  return `Date: ${date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  })}`;
};

return (
      <TouchableOpacity style={styles.eventCard} onPress={() => navigation.navigate('MentorDetails', { mentor: {...event, reserved: true} })}>
        <ImageBackground
          source={event.image || event.mentor
            
          }
          style={styles.eventImage}
          imageStyle={styles.eventImageStyle}
        >
          {/* Overlay gradient effect */}
          <View style={styles.overlay} />
          
          {/* Timer Section */}
          <View style={styles.timerContainer}>
            {/* <TimeBox value={timeLeft.days} label="Days" />
            <TimeBox value={timeLeft.hours} label="Hours" />
            <TimeBox value={timeLeft.minutes} label="Mins" /> */}
          </View>

          {/* Event Info */}
          <View style={styles.eventInfo}>
            <Text style={styles.eventTitle}>{event.title || 'Event Title'}</Text>
           <Text style={styles.eventDate}>
            {event.description || 'Mentor Description'}
          </Text>
          </View>

          {/* Status Badge */}
          {/* <View style={styles.statusBadge}>
            <Text style={styles.statusText}>
              {index === 0 ? 'Workshop' : 'Workshop'}
            </Text>
          </View> */}
        </ImageBackground>
      </TouchableOpacity>
    );
  };

  if (!mentor || mentor.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <GoBack />
        </View>
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}></Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <GoBack />
        <View style={styles.titleContainer}>
          <Text style={styles.title}>My Mentor</Text>
         
        </View>
      </View>

        {mentor.slice(0,3).map((event, index) => (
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
    backdropFilter: 'blur(10px)',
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
});

export default MyMentor;