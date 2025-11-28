//components/ui/RequestModal.js
import React from 'react';
import {
  Modal,
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { FONTS, COLORS, Metrix } from '../../constants';
import Button from './Button';
import dataSearch from '../../Assets/images/DataSearch.png';
const RequestModal = ({ visible, onClose, onBackToHome }) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Text style={styles.closeText}>×</Text>
          </TouchableOpacity>

          {/* Illustration */}
          <View style={styles.illustrationContainer}>
            <Image
              source={dataSearch} // Add your illustration image
              style={styles.illustration}
              resizeMode="contain"
            />
          </View>

          {/* Content */}
          <View style={styles.content}>
            <Text style={styles.title}>
              Our team is reviewing your {'\n'} request and will notify you {'\n'} once it is approved.
            </Text>
            <Text style={styles.description}>
            Please sit tight while we look over your request. We aim to respond as quickly as possible and appreciate your patience.
            </Text>
          </View>

          {/* Buttons */}
          <View style={styles.buttonContainer}>
            <Button
              text="Back To Home"
              onPress={onBackToHome}
            //   style={styles.backButton}
            //   textStyle={styles.backButtonText}
            />
           
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  modalContainer: {
    backgroundColor: COLORS.white,
    borderRadius: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(30),
    paddingHorizontal: Metrix.HorizontalSize(25),
    width: '100%',
    maxWidth: Metrix.HorizontalSize(350),
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    right: Metrix.HorizontalSize(20),
    top: Metrix.VerticalSize(20),
    width: Metrix.HorizontalSize(30),
    height: Metrix.HorizontalSize(30),
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  closeText: {
    fontSize: Metrix.FontExtraLarge,
    color: COLORS.tertiaryText,
    fontWeight: '300',
  },
  illustrationContainer: {
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(25),
    marginTop: Metrix.VerticalSize(10),
  },
  illustration: {
    width: Metrix.HorizontalSize(180),
    height: Metrix.VerticalSize(120),
  },
  content: {
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(30),
  },
  title: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.primaryText,
    textAlign: 'center',
    marginBottom: Metrix.VerticalSize(15),
    lineHeight: Metrix.VerticalSize(24),
  },
  description: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    textAlign: 'center',
    lineHeight: Metrix.VerticalSize(20),
    paddingHorizontal: Metrix.HorizontalSize(10),
  },
  buttonContainer: {
    gap: Metrix.VerticalSize(12),
  },
  backButton: {
    backgroundColor: COLORS.lightGray || '#F5F5F5',
    paddingVertical: Metrix.VerticalSize(15),
    borderRadius: Metrix.Radius,
  },
  backButtonText: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
  },
  connectButton: {
    backgroundColor: COLORS.primary,
    paddingVertical: Metrix.VerticalSize(15),
    borderRadius: Metrix.Radius,
  },
  connectButtonText: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.white,
  },
});

export default RequestModal;