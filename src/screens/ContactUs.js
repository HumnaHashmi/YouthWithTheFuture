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
import GoBack from '../components/ui/GoBack';
import Toast from 'react-native-toast-message';
import { useNavigation } from '@react-navigation/native';
import { useAddContactUsMutation } from '../api/mainApi';
import { validateContactUs } from '../utils/validators';
import useForm from '../hooks/useForm';
import { useSelector } from 'react-redux';
const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  textAlignVertical = 'center',
  isPhone = false,
  error
}) => (
  <View style={styles.inputContainer}>
    {label && <Text style={styles.inputLabel}>{label}</Text>}
    <View
      style={[
        styles.inputWrapper,
        multiline && styles.messageWrapper,
        multiline && styles.multilineWrapper
      ]}
    >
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

const ContactUs = () => {
  const navigation = useNavigation();
  const {user}=useSelector(state=>state.auth)
  console.log(user)

  const [addContactUs,{isLoading}]=useAddContactUsMutation();

const { values, handleChange, handleSubmit, errors, setErrors } = useForm(
    {
      firstName: user?.firstName || '',
      lastName: user?.lastName ||'',
      email: user?.email || '',
      phone: user?.phonenumber ||'',
      subject: '',
      message: '',
    },
    validateContactUs,
    async () => {
      try {
        const payload = {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          phoneNumber: values.phone,
          subject: values.subject,
          message: values.message,
        };

        const res = await addContactUs(payload).unwrap();
        navigation.navigate('MainStack', {
          screen: 'Tabs',
          params: { screen: 'Home' },
        });

        Toast.show({
          type: 'success',
          text1: 'Form Submitted',
          text2: 'Thank you for contacting us!',
          position: 'bottom',
        });
      } catch (error) {
        Toast.show({
          type: 'error',
          text1: 'Submission Failed',
          text2: 'Please try again later.',
          position: 'bottom',
        });
      }
    }
  );


  const formatPhoneNumber = (value) => {
    if (!value) return value;
    const phoneNumber = value.replace(/[^\d]/g, '');
    const limitedPhoneNumber = phoneNumber.slice(0, 11);

    if (limitedPhoneNumber.length <= 3) {
      return limitedPhoneNumber;
    } else if (limitedPhoneNumber.length <= 6) {
      return `${limitedPhoneNumber.slice(0, 3)}-${limitedPhoneNumber.slice(3)}`;
    } else if (limitedPhoneNumber.length <= 10) {
      return `${limitedPhoneNumber.slice(0, 3)}-${limitedPhoneNumber.slice(
        3,
        6
      )}-${limitedPhoneNumber.slice(6)}`;
    } else {
      return `${limitedPhoneNumber.slice(0, 1)}-${limitedPhoneNumber.slice(
        1,
        4
      )}-${limitedPhoneNumber.slice(4, 7)}-${limitedPhoneNumber.slice(7)}`;
    }
  };

  return (
    <View style={styles.container}>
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
               error={errors.lastName}/>

            </View>
          </View>

          <InputField
            label="Email Address"
            placeholder="adrian.john@gmail.com"
            value={values.email}
            onChangeText={(text) => handleChange('email', text)}
             error={errors.email}
            keyboardType="email-address"
          />

          <InputField
            label="Phone Number"
            placeholder="111-222-333-4444"
            value={values.phone}
            onChangeText={(text) => handleChange('phone', formatPhoneNumber(text))}
             error={errors.phone}
            keyboardType="phone-pad"
          />

          <InputField
            label="Subject"
            placeholder="Feedback about app"
            value={values.subject}
            onChangeText={(text) => handleChange('subject', text)}
            error={errors.subject}

          />

          <InputField
            label="Message"
            placeholder="I really like the new update!"
            value={values.message}
            onChangeText={(text) => handleChange('message', text)}
            multiline={true}
            numberOfLines={4}
            textAlignVertical="top"
            error={errors.message}

          />

          <Button text="Submit" 
          loading={isLoading}
          disabled={isLoading}
          onPress={handleSubmit} />
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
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
  form: { flex: 1 },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Metrix.VerticalSize(10),
  },
  nameField: { flex: 0.48 },
  inputContainer: { marginBottom: Metrix.VerticalSize(20) },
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
  messageWrapper: { borderRadius: Metrix.LightRadius, alignItems: 'flex-start' },
  multilineWrapper: { alignItems: 'flex-start' },
  input: {
    flex: 1,
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  multilineInput: { minHeight: Metrix.VerticalSize(80) },
    errorText: {
  color: 'red',
  fontSize: Metrix.FontExtraSmall,
  marginTop: 4,
  marginLeft: Metrix.HorizontalSize(9),
},
});

export default ContactUs;
