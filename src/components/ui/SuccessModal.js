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
import check from '../../Assets/images/check.png'
const SuccessModal = ({ visible, onClose, onBackToHome, opportunity }) => {
  console.log('SuccessModal rendered, visible:', visible); // Debug log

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
          
          {/* Success Icon */}
          <View style={styles.successIcon}>
           <Image 
           source={check}
            resizeMethod='cover'
            style={styles.image}
           />
          </View>
          
          {/* Success Messages */}
          <Text style={styles.successTitle}>You've successfully signed up.</Text>
          <Text style={styles.successSubtitle}>Thanks for Joining!</Text>
          
          {/* Description */}
          <Text style={styles.successDescription}>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna.
          </Text>

          


          <Button 
            text="Back To Home"
            onPress={onBackToHome}
            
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
  successIcon: {
    // width: Metrix.HorizontalSize(100),
    // height: Metrix.HorizontalSize(64),
    // borderRadius: Metrix.HorizontalSize(32),
    // backgroundColor: COLORS.success || '#5BCF13',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: Metrix.VerticalSize(24),
    marginBottom: Metrix.VerticalSize(16),
  },
  checkMark: {
    fontSize: Metrix.FontLarge,
    color: COLORS.white,
    fontFamily: FONTS.GilroyBold,
    lineHeight: Metrix.FontLarge,
  },
  successTitle: {
    fontSize: Metrix.FontMedium,
    fontWeight:'700',
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    textAlign: 'center',
    marginBottom: Metrix.VerticalSize(4),
  },
  successSubtitle: {
    fontSize: Metrix.FontMedium,
        fontWeight:'700',
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    textAlign: 'center',
    marginBottom: Metrix.VerticalSize(16),
  },
  successDescription: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
    textAlign: 'center',
    lineHeight: Metrix.VerticalSize(20),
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
  backButton: {
    backgroundColor: COLORS.accent || '#1EC6C8',
    paddingVertical: Metrix.VerticalSize(14),
    borderRadius: Metrix.Radius,
    alignItems: 'center',
  },
  backButtonText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.white,
  },
});

export default SuccessModal;