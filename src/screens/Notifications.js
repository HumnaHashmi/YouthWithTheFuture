// src/screens/Notifications.js
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';

const Notifications = ({ navigation }) => {
  // Sample notification data
const notifications = [
  {
    id: 1,
    message: "Your seat for 'Youth Workshop' has been successfully reserved.",
    time: "2 Hours Ago",
    isUnread: true,
  },
  {
    id: 2,
    message: "New opportunity available: 'Community Volunteering'. Check it out now!",
    time: "1 Day Ago",
    isUnread: true,
  },
  {
    id: 3,
    message: "Your request to join 'Summer Leadership Program' has been approved.",
    time: "4 Days Ago",
    isUnread: false,
  },
  {
    id: 4,
    message: "Reminder: 'Tech Skills Webinar' starts tomorrow at 10:00 AM.",
    time: "1 Week Ago",
    isUnread: false,
  },
];


  const NotificationItem = ({ notification }) => (
<>
    <View style={styles.notificationItem}>
      {/* Circle indicator */}
      {notification.isUnread && <View style={styles.dot} />}
      <View style={styles.notificationContent}>
        <Text style={styles.notificationText}>{notification.message}</Text>
      </View>
      
    </View>
    <Text style={styles.timeText}>{notification.time}</Text>
</>

  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with Back Button */}
      <View style={styles.header}>
        <GoBack />
      </View>

      {/* Title */}
      <View style={styles.titleContainer}>
        <Text style={styles.title}>Notifications</Text>
      </View>

      {/* Notifications List */}
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {notifications.map((notification) => (
          <NotificationItem key={notification.id} notification={notification} />
        ))}
        <View style={styles.bottomSpace} />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingTop: Metrix.VerticalSize(10),
    paddingBottom: Metrix.VerticalSize(5),
  },
  titleContainer: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    marginBottom: Metrix.VerticalSize(20),
  },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.primaryText,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  notificationItem: {
    backgroundColor: COLORS.white,
    borderRadius: Metrix.LightRadius,
    paddingVertical: Metrix.VerticalSize(16),
    paddingHorizontal: Metrix.HorizontalSize(16),
    marginVertical: Metrix.VerticalSize(10),
    flexDirection: 'row',
    alignItems: 'flex-start',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  dot: {
    width: Metrix.HorizontalSize(10),
    height: Metrix.VerticalSize(10),
    borderRadius: Metrix.Radius,
    backgroundColor: COLORS.accent,
    marginRight: Metrix.HorizontalSize(10),
    marginTop: Metrix.VerticalSize(5),
  },
  notificationContent: {
    flex: 1,
  },
  notificationText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    lineHeight: Metrix.VerticalSize(20),
  },
  timeText: {
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.tertiaryText,
    alignSelf: 'flex-end',
  },
  bottomSpace: {
    height: Metrix.VerticalSize(30),
  },
});

export default Notifications;
