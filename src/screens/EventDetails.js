import React, { useState } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert, Platform,Linking } from 'react-native';
import GoBack from '../components/ui/GoBack';
import { COLORS, FONTS, Metrix } from '../constants';
import Icon from 'react-native-vector-icons/Ionicons';
import Button from '../components/ui/Button';
import { useNavigation } from '@react-navigation/native';
import ReservedModal from '../components/ui/ReservedModal';
import MaterialIcons from "react-native-vector-icons/MaterialIcons";
import moment from 'moment';
import { useAddUserEventReservationMutation } from '../api/mainApi';
import { useSelector } from 'react-redux';
import RNCalendarEvents from 'react-native-calendar-events';
import { useDispatch } from 'react-redux';
import { reserveEvent } from '../Redux/Slice/eventSlice';
const EventDetails = ({ route }) => {
  const [modalVisible, setModalVisible] = useState(false);
const { item } = route.params;
const dispatch =useDispatch();
const navigation = useNavigation();
  const [addUserEventReservation] = useAddUserEventReservationMutation();


const reservedEventIds = useSelector(state => state.events.reservedEventIds);
  const isReservedInRedux = reservedEventIds.includes(item.id);
  const isReserved = item?.alreadyReserved || isReservedInRedux;

  const formattedDate = moment(item?.date).format('MMMM DD, YYYY');
  const formattedTime = moment(item.time, 'HH:mm:ss').format('hh:mm A');
  const registerationDeadline = moment(item?.date).format('MMMM DD, YYYY');
  const [isLoading, setIsLoading] = useState(false);


  const handleReserved = async () => {
  console.log("🚀 handleReserved triggered");
  setIsLoading(true); 
  try {
    console.log("event id :", item.id);

    const response = await addUserEventReservation({
      userId:0,
      eventId: item.id,
      isReservation: true,
    }).unwrap();

    console.log("📡 Reservation API response:", response);

    if (response?.statusCode === 200) {
  console.log("✅ Reservation successful");
        dispatch(reserveEvent(item.id));

    setModalVisible(true);

  await addToDeviceCalendar();
} else {
  console.warn("⚠️ Reservation failed:", response?.message);
  Alert.alert("Error", response?.message);
}

  } catch (error) {
    console.error("❌ Reservation error:", error);
    Alert.alert("Error", "Failed to reserve the event.");
  }finally{
    setIsLoading(false); 
  }
};

  // Function to add event to device calendar
const addToDeviceCalendar = async () => {
  console.log("📅 Starting addToDeviceCalendar...");

  try {
    const hasPermission = await RNCalendarEvents.requestPermissions();
    console.log("📅 Calendar permission:", hasPermission);

    if (hasPermission !== "authorized") {
      Alert.alert(
        "Permission Required",
        "Please enable calendar access to continue."
      );
      return;
    }

    const startDate = moment(
      `${item.date} ${item.time}`,
      "YYYY-MM-DD HH:mm:ss"
    ).toISOString();
    const endDate = moment(startDate).add(2, "hours").toISOString();

    console.log("📅 Computed startDate:", startDate);
    console.log("📅 Computed endDate:", endDate);

    const eventDetails = {
      title: item?.title || "Event",
      notes: item?.about || "",
      startDate,
      endDate,
      alarms: [
        { date: moment(startDate).subtract(1, "hour").toISOString() }
      ],
    };

    console.log("📅 Saving event with details:", eventDetails);

    const eventId = await RNCalendarEvents.saveEvent(
      eventDetails.title,
      eventDetails
    );

    console.log("📅 Event saved. eventId:", eventId);

    if (!eventId) {
      console.log("❌ eventId is NULL — calendar cannot open.");
      return;
    }

    // 🔵 iOS — Works natively
    if (Platform.OS === "ios") {
      console.log("📱 iOS detected — opening event...");
      await RNCalendarEvents.openEvent(eventId);
      return;
    }

    // 🔵 ANDROID — must use deep link (because openEvent doesn't work)
    console.log("🤖 Android detected — trying to open calendar intent.");

    const androidIntent = `content://com.android.calendar/events/${eventId}`;
    const calendarUrl = `content://com.android.calendar/time/${Date.now()}`;

    const supported = await Linking.canOpenURL(calendarUrl);
    console.log("📅 Android calendar URL supported:", supported);

    if (supported) {
      await Linking.openURL(calendarUrl);
      console.log("📅 Android calendar opened successfully");
    } else {
      console.log("⚠️ Calendar app not found, opening fallback settings...");
      Linking.openSettings();
    }

  } catch (error) {
    console.log("❌ Calendar Error:", error);
    Alert.alert("Error", "Unable to open calendar.");
  }
};







  const handleCloseModal = () => {
    setModalVisible(false);
  };

  return (
    <View>
      {/* Back Button */}
      <View style={styles.header}>
        <GoBack />
      </View>

      {/* Event Image */}
      <Image
        source={{ uri: item?.eventPicture }}
        style={styles.image}
      />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{item?.title || 'Summer Workshop'}</Text>

        <Text style={styles.subtitle}>Description</Text>
        <Text style={styles.description}>
          {item?.about}
        </Text>

        {/* Date */}
        <View style={styles.infoRow}>
          <Icon name="calendar-outline" size={24} color={COLORS.primary} />
          <Text style={styles.infoText}>
            {formattedDate}
          </Text>
        </View>

        {/* Time */}
        <View style={styles.infoRow}>
          <Icon name="time-outline" size={24} color={COLORS.primary} />
          <Text style={styles.infoText}>
            Time: {formattedTime}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <MaterialIcons name="event-note" size={24} color={COLORS.primary} />
          <Text style={styles.infoText}>
            Registration Deadline: {registerationDeadline}
          </Text>
        </View>

     {isReserved ? (
  <Button
    icon={
      <Icon
        name="checkmark"
        size={16}
        color={COLORS.white}
        style={styles.checkmarkComplete}
      />
    }
    text="Already Reserved"
    disabled={true}
    style={{ backgroundColor: COLORS.secondary }}
    textStyle={{ color: COLORS.black }}
  />
) : (
  <Button
    text={isLoading ? "Reserving..." : "Reserve Your Spot Now!"}
    onPress={handleReserved}
    disabled={isLoading || isReserved}
    style={{ marginTop: Metrix.VerticalSize(20) }}
  />
)}

        <ReservedModal 
          visible={modalVisible} 
          onClose={handleCloseModal} 
          event={item} 
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { 
    paddingHorizontal: Metrix.HorizontalSize(20), 
    paddingTop: Metrix.VerticalSize(5) 
  },
  image: {
    width: '90%',
    height: Metrix.VerticalSize(220),
    borderRadius: Metrix.LightRadius,
    alignSelf: 'center',
    marginTop: Metrix.VerticalSize(8),
  },
  content: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingTop: 15,
  },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontWeight: '700',
    color: COLORS.black,
    marginBottom: Metrix.VerticalSize(10),
  },
  subtitle: {
    fontWeight: '700',
    fontSize: Metrix.FontRegular,
    marginBottom: 5,
    color: COLORS.black,
  },
  description: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.gray,
    marginBottom: Metrix.VerticalSize(30),
    lineHeight: Metrix.VerticalSize(20),
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(10),
  },
  infoText: {
    fontSize: Metrix.FontSmall,
    marginLeft: Metrix.VerticalSize(10),
    color: COLORS.black,
  },
  checkmarkComplete: {
    padding: Metrix.HorizontalSize(1),
    borderRadius: Metrix.Radius,
    borderWidth: 2,
    backgroundColor: COLORS.primaryText,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Metrix.HorizontalSize(8),
  },
});

export default EventDetails;