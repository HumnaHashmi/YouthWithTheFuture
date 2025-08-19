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

const Profile = ({ navigation }) => {
  const initialValues = {
    firstName: 'Adrian',
    lastName: 'John',
    email: 'adrian.john@gmail.com',
    phone: '11-222-333-4444',
    country: 'United States',
    city: 'New York City',
    state: 'New York',
  };

  const handleSubmit = () => {
    // Handle profile form submission
    Alert.alert('Success', 'Your profile has been updated successfully!', [
      { text: 'OK', onPress: () => navigation?.goBack() }
    ]);
  };

  const { values, handleChange, handleSubmit: submitForm, errors } = useForm(
    initialValues,
    validateProfile,
    handleSubmit
  );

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
    isDropdown = false
  }) => (
    <View style={styles.inputContainer}>
      {label && <Text style={styles.inputLabel}>{label}</Text>}
      <View style={[styles.inputWrapper, error && styles.inputError, multiline && styles.multilineWrapper]}>
        <TextInput
          style={[styles.input, multiline && styles.multilineInput]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.subText}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize="none"
          multiline={multiline}
          numberOfLines={numberOfLines}
          textAlignVertical={textAlignVertical}
          editable={!isDropdown}
        />
        {isDropdown && (
          <TouchableOpacity style={styles.dropdownIcon}>
            <Text style={styles.dropdownArrow}>▼</Text>
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Header />
      
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={false}
      >
        {/* Profile Header */}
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
            placeholder="11-222-333-4444"
            value={values.phone}
            onChangeText={(text) => handleChange('phone', text)}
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
              onPress={submitForm}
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
  },
  profileImageContainer: {
    marginBottom: Metrix.VerticalSize(16),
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
    marginBottom: Metrix.VerticalSize(4),
  },
  profileEmail: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  form: {
    flex: 1,
    paddingBottom: Metrix.VerticalSize(30),
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Metrix.VerticalSize(10),
  },
  nameField: {
    flex: 0.48,
  },
  inputContainer: {
    marginBottom: Metrix.VerticalSize(20),
  },
  inputLabel: {
    fontSize: Metrix.FontSmall,
    fontWeight: '700',
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(8),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: Metrix.Radius || 8,
    paddingHorizontal: Metrix.HorizontalSize(16),
    paddingVertical: Metrix.VerticalSize(14),
    borderWidth: 1,
    borderColor: '#E8E8E8',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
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
    fontSize: Metrix.FontSmall || 14,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
    paddingVertical: 0,
  },
  multilineInput: {
    minHeight: Metrix.VerticalSize(80),
  },
  dropdownIcon: {
    marginLeft: Metrix.HorizontalSize(8),
  },
  dropdownArrow: {
    fontSize: 12,
    color: COLORS.subText || '#666666',
  },
  errorText: {
    color: COLORS.error,
    fontSize: Metrix.FontSmall || 12,
    fontFamily: FONTS.GilroyRegular,
    marginTop: Metrix.VerticalSize(5),
    marginLeft: Metrix.HorizontalSize(5),
  },
  buttonContainer: {
    marginTop: Metrix.VerticalSize(30),
  },
  changePasswordButton: {
    alignItems: 'center',
    // marginTop: Metrix.VerticalSize(16),
  },
  changePasswordText: {
    fontSize: Metrix.FontMedium,
    textDecorationLine:"underline",
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primary ,
  },
});

export default Profile;