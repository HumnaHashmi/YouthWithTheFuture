// src/components/ui/TopBar.js
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { COLORS, Metrix } from '../../constants';
import NotificationIcon from './NotificationIcon';

const TopBar = ({ onNotificationPress, hasUnreadNotifications = false, notificationCount = 0 }) => {
  return (
    <View style={styles.container}>
      <NotificationIcon 
        onPress={onNotificationPress}
        hasUnread={hasUnreadNotifications}
        badgeCount={notificationCount}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingTop: Metrix.VerticalSize(10),
    paddingBottom: Metrix.VerticalSize(5),
    // backgroundColor: COLORS.background,
  },
});