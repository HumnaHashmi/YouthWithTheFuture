import { View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState } from 'react'
import { FONTS, COLORS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';
import Button from '../components/ui/Button';
import RequestModal from '../components/ui/RequestModal';
import Ionicons  from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { ActivityIndicator } from 'react-native';
import { useGetUserMentorByIdentifierQuery } from '../api/mainApi';
import moment from 'moment';
const MentorDetails = ({ route }) => {

   const { identifier } = route.params;
    console.log(identifier,"identifier")
  const { data, error, isLoading } = useGetUserMentorByIdentifierQuery(identifier);

  if (isLoading) {
    return (
      <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <ActivityIndicator size="large" color={COLORS.primary}/>
      </View>
    );
  }

  if (error) {
    return (
      <View style={{flex:1,justifyContent:'center',alignItems:'center'}}>
        <Text style={{color:'red'}}>Failed to load mentor details.</Text>
      </View>
    );
  }
  const mentor = data?.data;

  console.log("Mentor Details:", mentor);
const navigation = useNavigation();

const registrationDate =moment(mentor?.registrationDate).format('MMMM DD, YYYY')
const assignedDate =moment(mentor?.assignedDate).format('MMMM DD, YYYY')
  return (
    <View style={styles.container}>
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <GoBack />
      </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image source={{uri:mentor.mentorPicture}} style={styles.profileImage} />
          
          <Text style={styles.name}>{mentor?.firstName} {mentor?.lastName}</Text>
          <Text style={styles.title}>{mentor?.profession}</Text>
          
          {/* Stats Row */}
          <View style={styles.horizontalDivider} />
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{registrationDate}</Text>
              <Text style={styles.statLabel}>Registration Date</Text>
            </View>
            
            <View style={styles.statDivider} />
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{mentor.studentsCoached}</Text>
              <Text style={styles.statLabel}>Students Coached</Text>
            </View>
              <View style={styles.statDivider} />
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{assignedDate}</Text>
              <Text style={styles.statLabel}>Assigned Date</Text>
            </View>
          </View>
          <View style={styles.horizontalDivider} />
        </View>

        {/* About Section */}
        <View style={styles.aboutSection}>
          <Text style={styles.aboutTitle}>
            <Text style={{color: COLORS.primaryText}}>About </Text>
            <Text style={{color: COLORS.primary}}>{mentor?.profession}</Text>
          </Text>
          <Text style={styles.aboutText}>
            {mentor?.aboutMember}
          </Text>
        </View>

        
  <View style={styles.contactCard}>
    <Text style={styles.sectionTitle}>Contact Details</Text>

    {/* Email */}
    <View style={styles.row}>
      <Ionicons name="mail-outline" size={20} color={COLORS.primary} />
       <View style={styles.contact}>
         <Text style={styles.contactTitle}>Email Address:</Text>

    <Text style={styles.contactText}>{mentor.email}</Text>
       </View>
    </View>

    {/* Phone */}
    <View style={styles.row}>
      <Ionicons name="call-outline" size={20} color={COLORS.primary} />
             <View style={styles.contact}>

                  <Text style={styles.contactTitle}>Phone Number:</Text>

      <Text style={styles.contactText}>{mentor.phoneNumber}</Text>
      </View>
    </View>

    {/* Location */}
    <View style={styles.row}>
      <Ionicons name="location-outline" size={20} color={COLORS.primary} />
             <View style={styles.contact}>
         <Text style={styles.contactTitle}>Location:</Text>


      <Text style={styles.contactText}>{mentor.location}</Text>
      </View>
    </View>

 {/* Availability */}
<View style={styles.row}>
  <Ionicons name="time-outline" size={20} color={COLORS.primary} />
  <Text style={{ marginLeft: Metrix.HorizontalSize(8) }}>
    Availability Timings:
  </Text>
</View>

{mentor?.mentorAvailabilities?.length > 0 ? (
  <View style={styles.availabilityBox}>
    {mentor.mentorAvailabilities
      .filter((slot) => !slot.isOff)
      .map((slot, index, arr) => (
        <React.Fragment key={slot.id || index}>
          <View>
            {/* Day Name */}
            <Text style={styles.availabilityDay}>
              {moment(slot.startTime).format('dddd')}  {/* Monday, Tuesday etc */}
            </Text>

            {/* Time Range */}
            <Text style={styles.availabilityTime}>
              {moment(slot.startTime).format('hh:mm A')} – {moment(slot.endTime).format('hh:mm A')}
            </Text>
          </View>

          {/* Divider */}
          {index !== arr.length - 1 && <View style={styles.horizontalDivider} />}
        </React.Fragment>
      ))}
  </View>
) : (
  <Text style={{ color: COLORS.subText, marginTop: 6 }}>
    No availability listed
  </Text>
)}



  </View>


      </ScrollView>

  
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

export default MentorDetails;