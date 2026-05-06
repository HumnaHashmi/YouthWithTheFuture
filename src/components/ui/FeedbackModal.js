import React, { useState, useEffect} from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Modal, 
  StyleSheet, 
  TextInput, 
  ScrollView,
} from 'react-native';
import { COLORS, Metrix, FONTS } from '../../constants';
import Button from './Button';
import Ionicons from 'react-native-vector-icons/Ionicons'
import Icon from 'react-native-vector-icons/Ionicons';

const FeedbackModal = ({
  visible,
  onClose,
  onSubmit,
  book,
  isReadOnly = false, 
  existingFeedback = null,
  loading,
  disabled
}) => {
  const [feedback, setFeedback] = useState('');
  const [shareAsPublic, setShareAsPublic] = useState(false);
  
  useEffect(() => {
    setFeedback('');
    setShareAsPublic(false);
    if (isReadOnly && existingFeedback) {
      setFeedback(existingFeedback.feedback ?? '');
      setShareAsPublic(Boolean(existingFeedback.isPublic));
    } 
      
    
  }, [isReadOnly, existingFeedback, visible]);
  
  const handleSubmit = () => {
    onSubmit(feedback, shareAsPublic);
    // setFeedback('');
    setShareAsPublic(true);
  };

  const handleClose = () => {
    setFeedback('');
    setShareAsPublic(false);
    onClose();
  };

  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="slide"
      onRequestClose={handleClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          {/* Close button */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: Metrix.VerticalSize(15),
            }}
          >
            <Text style={styles.modalTitle}>
              {isReadOnly ? 'Your Review' : 'Loved the Book? Speak Up!'}
            </Text>
            <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
              <Icon name="close" size={25} color={COLORS.closeIcon} />
            </TouchableOpacity>
          </View>

          <View style={styles.divider}></View>
          {/* Book info */}
          {!isReadOnly ? (
            <Text style={styles.bookInfo}>
              You've completed{' '}
              <Text style={styles.bookTitle}>"{book?.title}"!</Text>
            </Text>
          ) : (
            <Text
              style={[
                styles.bookInfo,
                { marginBottom: Metrix.VerticalSize(18) },
              ]}
            >
              You've completed{' '}
              <Text style={styles.bookTitle}>
                {' '}
                Your reviewed "{book?.title}"!
              </Text>
            </Text>
          )}

          {!isReadOnly ? (
            <Text style={styles.subtitle}>
              Ready to share your thoughts? You can always come back.
            </Text>
          ) : null}

          {/* Feedback input */}
          <TextInput
            style={[
              styles.textInput,
              isReadOnly && { backgroundColor: COLORS.lightistGray },
            ]}
            placeholder="Write here..."
            placeholderTextColor={COLORS.lineColor}
            multiline={true}
            numberOfLines={4}
            value={feedback}
            onChangeText={setFeedback}
            textAlignVertical="top"
            editable={!isReadOnly}
          />

          {/* Checkbox for sharing as public */}
          {!isReadOnly ? (
            <TouchableOpacity
              style={styles.checkboxContainer}
              onPress={() => setShareAsPublic(!shareAsPublic)}
              disabled={isReadOnly}
            >
              <View
                style={[
                  styles.checkbox,
                  shareAsPublic && styles.checkboxChecked,
                ]}
              >
                {shareAsPublic && (
                  <Ionicons
                    name="checkmark"
                    size={15}
                    color={COLORS.white}
                    style={styles.checkmarkComplete}
                  />
                )}
              </View>
              <Text style={styles.checkboxLabel}>
                Share this as community story
              </Text>
            </TouchableOpacity>
          ) : null}
          {/* Submit button */}
          {!isReadOnly ? (
            <Button
              text="Submit"
              onPress={handleSubmit}
              loading={loading}
              disabled={!feedback.trim() || disabled}
            />
          ) : (
            <Button text="Close" onPress={handleClose} />
          )}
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
    padding: Metrix.HorizontalSize(25),
    width: Metrix.HorizontalSize(340),
    // maxHeight: '80%',
    position: 'relative',
  },
  closeButton: {
    // position: 'absolute',
    // top: Metrix.VerticalSize(20),
    // right: Metrix.HorizontalSize(20),
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft:Metrix.HorizontalSize(15)
    
    // zIndex: 1,
  },
  closeButtonText: {
    fontSize: 28,
    color: COLORS.tertiaryText || '#666',
    fontWeight: 'bold',
    lineHeight: 30,
  },
  modalTitle: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.primaryText,
    // marginTop: Metrix.VerticalSize(10),
    lineHeight: 28,
  },
  bookInfo: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.secondaryText,
    marginBottom: Metrix.VerticalSize(5),
    lineHeight: 20,
        fontWeight: '700',

  },
  bookTitle: {
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primary,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.secondaryText,
    marginBottom: Metrix.VerticalSize(20),
    lineHeight: 18,
    fontWeight: '700',

  },
  textInput: {
    borderWidth: 1,
    borderColor: COLORS.softBlue,
    borderRadius: Metrix.LightRadius,
    padding: Metrix.HorizontalSize(15),
    fontSize: Metrix.FontRegular,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
    minHeight: Metrix.VerticalSize(135),
    maxHeight: Metrix.VerticalSize(200),
    marginBottom: Metrix.VerticalSize(20),
    
    backgroundColor: COLORS.white,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(25),
  },
  checkbox: {
    width: 20,
    height: 20,
    borderWidth: 2,
    borderColor: COLORS.lightGray,
    borderRadius: 3,
    marginRight: Metrix.HorizontalSize(10),
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.white,
  },
  checkboxChecked: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  checkmark: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: 'bold',
  },
  checkboxLabel: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,

    flex: 1,
  },
  submitButton: {
    backgroundColor: COLORS.accent || COLORS.primary,
    borderRadius: Metrix.Radius,
    paddingVertical: Metrix.VerticalSize(15),
    paddingHorizontal: Metrix.HorizontalSize(40),
    width: '100%',
    alignItems: 'center',
  },
//   submitButtonDisabled: {
//     backgroundColor: COLORS.lightGray,
//   },
  submitButtonText: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.white,
    fontWeight: '600',
  },
  submitButtonTextDisabled: {
    color: COLORS.tertiaryText,
  },
   divider: {
    height:1,
    backgroundColor: COLORS.lineColor,
      marginHorizontal: -Metrix.HorizontalSize(25), // pull outside padding
    marginBottom: Metrix.VerticalSize(20),
  },
});

export default FeedbackModal;