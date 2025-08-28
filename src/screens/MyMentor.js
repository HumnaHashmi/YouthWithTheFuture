import React from 'react';
import { View, Text, Image, StyleSheet, SafeAreaView } from 'react-native';
import GoBack from '../components/ui/GoBack';
import { COLORS, FONTS, Metrix } from '../constants';
import Button from '../components/ui/Button';
import { useNavigation } from '@react-navigation/native';
import { useHomeData } from '../hooks/useHomeData';

const MyMentor = () => {
  const navigation = useNavigation();

  // Empty state UI
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <GoBack />
        </View>
        <Text style={styles.title}>My Mentors</Text>
        <Image
          source={require('../Assets/images/empty.png')} 
          style={styles.image}
        />
        <View style={styles.assigned}>
          <Text style={styles.subtitle}>No Mentor Assigned</Text>
          <Text style={styles.mentorDescription}>
            You haven’t connected with a mentor yet. Explore available mentors and start your journey today!
          </Text>
        </View>
        <Button
          text="Find a Mentor"
          onPress={() => navigation.navigate('Tabs',{screen:'Mentorship'})} // Go to mentor list
          style={styles.mentorButton}
        />
      </SafeAreaView>
    );
  }


const styles = StyleSheet.create({
  container: { flex: 1},
   header: { paddingHorizontal: Metrix.HorizontalSize(20), paddingTop: Metrix.VerticalSize(5) },

  title: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    marginVertical: Metrix.VerticalSize(15),
    fontSize: Metrix.FontExtraLarge,
    fontWeight: '700',
    color: COLORS.black,
  },
  image: {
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
    // paddingVertical:Metrix.VerticalSize
  },
  subtitle: {
    fontWeight: '700',
    fontSize: Metrix.FontLarge,
    marginBottom: Metrix.VerticalSize(10),
    color: COLORS.primaryText,
    textAlign: 'center',
  },
  mentorDescription: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.gray,
    marginBottom: Metrix.VerticalSize(20),
        paddingHorizontal: Metrix.HorizontalSize(20),
    lineHeight:Metrix.VerticalSize(20),

    textAlign: 'center',
  },
  mentorButton:{
        marginHorizontal: Metrix.HorizontalSize(40),

  }
});

export default MyMentor;
