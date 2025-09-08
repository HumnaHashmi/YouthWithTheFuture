import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Alert,
  Image,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import Button from '../components/ui/Button';
import useForm from '../hooks/useForm';
import { validateProfile } from '../utils/validators';
import Header from '../components/ui/Header';
import AntDesign from 'react-native-vector-icons/AntDesign'
import { Dropdown } from 'react-native-element-dropdown';
import Toast from 'react-native-toast-message';

const InputField = ({ 
  label,
  placeholder, 
  value, 
  onChangeText, 
  error, 
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  textAlignVertical = 'center',
  isDropdown = false,
  data = [],
  isPhone = false
}) => (
  <View style={styles.inputContainer}>
    {label && <Text style={styles.inputLabel}>{label}</Text>}

    {isDropdown ? (
      <Dropdown
        style={[styles.inputWrapper, error && styles.inputError ,{
    paddingVertical: Metrix.VerticalSize(18)}]}
        placeholder={placeholder}
        data={data}
        labelField="label"
        valueField="value"
        value={value}
        onChange={item => onChangeText(item.label)} 
        placeholderStyle={{ color: COLORS.subText }}
        selectedTextStyle={{ color: COLORS.primaryText }}
        iconColor={COLORS.gray}
      />
    ) : (
      <View style={[
        styles.inputWrapper, 
        error && styles.inputError, 
        multiline && styles.multilineWrapper
      ]}>
        <TextInput
          style={[styles.input, { color: COLORS.primaryText }]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.subText}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize="none"
          multiline={multiline}
          numberOfLines={numberOfLines}
          textAlignVertical={textAlignVertical}
          maxLength={isPhone ? 13 : undefined}
        />
      </View>
     )} 

    {error && <Text style={styles.errorText}>{error}</Text>}
  </View>
);


const Profile = ({ navigation }) => {
const initialValues = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  country: '',
  city: '',
  state: '',
};

const countryData=['United States','Canada','UK','India','Australia'].map(item=>({label:item,value:item}))

  const handleSubmit = () => {
    // Ha+ndle profile form submission
   Toast.show({
      type: 'success',
      text1: 'Profile Updated',
      text2: 'Your profile has been updated successfully!',
    });
  };

  const { values, handleChange, handleSubmit: submitForm, errors } = useForm(
    initialValues,
    validateProfile,
    handleSubmit
  );

// Inside Profile.js



  const formatPhoneNumber = (value) => {
    if (!value) return value;

    // Remove all non-digits
    const phoneNumber = value.replace(/[^\d]/g, '');

    // Limit to 11 digits (1 + 10 digit US number)
    const limitedPhoneNumber = phoneNumber.slice(0, 11);

    // Format as xxx-xxx-xxxx
    if (limitedPhoneNumber.length <= 3) {
      return limitedPhoneNumber;
    } else if (limitedPhoneNumber.length <= 6) {
      return `${limitedPhoneNumber.slice(0, 3)}-${limitedPhoneNumber.slice(3)}`;
    } else if (limitedPhoneNumber.length <= 10) {
      return `${limitedPhoneNumber.slice(0, 3)}-${limitedPhoneNumber.slice(3, 6)}-${limitedPhoneNumber.slice(6)}`;
    } else {
      // Handle 11 digit numbers (with country code 1)
      return `${limitedPhoneNumber.slice(0, 1)}-${limitedPhoneNumber.slice(1, 4)}-${limitedPhoneNumber.slice(4, 7)}-${limitedPhoneNumber.slice(7)}`;
    }
  };


  return (
    <SafeAreaView style={styles.container}>
        <ScrollView 
              // contentContainerStyle={styles.scrollContent}
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
            >
      <Header />
      
    
        {/* Profile Header */}
        <View style={{ marginTop: -Metrix.VerticalSize(15) }}>

        <View style={styles.profileHeader}>
          <View style={styles.profileImageContainer}>
          <Image 
          source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face' }}
          style={styles.profileImage}
        />
          </View>
          <Text style={styles.profileName}>Adrian John</Text>
          <Text style={styles.profileEmail}>adrian.john@gmail.com</Text>
        </View>
</View>
        {/* Form */}
        <View style={styles.form}>
          {/* Name Fields Row */}
          <View style={styles.nameRow}>
            <View style={styles.nameField}>
              <InputField
                label="First Name"
                placeholder="Adrian"
                value={values.firstName}
                onChangeText={(text) => handleChange('firstName', text)}
                error={errors.firstName}
              />
            </View>
            <View style={styles.nameField}>
              <InputField
                label="Last Name"
                placeholder="John"
                value={values.lastName}
                onChangeText={(text) => handleChange('lastName', text)}
                error={errors.lastName}
              />
            </View>
          </View>

          {/* Phone */}
          <InputField
            label="Phone Number"
            placeholder="111-222-333-4444"
            value={values.phone}
  onChangeText={(text) => handleChange('phone', formatPhoneNumber(text))} // ✅ Correct
            error={errors.phone}
            keyboardType="phone-pad"
          />

          {/* Country */}
          <InputField
            label="Country"
            placeholder="United States"
            value={values.country}
            onChangeText={(text) => handleChange('country', text)}
            error={errors.country}
            isDropdown={true}
            data={countryData}
          />

          {/* City and State Row */}
          <View style={styles.nameRow}>
            <View style={styles.nameField}>
              <InputField
                label="City"
                placeholder="New York City"
                value={values.city}
                onChangeText={(text) => handleChange('city', text)}
                error={errors.city}
              />
            </View>
            <View style={styles.nameField}>
              <InputField
                label="State"
                placeholder="New York"
                value={values.state}
                onChangeText={(text) => handleChange('state', text)}
                error={errors.state}
              />
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              text="Save Changes"
              onPress={handleSubmit}
            />
            
            <TouchableOpacity style={styles.changePasswordButton}>
              <Text style={styles.changePasswordText} onPress={()=>navigation.navigate('ChangePassword')}>Change Password</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom:Metrix.VerticalSize(20)
  },
  profileImageContainer: {
    marginBottom: Metrix.VerticalSize(10),
  },
  profileImage: {
    width: Metrix.HorizontalSize(80),
    height: Metrix.HorizontalSize(80),
    borderRadius: Metrix.HorizontalSize(40),
    backgroundColor: COLORS.lightGray || '#E5E5E5',
  },
  profileName: {
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.primaryText,
    // marginBottom: Metrix.VerticalSize(4),
  },
  profileEmail: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  form: {
    flex: 1,
    paddingHorizontal:Metrix.HorizontalSize(20)
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    // marginBottom: Metrix.VerticalSize(10),
  },
  nameField: {
    flex: 0.48,
  },
    inputContainer: {
    marginBottom: Metrix.VerticalSize(15),
  },
  inputLabel: {
    fontSize: Metrix.FontExtraSmall, 
    marginLeft:Metrix.HorizontalSize(15),
    fontWeight: '700',
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(8),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: Metrix.Radius,
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(9),
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  multilineWrapper: {
    alignItems: 'flex-start',
    paddingVertical: Metrix.VerticalSize(15),
  },
  inputError: {
    borderColor: COLORS.error,
  },
  input: {
    flex: 1,
    fontSize: Metrix.FontSmall,
    // fontFamily: FONTS.GilroyRegular,
    color:'red',
  },
  multilineInput: {
    minHeight: Metrix.VerticalSize(80),
  },
  errorText: {
    color: COLORS.error,
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    marginTop: Metrix.VerticalSize(5),
    marginLeft: Metrix.HorizontalSize(5),
  },
  dropdownIcon: {
    marginLeft: Metrix.HorizontalSize(8),
  },
  dropdownArrow: {
    fontSize: 12,
    color: COLORS.subText || '#666666',
  },

  buttonContainer: {
    marginTop: Metrix.VerticalSize(20),
  },
  changePasswordButton: {
    alignItems: 'center',
    marginTop: Metrix.VerticalSize(5),
    marginBottom: Metrix.VerticalSize(30),
  },
  changePasswordText: {
    fontSize: Metrix.FontRegular,
    textDecorationLine:"underline",
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primary ,
  },
});

export default Profile;