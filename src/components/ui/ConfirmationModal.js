import React from 'react';
import { View, Text, TouchableOpacity, Modal, StyleSheet } from 'react-native';
import { COLORS, Metrix, FONTS } from '../../constants';
import Toast from 'react-native-toast-message';
import Button from './Button';
const ConfirmationModal = ({
  visible,
  onClose,
  onConfirm,
  title = "Confirm Action?",
  message,
  confirmText = "Yes",
  showCloseButton = true,
  confirmButtonColor = COLORS.accent,
  loading,
  disabled
}) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Close button */}
          {showCloseButton && (
            <TouchableOpacity 
              style={styles.closeButton}
              onPress={onClose}
            >
              <Text style={styles.closeButtonText}>×</Text>
            </TouchableOpacity>
          )}

          <Text style={styles.modalTitle}>{title}</Text>
          <View style={styles.divider}/>
          {message && (
            <Text style={styles.modalMessage}>{message}</Text>
          )}

              <Button text="Yes"
                style={styles.onConfirm}
              loading={loading}  disabled={loading}
            
              onPress={onConfirm} />
         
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
  modalContent: {
    backgroundColor: COLORS.white || '#FFFFFF',
    borderRadius: Metrix.LightRadius,
    padding: Metrix.HorizontalSize(20),
    width: Metrix.HorizontalSize(300),
    alignItems: 'center',
    position: 'relative',
  },
  closeButton: {
    position: 'absolute',
    top: Metrix.VerticalSize(15),
    right: Metrix.HorizontalSize(15),
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 24,
    color: COLORS.tertiaryText || '#666',
    fontWeight: 'bold',
  },
  modalTitle: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    fontWeight:'700',
    color: COLORS.primaryText,
    // marginTop: Metrix.VerticalSize(8),
    marginBottom: Metrix.VerticalSize(15),
    alignSelf: 'flex-start',
  },
  modalMessage: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.secondaryText,
    textAlign: 'center',
        fontWeight:'700',

    lineHeight: 22,
    marginVertical: Metrix.VerticalSize(25),
  },
  confirmButton: {
    backgroundColor: COLORS.primary,
    borderRadius: Metrix.Radius,
    paddingVertical: Metrix.VerticalSize(12),
    paddingHorizontal: Metrix.HorizontalSize(40),
    width: '100%',
    alignItems: 'center',
  },
  confirmButtonText: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.white,
  },
    divider: {
    borderBottomWidth: 1,
    width:'100%',
    borderBottomColor: COLORS.lineColor,
    paddingHorizontal:"57%"
    // marginVertical: Metrix.VerticalSize(15),
  },
   onConfirm: {
    // backgroundColor: COLORS.white,
    // borderRadius: 25,
    // alignSelf: 'flex-start',
    paddingHorizontal: Metrix.HorizontalSize(105),
    paddingVertical: Metrix.VerticalSize(10),
    marginBottom: 0,
        // backgroundColor: COLORS.accent,

  },
});

export default ConfirmationModal;