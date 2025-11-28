import { View, Text, StyleSheet, SafeAreaView, Image, TouchableOpacity, ScrollView } from 'react-native'
import React, { useState,useEffect } from 'react'
import { FONTS, COLORS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';
import Button from '../components/ui/Button';
import RequestModal from '../components/ui/RequestModal';
import Ionicons  from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';
import { useAddUserMentorRequestMutation } from '../api/mainApi';
import { requestMentor } from '../Redux/Slice/mentorSlice';
import { useDispatch,useSelector } from 'react-redux';
import moment from 'moment';

const Mentors = ({ route }) => {
  const { mentor } = route.params;
    console.log(mentor,'mentordetails>>>>>>.');

  const dispatch=useDispatch();
  const requestedMentorIds = useSelector(state => state.mentors.requestMentorIds);

  const isAlreadyRequested = mentor?.alreadyRequested || requestedMentorIds.includes(mentor.id);
  const [mentorhipStatus, setMentorshipStatus] = useState(isAlreadyRequested ? 'requested' : 'initial');

  const [showRequestModal, setShowRequestModal] = useState(false);
  const navigation=useNavigation()
 
  const [addUserMentorRequest] = useAddUserMentorRequestMutation();
  
    const [isLoading, setIsLoading] = useState(false);
  
  useEffect(() => {
    setMentorshipStatus(isAlreadyRequested ? 'requested' : 'initial');
  }, [isAlreadyRequested]);


  const handleRequestMentorship = async () => {
    console.log('Requesting mentorship for mentor:', mentor);
    setIsLoading(true)
    try{
      const payload = {
        userId: 0,
        mentorId: mentor.id,
        userMentorStatusTypeId: 1
      };
      console.log('Mentorship request payload:', payload);
      const response = await addUserMentorRequest(payload).unwrap();
      // Add mentor ID to Redux
      dispatch(requestMentor(mentor.id));

      console.log('Mentorship request response:', response);
      // setMentorshipStatus('success');
    } catch (error) {
      console.error('Error requesting mentorship:', error);
    }finally{
    setShowRequestModal(true);
  setIsLoading(false)  
  }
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
const registerationDate=moment(mentor?.registerationDate).format('MMMM DD, YYYY')
  return (
    <View style={styles.container}>
            <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <GoBack />
      </View>

        {/* Profile Section */}
        <View style={styles.profileSection}>
          <Image   source={{ uri: mentor?.mentorPicture || mentor?.mentorPircture }} 
style={styles.profileImage} />

          <Text style={styles.name}>{mentor?.firstName} {mentor?.lastName}</Text>
          <Text style={styles.title}>{mentor?.profession}</Text>
          
          {/* Stats Row */}
          <View style={styles.horizontalDivider} />
          <View style={styles.statsContainer}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{registerationDate}</Text>
              <Text style={styles.statLabel}>Registration Date</Text>
            </View>
            
            <View style={styles.statDivider} />
            
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{mentor?.studentsCoached}</Text>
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
            {mentor?.aboutMember}
          </Text>
        </View>

        {mentorhipStatus === 'initial' && (
    <Button
        text={isLoading ? "Connect & Learn" : "Request Mentorship"}
        onPress={handleRequestMentorship}
        disable={isLoading  || isAlreadyRequested}
        loading={isLoading}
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
        style={{ backgroundColor: COLORS.secondary }}
        textStyle={styles.requestedButton}
    />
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