// src/components/ui/NotificationIcon.js
import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, Metrix } from '../../constants';

const NotificationIcon = ({ onPress, hasUnread = false }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Icon name="notifications-outline" size={24} color={COLORS.secondary} />
      {hasUnread && (
        <View style={styles.dot} />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Metrix.VerticalSize(5),
    position: 'relative',
  },
  dot: {
    position: 'absolute',
    top: Metrix.VerticalSize(6),
    right: Metrix.HorizontalSize(6),
    width: Metrix.HorizontalSize(9),
    height: Metrix.VerticalSize(9),
    borderRadius: Metrix.VerticalSize(15),
    backgroundColor: COLORS.primary,
    borderWidth: 2,
    borderColor: COLORS.white,
  },
});

export default NotificationIcon;
