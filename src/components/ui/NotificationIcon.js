// src/components/ui/NotificationIcon.js
import React from 'react';
import { TouchableOpacity, StyleSheet, View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { COLORS, Metrix } from '../../constants';
import { FONTS } from '../../constants';

const NotificationIcon = ({ onPress, hasUnread = false, badgeCount = 0 }) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <Icon name="notifications-outline" size={24} color={COLORS.secondary} style={{}} />
      {(hasUnread || badgeCount > 0) && (
        <View style={styles.badge}>
          {badgeCount > 0 && badgeCount <= 99 ? (
            <Text style={styles.badgeText}>{badgeCount}</Text>
          ) : badgeCount > 99 ? (
            <Text style={styles.badgeText}>99+</Text>
          ) : (
            <View style={styles.dot} />
          )}
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: Metrix.VerticalSize(5),
    position: 'relative',
  },
  // badge: {
  //   position: 'absolute',
  //   top: Metrix.VerticalSize(2),
  //   right: Metrix.HorizontalSize(2),
  //   backgroundColor: COLORS.error,
  //   borderRadius: Metrix.VerticalSize(10),
  //   minWidth: Metrix.HorizontalSize(18),
  //   height: Metrix.VerticalSize(18),
  //   justifyContent: 'center',
  //   alignItems: 'center',
  //   borderWidth: 2,
  //   // borderColor: COLORS.background,
  // },
  // badgeText: {
  //   color: COLORS.white,
  //   fontSize: Metrix.FontExtraSmall - 2,
  //   fontFamily: FONTS.GilroyBold,
  //   textAlign: 'center',
  // },
  // dot: {
  //   width: Metrix.HorizontalSize(8),
  //   height: Metrix.VerticalSize(8),
  //   borderRadius: Metrix.VerticalSize(4),
  //   backgroundColor: 'red',
  // },
});

export default NotificationIcon;