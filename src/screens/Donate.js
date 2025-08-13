import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native'
import React from 'react'
import { FONTS, COLORS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';
import Button from '../components/ui/Button';
import { useNavigation } from '@react-navigation/native';
import ChooseGift from './ChooseGift';
const Donate = () => {

    const navigation =useNavigation()
  const handleDonate = () => {
    // Handle donate button press
    console.log('Donate pressed');
    navigation.navigate(ChooseGift)
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <GoBack />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Main Title */}
        <Text style={styles.mainTitle}>Your gift changes lives!</Text>
        
        {/* Description */}
        <Text style={styles.description}>
          All donations are used to further the mission of YWAF, 
          host workshops and seminars, and assist young 
          adults with practical educational needs.
        </Text>

        {/* Donate Button */}
        <Button
          text="Donate!"
          onPress={handleDonate}
          style={styles.donateButton}
          textStyle={styles.donateButtonText}
        />

        {/* Give Online Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Give Online</Text>
          <Text style={styles.sectionText}>
            We used QGive as our platform for secure, online 
            credit card or ACH/direct-deposit donations. You 
            can give using the form right here!
          </Text>
        </View>

        {/* Mail A Check Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Mail A Check</Text>
          <Text style={styles.sectionText}>
            If you'd prefer to mail a check, please make your 
            check payable to Youth With A Future.
          </Text>
          <Text style={styles.sectionSubText}>Our mailing address is:</Text>
          
          <View style={styles.addressContainer}>
            <Text style={styles.addressText}>Transformational Leadership Forum</Text>
            <Text style={styles.addressText}>P.O. Box 4665</Text>
            <Text style={styles.addressText}>Greenwood Village, CO 80155</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingTop: Metrix.VerticalSize(5),
  },
  content: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  mainTitle: {
    fontSize: Metrix.FontLarge || 24,
    fontFamily: FONTS.GilroyBold || 'System',
    fontWeight: '700',
    color: COLORS.primaryText || '#1A1A1A',
    marginTop: Metrix.VerticalSize(20),
    marginBottom: Metrix.VerticalSize(15),
    lineHeight: Metrix.VerticalSize(30),
  },
  description: {
    fontSize: Metrix.FontSmall || 14,
    fontFamily: FONTS.GilroyRegular || 'System',
    color: COLORS.tertiaryText || '#666666',
    lineHeight: Metrix.VerticalSize(22),
    marginBottom: Metrix.VerticalSize(30),
  },
  donateButton: {
    backgroundColor: '#20B2AA',
    paddingVertical: Metrix.VerticalSize(16),
    borderRadius: Metrix.HorizontalSize(25),
    marginBottom: Metrix.VerticalSize(40),
    shadowColor: '#20B2AA',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4.65,
    elevation: 8,
  },
  donateButtonText: {
    fontSize: Metrix.FontMedium || 16,
    fontFamily: FONTS.GilroyBold || 'System',
    fontWeight: '700',
    color: '#FFFFFF',
  },
  section: {
    marginBottom: Metrix.VerticalSize(35),
  },
  sectionTitle: {
    fontSize: Metrix.FontMedium || 18,
    fontFamily: FONTS.GilroyBold || 'System',
    fontWeight: '600',
    color: COLORS.primaryText || '#1A1A1A',
    marginBottom: Metrix.VerticalSize(12),
  },
  sectionText: {
    fontSize: Metrix.FontSmall || 14,
    fontFamily: FONTS.GilroyRegular || 'System',
    color: COLORS.tertiaryText || '#666666',
    lineHeight: Metrix.VerticalSize(22),
    marginBottom: Metrix.VerticalSize(8),
  },
  sectionSubText: {
    fontSize: Metrix.FontSmall || 14,
    fontFamily: FONTS.GilroyRegular || 'System',
    color: COLORS.tertiaryText || '#666666',
    lineHeight: Metrix.VerticalSize(22),
    marginBottom: Metrix.VerticalSize(12),
  },
  addressContainer: {
    paddingLeft: Metrix.HorizontalSize(10),
  },
  addressText: {
    fontSize: Metrix.FontSmall || 14,
    fontFamily: FONTS.GilroyRegular || 'System',
    color: COLORS.tertiaryText || '#666666',
    lineHeight: Metrix.VerticalSize(20),
    marginBottom: Metrix.VerticalSize(2),
  },
});

export default Donate;