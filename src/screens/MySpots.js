import {React,useState} from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import GoBack from '../components/ui/GoBack';
import { COLORS, FONTS, Metrix } from '../constants';
import Icon from 'react-native-vector-icons/Ionicons';
import Button from '../components/ui/Button';
import { useNavigation } from '@react-navigation/native';
import ReservedModal from '../components/ui/ReservedModal';
import { useHomeData } from '../hooks/useHomeData';
const mySpots = () => {
    const {upcomingEvents}= useHomeData()
    console.log(upcomingEvents)

      if (!upcomingEvents || upcomingEvents.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <Text>No upcoming events</Text>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <GoBack />
      </View>
        <Text style={styles.title}>My Spots</Text>
          <Image
        source={upcomingEvents[0].image || upcomingEvents[0].upcomingEvents}
        style={styles.image}
      />
         <Image
        source={upcomingEvents[1].image || upcomingEvents[1].upcomingEvents}
        style={styles.image}
      />

         

    </SafeAreaView>
    
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, },
  header: { paddingHorizontal: Metrix.HorizontalSize(20), paddingTop: Metrix.VerticalSize(5) },
  image: {
    width: '90%',
    height: Metrix.VerticalSize(180),
    borderRadius: Metrix.LightRadius,
    alignSelf: 'center',
    marginTop: Metrix.VerticalSize(15),
  },
  content: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingTop: 15,
  },
  title: {
      paddingHorizontal: Metrix.HorizontalSize(20),
    marginVertical: Metrix.VerticalSize(15),
    fontSize: Metrix.FontExtraLarge,
    fontWeight: '700',
    color: COLORS.black,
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
    marginBottom: 15,
    lineHeight: 18,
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

export default mySpots;
