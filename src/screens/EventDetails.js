import {React,useState} from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity,SafeAreaView } from 'react-native';
import GoBack from '../components/ui/GoBack';
import { COLORS, FONTS, Metrix } from '../constants';
import Icon from 'react-native-vector-icons/Ionicons';
import Button from '../components/ui/Button';
import { useNavigation } from '@react-navigation/native';
import ReservedModal from '../components/ui/ReservedModal';
const EventDetails = ({ route }) => {
      const [modalVisible, setModalVisible] = useState(false);

  const { event } = route.params; 
  const navigation=useNavigation()
  const handleReserved=()=>{
    setModalVisible(true)
  }
  const handleCloseModal=()=>{
    setModalVisible(false)
  }
  return (
    <SafeAreaView style={styles.container}>
      {/* Back Button */}
      <View style={styles.header}>
        <GoBack />
      </View>

      {/* Event Image */}
      <Image
        source={event.image}
        style={styles.image}
        // resizeMode="cover"
      />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{event?.title || 'Summer Workshop'}</Text>

        <Text style={styles.subtitle}>Description</Text>
        <Text style={styles.description}>
          {event?.description ||
            'Our workshops are fun, challenging, and designed to help students develop leadership and technical skills that enable them to compete in an increasingly technological environment.'}
        </Text>

        {/* Date */}
        <View style={styles.infoRow}>
          <Icon name="calendar-outline" size={24} color={COLORS.primary} />
          <Text style={styles.infoText}>
             {event?.date || 'July 20, 2025'}
          </Text>
        </View>

        {/* Time */}
        <View style={styles.infoRow}>
          <Icon name="time-outline" size={24} color={COLORS.primary} />
          <Text style={styles.infoText}>
            Time: {event?.time || '04:30 am'}
          </Text>
        </View>

        <Button  text="Reserve Your Spot Now!"  onPress={handleReserved}  
        style={{marginTop:Metrix.VerticalSize(20)}}
        />
        <ReservedModal visible={modalVisible} onClose={handleCloseModal} />
      </View>

         

    </SafeAreaView>
    
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, },
  header: { paddingHorizontal: Metrix.HorizontalSize(20), paddingTop: Metrix.VerticalSize(5) },
  image: {
    width: '90%',
    height: Metrix.VerticalSize(220),
    borderRadius: Metrix.LightRadius,
    alignSelf: 'center',
    marginTop: Metrix.VerticalSize(8),
  },
  content: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingTop: 15,
  },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: Metrix.VerticalSize(10),
  },
  subtitle: {
    fontWeight: '700',
    fontSize: Metrix.FontRegular,
    marginBottom: 5,
    color: COLORS.black,
  },
  description: {
    fontSize: Metrix.FontSmall,
    fontFamily:FONTS.GilroyRegular,
    color: COLORS.gray,
    marginBottom: Metrix.VerticalSize(30),
    lineHeight: Metrix.VerticalSize(20),
    
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(10),
  },
  infoText: {
    fontSize: Metrix.FontSmall,
    marginLeft: Metrix.VerticalSize(10),
    color: COLORS.black,
    
  },
  button: {
    backgroundColor: COLORS.primary,
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: 'bold',
  },
});

export default EventDetails;
