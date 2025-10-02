import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
  Image,
  TouchableOpacity
} from 'react-native';
import {COLORS, FONTS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';
import ConfirmSignUpModal from '../components/ui/ConfirmSignUpModal';
import SuccessModal from '../components/ui/SuccessModal';
import Button from '../components/ui/Button';
import { useNavigation } from '@react-navigation/native';
import Toast from 'react-native-toast-message';
import Ionicons from 'react-native-vector-icons/Ionicons';

const Opportunities = () => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [signedUpOpportunities, setSignedUpOpportunities] = useState(new Set());

  const navigation=useNavigation()
  const opportunities = [
    {
      id: 1,
      image: require('../Assets/images/Opportunities1.jpg'),
      title: 'Provide Student Transportation to workshop events',
      date: 'Date: July 20, 2025'
    },
    {
      id: 2,
      image: require('../Assets/images/Opportunities2.jpg'),
      title: 'Prepare or Serve Meals for attendees',
      date: 'Date: July 20, 2025'
    },
    {
      id: 3,
      image: require('../Assets/images/Opportunities3.jpg'),
      title: 'Photography or Videography during sessions',
      date: 'Date: July 20, 2025'
    },
    {
      id: 4,
      image: require('../Assets/images/Opportunities4.jpg'),
      title: 'Support Workshop Activities and planning',
      date: 'Date: July 20, 2025'
    },
    {
      id: 5,
      image: require('../Assets/images/Opportunities5.jpg'),
      title: 'Social Media Development & outreach',
      date: 'Date: July 20, 2025'
    },
  ];

 const handleSignUp = (opportunity) => {
  console.log("Sign Up pressed for:", opportunity.title);
  setSelectedOpportunity(opportunity);
  setShowConfirmModal(true);
  console.log("Modal should be visible now!");
};


const handleConfirmSignUp = () => {
  if (selectedOpportunity) {
    setSignedUpOpportunities(prev => new Set([...prev, selectedOpportunity.id]));
  }
  setShowConfirmModal(false);
  setShowSuccessModal(true);
};


  const handleCloseModals = () => {
    setShowConfirmModal(false);
    setShowSuccessModal(false);
    setSelectedOpportunity(null);
  };

  const onContinue = () => {
    setShowSuccessModal(false);
    setSelectedOpportunity(null);
    // navigation.goBack();
    Toast.show({
      type: 'success',
      text1: 'Success',
      text2: 'You have successfully signed up for the opportunity!',
      position: 'bottom',
    });
  };

const renderOpportunity = (item) => (
  <View key={item.id} style={styles.opportunityContainer}>
    <Image source={item.image} style={styles.opportunityImage} />
    <View style={styles.opportunityDetails}>
      <Text style={styles.opportunityTitle}>{item.title}</Text>
      <Text style={styles.opportunityDate}>{item.date}</Text>

     <View style={{ marginTop: Metrix.VerticalSize(6) }}>
  {signedUpOpportunities.has(item.id) ? (

<Button
  icon={
    <Ionicons
      name="checkmark"
      size={12}
      color={COLORS.white}
      style={styles.checkmarkComplete}
    />
  }
  text="Already Signed Up"
  style={styles.alreadySignedUpButton} // 👈 smaller size
  textStyle={styles.requestedButton}
  disabled={true}
/>

            
    
  ) : (
    <Button 
      text="Sign Up"
      onPress={() => handleSignUp(item)}
      style={styles.signUpButton}
    />
    
  )}
</View>

    </View>
  </View>
);


  return (
  <View style={styles.container}>
    <ScrollView 
      style={styles.scrollContainer}
      contentContainerStyle={{ paddingBottom: Metrix.VerticalSize(20) }}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <GoBack />
      </View>
              <Text style={styles.headerTitle}>My Opportunities</Text>

      <Text style={styles.description}>
        We're looking for passionate individuals ready to contribute their time, energy, and talent to make the YWAF program a success!
      </Text>

      {opportunities.map(renderOpportunity)}
    </ScrollView>

    <ConfirmSignUpModal
      visible={showConfirmModal}
      onClose={handleCloseModals}
      onConfirm={handleConfirmSignUp}
      opportunity={selectedOpportunity}
    />

    <SuccessModal
      visible={showSuccessModal}
      onClose={handleCloseModals}
      onContinue={onContinue}
      opportunity={selectedOpportunity}
    />
  </View>
);

  
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContainer: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: Metrix.VerticalSize(15),
  },
  headerTitle: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight:'700',
    color: COLORS.primaryText,
    marginBottom:Metrix.VerticalSize(10)
    // marginLeft: Metrix.HorizontalSize(10),
  },
  description: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
    paddingVertical: Metrix.VerticalSize(10),
    lineHeight: Metrix.VerticalSize(20),
  },
  opportunityContainer: {
    marginBottom: Metrix.VerticalSize(20),
    // padding: Metrix.HorizontalSize(10),
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
  },
  opportunityImage: {
    width: Metrix.HorizontalSize(100),
    height: Metrix.HorizontalSize(100),
    borderRadius: Metrix.LightRadius,
  },
  opportunityDetails: {
    flex: 1,
    marginLeft: Metrix.HorizontalSize(10),
  },
  opportunityTitle: {
    fontSize: Metrix.FontSmall,
    fontWeight:'700',
    // fontFamily: FONTS.GilroyMedium,
    color: COLORS.primaryText,
    lineHeight: Metrix.VerticalSize(18),
    marginTop:Metrix.VerticalSize(25)
  },
  opportunityDate: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.secondaryText,
    marginTop: Metrix.VerticalSize(4),
  },
  signUpButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: Metrix.VerticalSize(10),
    paddingHorizontal: Metrix.HorizontalSize(30),
    alignSelf:'flex-start'
  },
  requestedButton:{
    color:COLORS.primaryText

  },
  checkmarkComplete:{
  padding: Metrix.HorizontalSize(1), // instead of fixed width/height
  borderRadius: Metrix.Radius,
  borderWidth: 2,
//   borderColor:COLORS.success,
  backgroundColor:COLORS.primaryText    ,
  justifyContent: 'center',
  alignItems: 'center',
  marginRight: Metrix.HorizontalSize(6),
  },
  alreadySignedUpButton: {
  backgroundColor: COLORS.secondary,
  paddingVertical: Metrix.VerticalSize(10),  // smaller height
  paddingHorizontal: Metrix.HorizontalSize(20), // smaller width
  alignSelf: 'flex-start',
  flexDirection: 'row', // icon + text inline
  alignItems: 'center',
  borderRadius: Metrix.Radius
},

});


export default Opportunities;