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
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import Button from '../components/ui/Button';
import useForm from '../hooks/useForm';
import { validateContactUs } from '../utils/validators';
import GoBack from '../components/ui/GoBack';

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
    inputStyle,
  isPhone = false
  }) => (
    <View style={styles.inputContainer}>
      {label && <Text style={styles.inputLabel}>{label}</Text>}
     <View style={[
      styles.inputWrapper, 
      multiline && styles.messageWrapper,
      multiline && styles.multilineWrapper
    ]}>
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
                  maxLength={isPhone ? 13 : undefined}

        />
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );

const ContactUs = ({ navigation }) => {
  const initialValues = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  };

  const handleSubmit = () => {
    // Handle contact form submission
    Alert.alert('Success', 'Your message has been sent successfully!', [
      { text: 'OK', onPress: () => navigation?.goBack() }
    ]);
  };

  const { values, handleChange, handleSubmit: submitForm, errors } = useForm(
    initialValues,
    validateContactUs,
    handleSubmit
  );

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
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header */}
      <View style={styles.header}>
        <GoBack />
              <Text style={styles.title}>Contact Us</Text>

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
                placeholder="Smith"
                value={values.lastName}
                onChangeText={(text) => handleChange('lastName', text)}
                error={errors.lastName}
              />
            </View>
          </View>

          {/* Email */}
          <InputField
            label="Email Address"
            placeholder="adrian.john@gmail.com"
            value={values.email}
            onChangeText={(text) => handleChange('email', text)}
            error={errors.email}
            keyboardType="email-address"
          />

          {/* Phone */}
          <InputField
            label="Phone Number"
            placeholder="111-222-333-4444"
            value={values.phone}
  onChangeText={(text) => handleChange('phone', formatPhoneNumber(text))} // ✅ Correct
            error={errors.phone}
            keyboardType="phone-pad"
          />

          {/* Subject */}
          <InputField
            label="Subject"
            placeholder="Your Subject"
            value={values.subject}
            onChangeText={(text) => handleChange('subject', text)}
            error={errors.subject}
          />

          {/* Message */}
          <InputField
            label="Message"
            placeholder="Your message here"
            inputStyle={{ borderRadius: Metrix.LightRadius }} 
            value={values.message}
            onChangeText={(text) => handleChange('message', text)}
            error={errors.message}
            multiline={true}
            numberOfLines={4}
            textAlignVertical="top"
          />

          <Button
            text="Submit"
            onPress={submitForm}
          />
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
  header: {
    marginTop: Metrix.VerticalSize(5),
    marginBottom: Metrix.VerticalSize(40),
  },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.primaryText,
    textAlign: 'left',
    marginBottom: Metrix.VerticalSize(5),
  },
  form: {
    flex: 1,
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
    fontSize: Metrix.FontExtraSmall,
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
   messageWrapper: {
    borderRadius: Metrix.LightRadius, // smaller radius for message
    // paddingVertical: Metrix.VerticalSize(15),
    alignItems: 'flex-start',
  },
  multilineWrapper: {
    alignItems: 'flex-start',
    // paddingVertical: Metrix.VerticalSize(15),
  },
  inputError: {
    borderColor: COLORS.error,
  },
  input: {
    flex: 1,
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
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
});

export default ContactUs;