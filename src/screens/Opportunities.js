import React, { use, useEffect, useState } from 'react';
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
import { ActivityIndicator } from 'react-native';
import moment from 'moment';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { useGetOpportunityPageListMutation,useAddOpportunityUserSignUpMutation,useGetOpportunityUserPageListMutation } from '../api/mainApi';

const Opportunities = () => {
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [signedUpOpportunities, setSignedUpOpportunities] = useState(new Set());
  const [loading,setLoading]=useState(false)
  const [getOpportunity, { data: opportunityData, isLoading: loadingOpportunity, error: opportunityError }] =useGetOpportunityPageListMutation();
  const [getUserOpportunity, {data:getUserOpportunityData}]=useGetOpportunityUserPageListMutation();
  const [AddOpportunitySignUp,{data:signUpResponse,isLoading:signupLoading}]=useAddOpportunityUserSignUpMutation();

useEffect(() => {
  const fetchOpportunities = async () => {
    try {
      setLoading(true);
      const payload = {
        pageNumber: 1,
        pageSize: 10,
        recordCount: 0,
        searchTerm: "",
        bookTypeId: 0,
        eventTypeId: 0,
        filterTypeId: 0,
        storyTypeId: 0
      };

      await getOpportunity(payload).unwrap();
      await getUserOpportunity(payload).unwrap();

    } catch (error) {
      console.error("Error fetching opportunities:", error);
    } finally {
      setLoading(false); 
    }
  };

  fetchOpportunities();
}, []);


  useEffect(()=>{
    if(getUserOpportunityData){
      const ids= getUserOpportunityData?.data?.list.map((item)=>item.id);
      setSignedUpOpportunities(new Set(ids))
    }

  },[getUserOpportunityData])
  const opportunity=opportunityData?.data?.list || []
  console.log(opportunity,"opportunity")
  const userOpportunity=getUserOpportunityData?.data?.list || []
  const navigation=useNavigation()


 const handleSignUp = (opportunity) => {
  console.log("Sign Up pressed for:", opportunity);
  setSelectedOpportunity(opportunity);
  setShowConfirmModal(true);
  console.log("Modal should be visible now!");
};


const handleConfirmSignUp = async () => {
  if (!selectedOpportunity) return;

  try {
    const payload = {
      userId: 0, 
      opportunityId: selectedOpportunity.id
    };

    console.log("SIGNUP PAYLOAD:", payload);

    const result = await AddOpportunitySignUp(payload).unwrap();

    console.log("SIGNUP RESULT:", result);

    // Mark as signed up
    setSignedUpOpportunities(prev => new Set([...prev, selectedOpportunity.id]));

    setShowConfirmModal(false);
    setShowSuccessModal(true);

  } catch (error) {
    console.log("SIGNUP ERROR:", error);
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: 'Unable to sign up for opportunity.',
    });
  }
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
if (loading) {
  return (
    <View style={{
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: COLORS.white
    }}>
      <ActivityIndicator size="large" color={COLORS.primary} />
    </View>
  );
}

const renderOpportunity = (item) => {
  const isSignedUp = signedUpOpportunities.has(item.id);
  const formattedDate=moment(item?.date).format('MMMM DD, YYYY')
 return (
   <View key={item.id} style={styles.opportunityContainer}>
<Image 
  source={
   item?.opportunityPicture ? (
    { uri: item.opportunityPicture }
   ) : (
    require('../Assets/images/dummy.png')
   )
  }
  style={styles.opportunityImage}
/>
    <View style={styles.opportunityDetails}>
      <Text style={styles.opportunityTitle}>{item?.descripition}</Text>
      <Text style={styles.opportunityDate}>{formattedDate}</Text>

     <View style={{ marginTop: Metrix.VerticalSize(6) }}>
  {isSignedUp ? (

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
  style={styles.alreadySignedUpButton} 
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
 )
};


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

      {opportunity.map(renderOpportunity)}
    </ScrollView>

    <ConfirmSignUpModal
      visible={showConfirmModal}
      onClose={handleCloseModals}
      onConfirm={handleConfirmSignUp}
      signupLoading={signupLoading}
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