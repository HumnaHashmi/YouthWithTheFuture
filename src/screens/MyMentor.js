import React, { useState, useEffect, use } from 'react';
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
import Button from '../components/ui/Button';
import { useNavigation } from '@react-navigation/native';
import { useHomeData } from '../hooks/useHomeData';
import { ActivityIndicator } from 'react-native';
import { useGetUserMentorPageListMutation } from '../api/mainApi';
const MyMentor = () => {

const [getUserMentorPageList] = useGetUserMentorPageListMutation();

  const [mentor, setMentor] = useState([]); // ✅ store fetched mentors
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMentors = async () => {
      try {
        const payload = {
          pageNumber: 1,
          pageSize: 10,
          recordCount: 0,
          searchTerm: "",
          bookTypeId: 0,
          eventTypeId: 0,
          filterTypeId: 0,
          storyTypeId: 0,
          userId: 0,
        };

        const mentorResponse = await getUserMentorPageList(payload).unwrap(); // ✅ unwrap to get actual data
        console.log('✅ Mentor Response:', mentorResponse);

        setMentor(mentorResponse?.data?.list || []);
      } catch (error) {
        console.error('❌ Error fetching user mentors:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMentors();
  }, [getUserMentorPageList]);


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
  if (!event) return null; // ✅ safe check

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(event.date));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(event.date));
    }, 1000);
    return () => clearInterval(timer);
  }, [event.date]);



  return (
    <TouchableOpacity
      style={styles.eventCard}
      onPress={() =>
        navigation.navigate('MentorDetails', { identifier: event.identifier })
      }
    >
      <ImageBackground
        source={
          event.mentorPicture
            ? { uri: event.mentorPicture }
            : require('../Assets/images/dummy.png')
        }
        style={styles.eventImage}
        imageStyle={styles.eventImageStyle}
      >
        <View style={styles.overlay} />
        <View style={styles.eventInfo}>
          <Text style={styles.eventTitle}>
            {event.firstName} {event.lastName}
          </Text>
          <Text style={styles.eventDate}>{event.profession}</Text>
        </View>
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
      <Text style={[styles.title, {marginLeft:Metrix.HorizontalSize(25)}]}>My Mentor</Text>
      <Image
        source={require('../Assets/images/empty.png')} 
        style={styles.emptyImage}
      />
      <View style={styles.assigned}>
        <Text style={styles.subtitle}>No Mentor Assigned</Text>
        <Text style={styles.emptyDescription}>
          You haven’t connected with a mentor yet. Explore available mentors and start your journey today!
        </Text>
      </View>
      <Button
        text="Find a Mentor"
        onPress={() => navigation.navigate('Tabs',{screen:'Mentorship'})} // Go to mentor list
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

export default MyMentor;