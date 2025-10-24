import { View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { FONTS, COLORS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';
import Button from '../components/ui/Button';
import RequestModal from '../components/ui/RequestModal';
import Ionicons  from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
const Mentors = ({ route }) => {
  const { mentor } = route.params;
  const [mentorhipStatus, setMentorshipStatus] = useState('initial'); // 'initial', 'requested', 'none'
  const [showRequestModal, setShowRequestModal] = useState(false);
const navigation=useNavigation()
  const handleRequestMentorship = () => {
    setShowRequestModal(true);
  };

  const handleModalBackToHome = () => {
    setShowRequestModal(false);
    setMentorshipStatus('requested');
// navigation.navigate('Tabs', { screen: 'Home' });
setTimeout(() => {
  navigation.navigate('Tabs', { screen: 'Home' });
}, 600);
  };

  const handleModalClose = () => {
    setShowRequestModal(false);
  };

  // Show no mentor screen if needed
  if (mentorhipStatus === 'none') {
    return <NoMentorScreen />;
  }

  return (
    <View style={styles.container}>
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <GoBack />
      </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image source={mentor?.image} style={styles.profileImage} />
          
          <Text style={styles.name}>{mentor?.title}</Text>
          <Text style={styles.title}>{mentor?.description || mentor?.mentor}</Text>
          
          {/* Stats Row */}
          <View style={styles.horizontalDivider} />
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>August 12, 2025</Text>
              <Text style={styles.statLabel}>Registration Date</Text>
            </View>
            
            <View style={styles.statDivider} />
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>200+</Text>
              <Text style={styles.statLabel}>Students Coached</Text>
            </View>
          </View>
          <View style={styles.horizontalDivider} />
        </View>

        {/* About Section */}
        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>
            <Text style={{color: COLORS.primaryText}}>About </Text>
            <Text style={{color: COLORS.primary}}>{mentor?.title}</Text>
          </Text>
          <Text style={styles.aboutText}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </Text>
        </View>

        {mentorhipStatus === 'initial' && (
            <Button
                text={showRequestModal ? "Connect & Learn" : "Request Mentorship"}
                onPress={handleRequestMentorship}
            />
            )}

            {mentorhipStatus === 'requested' && (
                 <Button
                icon={<Ionicons
                                  name="checkmark"
                                  size={15}
                                  color={COLORS.white}
                                  style={styles.checkmarkComplete}
                                />}
                text="Already Requested"
                onPress={handleRequestMentorship}
                    style={{ backgroundColor: COLORS.secondary }} // ✅ This overrides accent

                textStyle={styles.requestedButton}
            />
            
            )}
            {mentorhipStatus === 'success' && (
  <View style={styles.contactCard}>
    <Text style={styles.sectionTitle}>Contact Details</Text>

    {/* Email */}
    <View style={styles.row}>
      <Ionicons name="mail-outline" size={20} color={COLORS.primary} />
       <View style={styles.contact}>
         <Text style={styles.contactTitle}>Email Address:</Text>

      <Text style={styles.contactText}>Jason.rybak@gmail.com</Text>
       </View>
    </View>

    {/* Phone */}
    <View style={styles.row}>
      <Ionicons name="call-outline" size={20} color={COLORS.primary} />
             <View style={styles.contact}>

                  <Text style={styles.contactTitle}>Phone Number:</Text>

      <Text style={styles.contactText}>111-222-333-4444</Text>
      </View>
    </View>

    {/* Location */}
    <View style={styles.row}>
      <Ionicons name="location-outline" size={20} color={COLORS.primary} />
             <View style={styles.contact}>
         <Text style={styles.contactTitle}>Location:</Text>


      <Text style={styles.contactText}>Abc house, xyz road, California, USA</Text>
      </View>
    </View>

    {/* Availability */}
    <View style={styles.row}>
      <Ionicons name="time-outline" size={20} color={COLORS.primary} />
      <Text style={{  marginLeft: Metrix.HorizontalSize(8)}}>Availability Timings:</Text>
    </View>

   <View style={styles.availabilityBox}>
  <View>
    <Text style={styles.availabilityDay}>Monday</Text>
    <Text style={styles.availabilityTime}>1:00 pm – 08:30 pm</Text>
  </View>

  <View style={styles.horizontalDivider} />

  <View>
    <Text style={styles.availabilityDay}>Friday</Text>
    <Text style={styles.availabilityTime}>1:00 pm – 05:00 pm</Text>
  </View>
</View>

  </View>
)}


      </ScrollView>

      <RequestModal 
        visible={showRequestModal}
        onClose={handleModalClose}
        onBackToHome={handleModalBackToHome}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
  },
  header: { 
    // paddingHorizontal: Metrix.HorizontalSize(20), 
    paddingTop: Metrix.VerticalSize(5),
  },
  content: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  profileSection: {
    alignItems: 'center',
    position: 'relative',
  },
  profileImage: {
    width: Metrix.HorizontalSize(120),
    height: Metrix.HorizontalSize(120),
    borderRadius: Metrix.HorizontalSize(60),
    marginBottom: Metrix.VerticalSize(15),
  },
  name: {
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight: "700",
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(5),
  },
  title: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(20),
  },
  statsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Metrix.VerticalSize(15),
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  horizontalDivider: {
    height: 1,
    backgroundColor: COLORS.subText,
    alignSelf: 'stretch',
  },
  statDivider: {
    width: 1,
    height: Metrix.VerticalSize(45),
    backgroundColor: COLORS.subText,
  },
  statNumber: {
    fontSize: Metrix.FontExtraSmall,
    fontWeight: '700',
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(2),
  },
  statLabel: {
    fontSize: Metrix.FontTiny,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    textAlign: 'center',
  },
  aboutSection: {
    paddingVertical: Metrix.HorizontalSize(20),
    paddingLeft:Metrix.HorizontalSize(15),
    marginBottom: Metrix.VerticalSize(20),

  },
  aboutTitle: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    marginBottom: Metrix.VerticalSize(10),
  },
  aboutText: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    lineHeight: Metrix.VerticalSize(22),
  },
  requestedStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: Metrix.VerticalSize(10),
    marginBottom: Metrix.VerticalSize(10),
  },
  requestedBadge: {
    width: Metrix.HorizontalSize(20),
    height: Metrix.HorizontalSize(20),
    borderRadius: Metrix.HorizontalSize(10),
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Metrix.HorizontalSize(8),
  },
  requestedBadgeText: {
    fontSize: Metrix.FontTiny,
    color: COLORS.white,
  },
  requestedText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.secondary,
  },
    checkmarkComplete:{
padding: Metrix.HorizontalSize(1), // instead of fixed width/height
  borderRadius: Metrix.Radius,
  borderWidth: 2,
//   borderColor:COLORS.success,
  backgroundColor:COLORS.primaryText    ,
  justifyContent: 'center',
  alignItems: 'center',
  marginRight: Metrix.HorizontalSize(8),
  },
  requestedButton:{
    color:COLORS.primaryText

  },
  contactCard: {
  padding: Metrix.HorizontalSize(15),
  borderRadius: Metrix.Radius,
  marginTop: Metrix.VerticalSize(-40),
  marginBottom:Metrix.VerticalSize(40)
},
sectionTitle: {
  fontSize: Metrix.FontMedium,
  fontFamily: FONTS.GilroyBold,
  fontWeight:'700',
  color: COLORS.primaryText,
  marginBottom: Metrix.VerticalSize(15),
},
row: {
  flexDirection: 'row',
  alignItems: 'center',
  marginBottom: Metrix.VerticalSize(10),
},
contact:{
    alignSelf:'center',
    justifyContent:'center'
},
contactTitle:{
    marginLeft:Metrix.HorizontalSize(10)
},
contactText: {
  fontSize: Metrix.FontExtraSmall,
      fontWeight:'700',
  color: COLORS.primaryText,
  marginLeft: Metrix.HorizontalSize(8),
  flexShrink: 1,
},
availabilityBox: {
  backgroundColor: COLORS.white,
  borderRadius: Metrix.LightRadius,
  padding: Metrix.HorizontalSize(15),
  marginTop: Metrix.VerticalSize(10),
  elevation: 1,
},
availabilityDay: {
 fontWeight:'700',
 padding:Metrix.VerticalSize(1),
   marginTop:Metrix.VerticalSize(10),
},
availabilityTime: {
  fontSize: Metrix.FontExtraSmall,
  fontFamily: FONTS.GilroyRegular,
  color: COLORS.primaryText,
   marginTop:Metrix.VerticalSize(2),
    marginBottom:Metrix.VerticalSize(10)
},


});

export default Mentors;