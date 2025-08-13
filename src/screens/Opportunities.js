import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  Image,
  TouchableOpacity
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';
import { Button } from 'react-native-elements';

const Opportunities = () => {
  const opportunities = [
    {
      id: 1,
      image: require('../Assets/images/Opportunities1.jpg'), // Replace with actual image
      title: 'Provide Student Transportation to workshop events',
      date: 'Date: 20 July 2025'
    },
    {
      id: 2,
      image: require('../Assets/images/Opportunities2.jpg'), // Replace with actual image
      title: 'Prepare or Serve Meals for attendees',
      date: 'Date: 20 July 2025'
    },
    {
      id: 3,
      image: require('../Assets/images/Opportunities3.jpg'), // Replace with actual image
      title: 'Photography or Videography during sessions',
      date: 'Date: 20 July 2025'
    },
    {
      id: 4,
      image: require('../Assets/images/Opportunities4.jpg'), // Replace with actual image
      title: 'Support Workshop Activities and planning',
      date: 'Date: 20 July 2025'
    },
    {
      id: 5,
      image: require('../Assets/images/Opportunities5.jpg'), // Replace with actual image
      title: 'Social Media Development & outreach',
      date: 'Date: 20 July 2025'
    },
  ];

  const handleSignUp = (id) => {
    console.log(`Sign up pressed for opportunity ${id}`);
  };

  const renderOpportunity = (item) => (
    <View key={item.id} style={styles.opportunityContainer}>
      <Image source={item.image} style={styles.opportunityImage} />
      <View style={styles.opportunityDetails}>
        <Text style={styles.opportunityTitle}>{item.title}</Text>
        <Text style={styles.opportunityDate}>{item.date}</Text>
      </View>
      {/* <Button text ="Sign Up" 
      textStyle={styles.signUpButton}
    onPress={() => handleSignUp(item.id)}

      /> */}
      <TouchableOpacity 
        style={styles.signUpButton} 
        onPress={() => handleSignUp(item.id)}
      >
        <Text style={styles.signUpButtonText}>Sign Up</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <GoBack />
        <Text style={styles.headerTitle}>My Opportunities</Text>
      </View>
      <Text style={styles.description}>
        We're looking for passionate individuals ready to contribute their time, energy, and talent to make the YWAF program a success!
      </Text>
      <ScrollView style={styles.opportunitiesList}>
        {opportunities.map(renderOpportunity)}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Metrix.VerticalSize(20),
    paddingHorizontal: Metrix.HorizontalSize(20),
    // backgroundColor: COLORS.primary,
  },
  headerTitle: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    fontWeight:700,
    marginLeft: Metrix.HorizontalSize(10),
  },
  description: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(10),
  },
  opportunitiesList: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  opportunityContainer: {
  marginBottom: Metrix.VerticalSize(20),
//   borderRadius: Metrix.Radius,
  padding: Metrix.HorizontalSize(10),
  flexDirection: 'row',
  alignItems: 'center',
  shadowColor: COLORS.black,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',

},
    opportunityImage: {
    width: Metrix.HorizontalSize(80),
    height: Metrix.HorizontalSize(80),
    borderRadius: Metrix.LightRadius,
  },
  opportunityDetails: {
    flex: 1,
    marginLeft: Metrix.HorizontalSize(10),
  },
  opportunityTitle: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyMedium,
    color: COLORS.primaryText,
  },
  opportunityDate: {
    fontSize: Metrix.FontTiny,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.secondaryText,
  },
  signUpButton: {
    backgroundColor: COLORS.primary, // Changed to match the purple button in your image
    paddingVertical: Metrix.VerticalSize(8),
    paddingHorizontal: Metrix.HorizontalSize(15),
    borderRadius: Metrix.Radius,
  },
  signUpButtonText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.white,
  },
});

export default Opportunities;