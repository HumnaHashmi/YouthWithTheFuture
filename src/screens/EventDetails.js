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
import Toast from 'react-native-toast-message';
const EventDetails = ({ route }) => {
  const [modalVisible, setModalVisible] = useState(false);
  const { item } = route.params;
  const dispatch = useDispatch();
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
    console.log('=== handleReserved triggered ===');
    setIsLoading(true);

    try {
      console.log('Event item:', JSON.stringify(item, null, 2));
      console.log('Event ID:', item.id);

      const response = await addUserEventReservation({
        userId: 0,
        eventId: item.id,
        isReservation: true,
      }).unwrap();

      console.log('Reservation API response:', response);

      if (response?.statusCode === 200) {
        console.log('✅ Reservation successful');

        // Dispatch to Redux
        dispatch(reserveEvent(item.id));

        // Show modal first
        setModalVisible(true);

        // try {
        //   await addToDeviceCalendar();
        // } catch (calendarError) {
        //   console.error('Calendar error (caught):', calendarError);
        //   // Don't show error to user - reservation was successful
        // }
      } else {
        console.warn('Reservation failed:', response?.message);
        Alert.alert('Error', response?.message || 'Failed to reserve event');
      }
    } catch (error) {
      console.error('❌ Reservation error:', error);
      Alert.alert('Error', 'Failed to reserve the event. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };


  const addToDeviceCalendar = async () => {
    if (!item) {
      console.error('No item data available');
      return;
    }

    console.log('Item data:', {
      title: item.title,
      date: item.date,
      time: item.time,
      about: item.about,
    });
    console.log('Requesting calendar permissions...');
    const hasPermission = await RNCalendarEvents.requestPermissions();
if (hasPermission !== 'authorized') {
        console.log('Permission not granted, showing alert');
        Alert.alert(
          'Permission Required',
          'Calendar access is needed to add this event.',
          [
            { text: 'Cancel', style: 'cancel' },
            {
              text: 'Open Settings',
              onPress: () => {
                try {
                  Linking.openSettings();
                } catch (e) {
                  console.error("Can't open settings:", e);
                }
              },
            },
          ],
        );
        return;
      }
    try {
      const calendars = await RNCalendarEvents.findCalendars() 
      const calendar = calendars.find(cal => cal.allowsModifications) || calendars[0];


        const eventDate = moment(item.date).format('YYYY-MM-DD');
        const dateTimeString = `${eventDate} ${item.time}`;
        const startMoment = moment(dateTimeString, 'YYYY-MM-DD HH:mm:ss');

        const startDate = startMoment.toISOString();
        const endDate = moment(startDate).add(2, 'hours').toISOString();

        console.log('Start date:', startDate);
        console.log('End date:', endDate);

        const eventId = await RNCalendarEvents.saveEvent(item.title, {
          startDate,
          endDate,
          notes: item.about || '',
          calendarId: calendar.id,
          allDay: false,
        });
        console.log('Event saved with ID:', eventId);
        const savedEvent = await RNCalendarEvents.findEventById(eventId);

        if (savedEvent) {
          console.log('✅ Event confirmed in calendar provider:', savedEvent);
        } else {
          console.log('❌ Event not yet in calendar provider');
        }

        const startMillis = new Date(startDate).getTime();
        setTimeout(() => {
          Linking.openURL(`content://com.android.calendar/time/${startMillis}`);
        }, 1000);

      setModalVisible(false)  
      
    
  } catch (error) {
    console.error('Error saving event to calendar:', error);
    setModalVisible(false)
  }
  return;

    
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
      <Image source={{ uri: item?.eventPicture }} style={styles.image} />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>{item?.title || 'Summer Workshop'}</Text>

        <Text style={styles.subtitle}>Description</Text>
        <Text style={styles.description}>{item?.about}</Text>

        {/* Date */}
        <View style={styles.infoRow}>
          <Icon name="calendar-outline" size={24} color={COLORS.primary} />
          <Text style={styles.infoText}>{formattedDate}</Text>
        </View>

        {/* Time */}
        <View style={styles.infoRow}>
          <Icon name="time-outline" size={24} color={COLORS.primary} />
          <Text style={styles.infoText}>Time: {formattedTime}</Text>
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
            text={'Reserve Your Spot Now!'}
            onPress={handleReserved}
            disabled={isLoading || isReserved}
            loading={isLoading}
            style={{ marginTop: Metrix.VerticalSize(20) }}
          />
        )}

        <ReservedModal
          visible={modalVisible}
          onClose={handleCloseModal}
          addToCalendar={addToDeviceCalendar}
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