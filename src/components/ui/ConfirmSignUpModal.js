import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  Image,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Button from './Button';
import { useNavigation } from '@react-navigation/native';
const ConfirmSignUpModal = ({ visible, onClose, onConfirm, opportunity, signupLoading }) => {
  console.log('ConfirmSignUpModal rendered, visible:', visible); // Debug log
const navigation=useNavigation()

  const confirmButton=()=>{
//    navigation.navigate('Tabs', { screen: 'Home' });
 
  }
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
        presentationStyle="overFullScreen"

    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeButtonText}>×</Text>
          </TouchableOpacity>
          
          {/* Title */}
          <Text style={styles.modalTitle}>Confirm Sign-Up?</Text>
          
          {/* Description */}
          <Text style={styles.modalDescription}>
            Are you sure you want to sign up for the
          </Text>
          <Text style={styles.modalDescription}>
            {opportunity?.title} opportunity?
          </Text>
          
          <Text style={styles.modalSubDescription}>
            Your help will make a big difference!
          </Text>

          {/* Opportunity Preview */}
          {/* {opportunity && (
            <View style={styles.opportunityPreview}>
              <Image source={opportunity.image} style={styles.previewImage} />
              <View style={styles.previewDetails}>
                <Text style={styles.previewTitle} numberOfLines={2}>
                  {opportunity.title}
                </Text>
                <Text style={styles.previewDate}>{opportunity.date}</Text>
              </View>
            </View>
          )} */}

          {/* Confirm Button */}
      

          <Button 
        text="Yes, I'm In!"
        onPress={onConfirm}    
        loading={signupLoading}
        disabled={signupLoading}      
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: COLORS.white,
    borderRadius: Metrix.Radius,
    padding: Metrix.HorizontalSize(24),
    marginHorizontal: Metrix.HorizontalSize(20),
    width: '85%',
    maxWidth: Metrix.HorizontalSize(320),
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: Metrix.VerticalSize(16),
    right: Metrix.HorizontalSize(16),
    zIndex: 1,
    width: Metrix.HorizontalSize(30),
    height: Metrix.VerticalSize(30),
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: Metrix.FontLarge,
    color: COLORS.iconColor || '#999999',
    fontFamily: FONTS.GilroyRegular,
    lineHeight: Metrix.FontLarge,
  },
  modalTitle: {
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight:'700',
    color: COLORS.primaryText,
    textAlign: 'center',
    marginTop: Metrix.VerticalSize(12),
    marginBottom: Metrix.VerticalSize(16),
  },
  modalDescription: {
    fontSize: Metrix.FontSmall,
        fontWeight:'700',

    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
    textAlign: 'center',
    lineHeight: Metrix.VerticalSize(20),
  },
  modalSubDescription: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
        fontWeight:'700',

    color: COLORS.primaryText,
    textAlign: 'center',
    marginTop: Metrix.VerticalSize(15),
    marginBottom: Metrix.VerticalSize(20),
  },
  opportunityPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(24),
    paddingHorizontal: Metrix.HorizontalSize(8),
  },
  previewImage: {
    width: Metrix.HorizontalSize(60),
    height: Metrix.HorizontalSize(60),
    borderRadius: Metrix.LightRadius,
  },
  previewDetails: {
    flex: 1,
    marginLeft: Metrix.HorizontalSize(12),
  },
  previewTitle: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyMedium,
    color: COLORS.primaryText,
    lineHeight: Metrix.VerticalSize(16),
  },
  previewDate: {
    fontSize: Metrix.FontTiny,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.secondaryText,
    marginTop: Metrix.VerticalSize(4),
  },
  confirmButton: {
    backgroundColor: COLORS.accent || '#1EC6C8',
    paddingVertical: Metrix.VerticalSize(14),
    borderRadius: Metrix.Radius,
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.white,
  },
});

export default ConfirmSignUpModal;