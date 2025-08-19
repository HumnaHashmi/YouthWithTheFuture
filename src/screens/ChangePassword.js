import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import Button from '../components/ui/Button';
import GoBack from '../components/ui/GoBack';

const ChangePassword = ({ navigation }) => {
  const [password, setPassword] = useState('');

  const handleChangePassword = () => {
    // ✅ Directly navigate without validation for now
    navigation.navigate('UpdatePassword');
  };

  const InputField = ({ 
    label,
    placeholder, 
    value, 
    onChangeText, 
    keyboardType = 'default'
  }) => (
    <View style={styles.inputContainer}>
      {label && <Text style={styles.inputLabel}>{label}</Text>}
      <View style={styles.inputWrapper}>
        <TextInput
          style={styles.input}
          placeholder={placeholder}
          placeholderTextColor={COLORS.subText}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize="none"
          secureTextEntry // since it's password
        />
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <GoBack />

        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Change Password</Text>
          <Text style={styles.description}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <InputField
            label="Current Password"
            placeholder="Enter your password"
            value={password}
            onChangeText={setPassword}
          />

          {/* Next Button */}
          <View style={styles.buttonContainer}>
            <Button 
              text="Next"
              onPress={handleChangePassword}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: Metrix.VerticalSize(20),
  },
  content: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  header: {
    marginBottom: Metrix.VerticalSize(40),
  },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontWeight:'700',
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(15),
  },
  description: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    lineHeight: Metrix.VerticalSize(24),
  },
  form: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: Metrix.VerticalSize(12),
  },
  inputLabel: {
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroySemiBold,
    fontWeight: '700',
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(8),
  },
  inputWrapper: {
    backgroundColor: COLORS.white,
    borderRadius: Metrix.Radius,
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(10),
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  input: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  buttonContainer: {
    marginTop: Metrix.VerticalSize(20),
  },
});

export default ChangePassword;
