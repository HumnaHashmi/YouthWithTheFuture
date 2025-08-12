import React from 'react';
import { View, Text, TouchableOpacity, ImageBackground, StyleSheet } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import EventDetails from '../../screens/EventDetails';
const EventCard = ({ event }) => {
  const navigation=useNavigation()
  const handleEventPress=()=>{
navigation.navigate("EventDetails", { event });
  }
  return (
    <TouchableOpacity style={styles.container} onPress={handleEventPress}>
      <ImageBackground
        source={event.image}
        style={styles.image}
        resizeMode="cover"
        imageStyle={{ borderRadius: Metrix.LightRadius }} // keeps rounded corners
      >
    
        <View style={styles.overlay}>
          <Text style={styles.title}>{event.title}</Text>
          <Text style={styles.date}>{event.date}</Text>
        </View>
      </ImageBackground>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: Metrix.HorizontalSize(165),
    height: Metrix.VerticalSize(150),
    marginHorizontal: Metrix.HorizontalSize(7),
    marginBottom:Metrix.VerticalSize(12),
    borderRadius: Metrix.LightRadius,
    overflow: 'hidden',
  },
  image: {
    flex: 1,
    justifyContent: 'center',
  },
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // darken for readability
    justifyContent: 'center',
    paddingHorizontal: Metrix.HorizontalSize(10),
    borderRadius: Metrix.LightRadius,
    justifyContent: 'flex-end', // align text to the bottom
    marginBottom: Metrix.VerticalSize(10),
  },
  title: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.white,
    marginBottom: Metrix.VerticalSize(2),
  },
  date: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.white,
    opacity: 0.8,
  },
});

export default EventCard;
