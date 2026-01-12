// ReservedModal.js
import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  Modal, 
  Image,
} from 'react-native';
import { Linking, Alert } from "react-native";
import moment from 'moment';

import { COLORS, FONTS, Metrix } from '../../constants';
import Icon from 'react-native-vector-icons/Ionicons';
import check from '../../Assets/images/check.png';
import Button from './Button';
import calendar from '../../Assets/images/calendar.png'
const ReservedModal = ({ 
  visible, 
  onClose,
  event,
  addToCalendar
}) => {


  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalBackground}>
        <View style={styles.modalContainer}>
          {/* Close Button */}
          <TouchableOpacity style={styles.closeButton} onPress={onClose}>
            <Icon name="close" size={20} color={COLORS.closeIcon} />
          </TouchableOpacity>

          {/* Avatar/Profile Icon */}

          {/* Success Checkmark */}
          <View style={styles.checkmarkContainer}>
            <Image source={check} style={styles.checkImage} />
          </View>

          {/* Congratulations Text */}
          <Text style={styles.congratulationsText}>
            Congratulations!{'\n'}
            <Text style={styles.reservedText}>Your Seat is Reserved</Text>
          </Text>

          {/* Description Text */}
          <Text style={styles.descriptionText}>
            Your reservation is confirmed. Please remember to add the event to
            your calendar so you don’t miss it.
          </Text>

          {/* Add to Calendar Button */}

          <Button
            text="Add to Calendar"
            onPress={addToCalendar}
            image={calendar}
            style={styles.calendarButton}

            // textStyle={styles.readButtonText}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalBackground: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: Metrix.HorizontalSize(320),
    backgroundColor: COLORS.white,
    borderRadius: Metrix.LightRadius,
    paddingVertical: Metrix.VerticalSize(30),
    paddingHorizontal: Metrix.HorizontalSize(24),
    alignItems: 'center',
    shadowColor: COLORS.gray,
    shadowOffset: {
      width: 0,
      height: Metrix.VerticalSize(4),
    },
    shadowOpacity: 0.25,
    shadowRadius: Metrix.VerticalSize(12),
    elevation: 8,
  },
  closeButton: {
    position: 'absolute',
    top: Metrix.VerticalSize(16),
    right: Metrix.HorizontalSize(16),
    width: Metrix.HorizontalSize(32),
    height: Metrix.VerticalSize(32),
    borderRadius: Metrix.VerticalSize(16),
    // backgroundColor: COLORS.lightBackground,
    justifyContent: 'center',
    alignItems: 'center',
  },
 
  checkmarkContainer: {
   marginVertical:Metrix.VerticalSize(23)
  },

  congratulationsText: {
    fontSize: Metrix.FontLarge,
    fontWeight:"700",
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    textAlign: 'center',
    marginBottom: Metrix.VerticalSize(12),
    lineHeight: Metrix.VerticalSize(28),
  },
  reservedText: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primaryText,
  },
  descriptionText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    textAlign: 'center',
    lineHeight: Metrix.VerticalSize(20),
    marginBottom: Metrix.VerticalSize(28),
    paddingHorizontal: Metrix.HorizontalSize(8),
  },
  calendarButton: {
    
    paddingHorizontal: Metrix.HorizontalSize(70),
   paddingVertical: Metrix.VerticalSize(10)
  },
 
});

export default ReservedModal;