import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Pressable,
  Modal
} from 'react-native';
import { COLORS, Metrix, FONTS } from '../constants';

const AddImageModal = ({ visible,openCamera, openGallery, setShowImagePicker }) => {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={() => setShowImagePicker(false)}
    >
      <Pressable
        style={styles.modalOverlay}
        onPress={() => setShowImagePicker(false)}
      >
        <Pressable style={styles.modalContainer}>
          <Text style={styles.title}>Select Image</Text>

          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => {
              openCamera();
              setShowImagePicker(false);
            }}
          >
            <Text style={styles.optionText}>📷 Camera</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.optionButton}
            onPress={() => {
              openGallery();
              setShowImagePicker(false);
            }}
          >
            <Text style={styles.optionText}>🖼 Gallery</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.optionButton, styles.cancelButton]}
            onPress={() => setShowImagePicker(false)}
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </Pressable>
      </Pressable>
    </Modal>
  );
};

export default AddImageModal;
const styles = StyleSheet.create({
    modalOverlay: {
      flex: 1,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      justifyContent: 'center',
      alignItems: 'center',
    },
  

  modalContainer: {
    width: '85%',
    backgroundColor: COLORS.white,
    borderRadius: Metrix.LightRadius,
    paddingVertical: Metrix.VerticalSize(25),
    paddingHorizontal: Metrix.HorizontalSize(16),
    elevation: 8,
  },

  title: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    textAlign: 'center',
    marginBottom: Metrix.VerticalSize(12),
  },

  optionButton: {
    paddingVertical: Metrix.VerticalSize(14),
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
  },

  optionText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primary,
  },

  cancelButton: {
    marginTop: Metrix.VerticalSize(6),
  },

  cancelText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.error,
  },
});
