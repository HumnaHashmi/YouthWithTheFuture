import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  Image,
  PermissionsAndroid,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import Button from '../components/ui/Button';
import useForm from '../hooks/useForm';
import { validateProfile } from '../utils/validators';
import Header from '../components/ui/Header';
import Toast from 'react-native-toast-message';
import DropDownPicker from 'react-native-dropdown-picker';
import { useFocusEffect } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import { launchCamera, launchImageLibrary } from 'react-native-image-picker';
import {
  useGetCountryListMutation,
  useLazyGetStateListQuery,
  useLazyGetCityListQuery,
  useUpdateUserProfileMutation,
  useUploadProfilePictureMutation,
} from '../api/mainApi';
import { setUser } from '../Redux/Slice/authSlice';
import { BASE_URL } from '../components/config/env';
import AsyncStorage from '@react-native-async-storage/async-storage';
const InputField = ({
  label,
  placeholder,
  value,
  onChangeText,
  error,
  keyboardType = 'default',
  multiline = false,
  numberOfLines = 1,
  textAlignVertical = 'center',
  isDropdown = false,
  data = [],
  isPhone = false,
  open,
  setOpen,
  setValue,
  setItems,
}) => (
  <View style={styles.inputContainer}>
    {label && <Text style={styles.inputLabel}>{label}</Text>}

    {isDropdown ? (
      <DropDownPicker
        placeholder={placeholder}
        style={styles.dropdownContainer}
        dropDownContainerStyle={styles.dropdownList}
        zIndex={9999}
        labelStyle={{
          color: COLORS.primaryText,
          fontSize: Metrix.FontSmall,
          fontFamily: FONTS.GilroyRegular,
          paddingLeft: Metrix.HorizontalSize(10),
        }}
        textStyle={{
          color: COLORS.primaryText,
          fontSize: Metrix.FontSmall,
          fontFamily: FONTS.GilroyRegular,
        }}
        arrowIconStyle={{
          tintColor: COLORS.primary,
        }}
        tickIconStyle={{
          tintColor: COLORS.primary,
        }}
        placeholderStyle={{
          color: COLORS.subText,
          fontSize: Metrix.FontSmall,
          fontFamily: FONTS.GilroyRegular,
          paddingLeft: Metrix.HorizontalSize(10),
        }}
        open={open}
        value={value}
        items={data}
        setOpen={setOpen}
        setValue={setValue}
        setItems={setItems}
        onSelectItem={item => onChangeText(item.value)}
        listMode="SCROLLVIEW"
        scrollViewProps={{ showsVerticalScrollIndicator: false }}
      />
    ) : (
      <View style={[styles.inputWrapper, multiline && styles.multilineWrapper]}>
        <TextInput
          style={[styles.input, { color: COLORS.primaryText }]}
          placeholder={placeholder}
          placeholderTextColor={COLORS.subText}
          value={value}
          onChangeText={onChangeText}
          keyboardType={keyboardType}
          autoCapitalize="none"
          multiline={multiline}
          numberOfLines={numberOfLines}
          textAlignVertical={textAlignVertical}
          maxLength={isPhone ? 13 : undefined}
        />
      </View>
    )}

    {error && <Text style={styles.errorText}>{error}</Text>}
  </View>
);

const Profile = ({ navigation }) => {
  const [itemsCountry, setItemsCountry] = useState([]);
  const [itemsState, setItemsState] = useState([]);
  const [itemsCity, setItemsCity] = useState([]);
  const [openCountry, setOpenCountry] = useState(false);
  const [openState, setOpenState] = useState(false);
  const [openCity, setOpenCity] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [profileImagePath, setProfileImagePath] = useState(''); // ✅ Store the path from API
  const [showImagePicker, setShowImagePicker] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [getCountryList] = useGetCountryListMutation();
  const [triggerGetStateList] = useLazyGetStateListQuery();
  const [triggerGetCityList] = useLazyGetCityListQuery();
  const [updateUserProfile, { isLoading: updatingProfile }] =
    useUpdateUserProfileMutation();
  const [uploadProfilePicture] = useUploadProfilePictureMutation();
  const [userDataLoaded, setUserDataLoaded] = useState(false);

  const user = useSelector(state => state.auth?.user);
  const dispatch = useDispatch();
  const initialValues = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    country: '',
    city: '',
    state: '',
  };

  // ✅ Upload image to server
  const uploadImage = async imageUri => {
    try {
      setUploadingImage(true);

      const formData = new FormData();
      formData.append('fIile', {
        uri: imageUri,
        type: 'image/jpeg',
        name: `profile_${Date.now()}.jpg`,
      });

      const response = await uploadProfilePicture(formData).unwrap();

      console.log('Upload response:', response);

      // ✅ API returns: { statusCode: 200, message: "...", data: "Upload\\ProfilePicture\\20251125052625030.jpg" }
      if (response.data) {
        setProfileImagePath(response.data); // Store the path
        dispatch(
          setUser({
            ...user,
            profilePicture: response.data, 
          }),
        );
        Toast.show({
          type: 'success',
          text1: 'Image Uploaded',
          text2: 'Profile picture uploaded successfully!',
          position: 'bottom',
        });
        return response.data;
      }

      return null;
    } catch (error) {
      console.error('Error uploading image:', error);
      Toast.show({
        type: 'error',
        text1: 'Upload Failed',
        text2: error?.data?.message || 'Failed to upload image',
        position: 'bottom',
      });
      return null;
    } finally {
      setUploadingImage(false);
    }
  };

  const pickImage = () => {
    setOpenCountry(false);
    setOpenState(false);
    setOpenCity(false);
    setShowImagePicker(true);
  };

  const requestCameraPermission = async () => {
    if (Platform.OS === 'android') {
      try {
        const granted = await PermissionsAndroid.request(
          PermissionsAndroid.PERMISSIONS.CAMERA,
          {
            title: 'Camera Permission',
            message: 'App needs access to your camera to take photos.',
            buttonNeutral: 'Ask Me Later',
            buttonNegative: 'Cancel',
            buttonPositive: 'OK',
          },
        );
        return granted === PermissionsAndroid.RESULTS.GRANTED;
      } catch (err) {
        console.warn(err);
        return false;
      }
    }
    return true;
  };

  const openCamera = async () => {
    const hasPermission = await requestCameraPermission();

    if (!hasPermission) {
      Alert.alert(
        'Permission Denied',
        'Camera permission is required to take photos.',
        [{ text: 'OK' }],
      );
      return;
    }

    launchCamera(
      {
        mediaType: 'photo',
        quality: 0.7,
        saveToPhotos: true,
      },
      async response => {
        if (response.didCancel) {
          console.log('User cancelled camera');
        } else if (response.errorCode) {
          console.log('Camera Error: ', response.errorMessage);
          Alert.alert(
            'Error',
            response.errorMessage || 'Failed to open camera',
          );
        } else if (response.assets && response.assets.length > 0) {
          const uri = response.assets[0].uri;
          setProfileImage(uri);
          // ✅ Upload immediately
          await uploadImage(uri);
        }
      },
    );
  };

  const openGallery = () => {
    launchImageLibrary({ mediaType: 'photo', quality: 0.7 }, async response => {
      if (!response.didCancel && !response.errorCode) {
        const uri = response.assets[0].uri;
        setProfileImage(uri);
        // ✅ Upload immediately
        await uploadImage(uri);
      }
    });
  };
  const handleSubmit = async () => {
    console.log('UPDATE PROFILE');

    // Validate form first
    const formErrors = validateProfile(values);
    if (Object.keys(formErrors).length > 0) {
      Toast.show({
        type: 'error',
        text1: 'Validation Error',
        text2: 'Please fill all required fields correctly.',
        position: 'bottom',
      });
      return;
    }

    try {
      const payload = {
        profilePicture: profileImagePath || '',
        firstName: values.firstName,
        lastName: values.lastName,
        phoneNumber: values.phone.replace(/[^\d]/g, ''),
        countryId: parseInt(values.country),
        stateId: parseInt(values.state),
        cityId: parseInt(values.city),
      };

      console.log('Update payload:', payload);

      const response = await updateUserProfile(payload).unwrap();
      console.log(response, 'response update profile');
      const updatedUser = {
        ...user,
        firstName: values.firstName,
        lastName: values.lastName,
        fullName: `${values.firstName} ${values.lastName}`,
        phonenumber: values.phone.replace(/[^\d]/g, ''),
        countryId: parseInt(values.country),
        stateId: parseInt(values.state),
        cityId: parseInt(values.city),
        profilePicture: profileImagePath || user.profilePicture,
      };

      dispatch(setUser(updatedUser));
     AsyncStorage.setItem('userData',JSON.stringify(updatedUser)); 
      Toast.show({
        type: 'success',
        text1: 'Profile Updated',
        text2: 'Your profile has been updated successfully!',
        position: 'bottom',
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      Toast.show({
        type: 'error',
        text1: 'Update Failed',
        text2: error?.data?.message || 'Something went wrong.',
        position: 'bottom',
      });
    }
  };

  const {
    values,
    handleChange,
    handleSubmit: submitForm,
    errors,
    setValues,
  } = useForm(initialValues, validateProfile, handleSubmit);
  useEffect(() => {
    const initializeData = async () => {
      try {
        setUserDataLoaded(true);

        // Fetch countries first
        const response = await getCountryList().unwrap();
        const formattedCountries = response.data.map(country => ({
          label: country.name,
          value: country.id.toString(),
        }));
        setItemsCountry(formattedCountries);

        // Load user data if available
        if (user) {
          const userData = {
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            email: user.email || '',
            phone: formatPhoneNumber(user.phonenumber || ''),
            country: user.countryId ? user.countryId.toString() : '',
            state: user.stateId ? user.stateId.toString() : '',
            city: user.cityId ? user.cityId.toString() : '',
          };

          setValues(userData);

          // Load existing profile picture
          if (user.profilePicture) {
            const fullImageUrl = user.profilePicture.startsWith('http')
              ? user.profilePicture
              : `${BASE_URL}${user.profilePicture.replace(/\\/g, '/')}`;

            setProfileImage(fullImageUrl);
            setProfileImagePath(user.profilePicture);
          }

          // Fetch states if country exists
          if (user.countryId) {
            const stateResponse = await triggerGetStateList(
              user.countryId.toString(),
            ).unwrap();
            const formattedStates = stateResponse.data.map(state => ({
              label: state.name,
              value: state.id.toString(),
            }));
            setItemsState(formattedStates);

            // Fetch cities if state exists
            if (user.stateId) {
              const cityResponse = await triggerGetCityList(
                user.stateId.toString(),
              ).unwrap();
              const formattedCities = cityResponse.data.map(city => ({
                label: city.name,
                value: city.id.toString(),
              }));
              setItemsCity(formattedCities);
            }
          }
        }
      } catch (error) {
        console.error('Error initializing data:', error);
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Failed to load profile data',
          position: 'bottom',
        });
      } finally {
        setUserDataLoaded(false);
      }
    };

    initializeData();
  }, []);

  console.log(user, 'user');

  // Fetch countries on mount
  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await getCountryList().unwrap();
        const formattedCountries = response.data.map(country => ({
          label: country.name,
          value: country.id.toString(),
        }));
        setItemsCountry(formattedCountries);
      } catch (error) {
        console.error('Error fetching country list:', error);
        Toast.show({
          type: 'error',
          text1: 'Error',
          text2: 'Failed to load countries',
          position: 'bottom',
        });
      } finally {
        setInitializing(false);
      }
    };

    fetchCountries();
  }, []);

  // Fetch states when country changes
  useEffect(() => {
    const fetchStates = async () => {
      if (!values.country) {
        setItemsState([]);
        setItemsCity([]);
        handleChange('state', '');
        handleChange('city', ''); // ✅ Reset city
        return;
      }
      try {
        const response = await triggerGetStateList(values.country).unwrap();
        const formattedStates = response.data.map(state => ({
          label: state.name,
          value: state.id.toString(),
        }));
        setItemsState(formattedStates);

        // Reset state and city when country changes
        handleChange('state', '');
        handleChange('city', '');
      } catch (error) {
        console.error('Error fetching state list:', error);
      }
    };

    fetchStates();
  }, [values.country]);

  // Fetch cities when state changes
  useEffect(() => {
    const fetchCities = async () => {
      if (!values.state) {
        setItemsCity([]);
        console.log('emtpy stte');
        return;
      }
      try {
        const response = await triggerGetCityList(values.state).unwrap();
        const formattedCities = response.data.map(city => ({
          label: city.name,
          value: city.id.toString(),
        }));
        setItemsCity(formattedCities);
        // If user has saved city, set it after fetching
        if (user?.cityId) {
          handleChange('city', user.cityId.toString());
        } else {
          handleChange('city', '');
        }
      } catch (error) {
        console.error('Error fetching city list:', error);
      }
    };

    fetchCities();
  }, [values.state]);

  // useFocusEffect(
  //   React.useCallback(() => {
  //     setOpenCountry(false);
  //     setOpenState(false);
  //     setOpenCity(false);
  //     if(user){
  //       resetForm(mapUserToFormValues(user));
  //     }
  //   }, []),
  // );

  const formatPhoneNumber = value => {
    if (!value) return value;

    const phoneNumber = value.replace(/[^\d]/g, '');
    const limitedPhoneNumber = phoneNumber.slice(0, 11);

    if (limitedPhoneNumber.length <= 3) {
      return limitedPhoneNumber;
    } else if (limitedPhoneNumber.length <= 6) {
      return `${limitedPhoneNumber.slice(0, 3)}-${limitedPhoneNumber.slice(3)}`;
    } else if (limitedPhoneNumber.length <= 10) {
      return `${limitedPhoneNumber.slice(0, 3)}-${limitedPhoneNumber.slice(
        3,
        6,
      )}-${limitedPhoneNumber.slice(6)}`;
    } else {
      return `${limitedPhoneNumber.slice(0, 1)}-${limitedPhoneNumber.slice(
        1,
        4,
      )}-${limitedPhoneNumber.slice(4, 7)}-${limitedPhoneNumber.slice(7)}`;
    }
  };

  if (userDataLoaded) {
    return (
      <SafeAreaView style={styles.container}>
        <Header />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Header />

        {showImagePicker && (
          <View style={styles.imagePickerModal}>
            <View style={styles.imagePickerContainer}>
              <Text style={styles.imagePickerTitle}>Select Image</Text>

              <TouchableOpacity
                style={[styles.imagePickerButton, { borderTopWidth: 0 }]}
                onPress={() => {
                  openCamera();
                  setShowImagePicker(false);
                }}
              >
                <Text style={styles.imagePickerText}>Camera</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.imagePickerButton}
                onPress={() => {
                  openGallery();
                  setShowImagePicker(false);
                }}
              >
                <Text style={styles.imagePickerText}>Gallery</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.imagePickerButton}
                onPress={() => setShowImagePicker(false)}
              >
                <Text style={[styles.imagePickerText, { color: COLORS.error }]}>
                  Cancel
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Profile Header */}
        <View style={{ marginTop: -Metrix.VerticalSize(15) }}>
          <View style={styles.profileHeader}>
            <View style={styles.profileImageContainer}>
              <TouchableOpacity
                onPress={pickImage}
                style={styles.profileImageWrapper}
              >
                <Image
                  source={
                    profileImage
                      ? { uri: profileImage }
                      : {
                          uri: 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png',
                        }
                  }
                  style={styles.profileImage}
                />
                {/* ✅ Show loading indicator while uploading */}
                {uploadingImage && (
                  <View style={styles.uploadingOverlay}>
                    <ActivityIndicator size="small" color={COLORS.white} />
                  </View>
                )}
              </TouchableOpacity>
            </View>
            <Text style={styles.profileName}>{user?.fullName}</Text>
            <Text style={styles.profileEmail}>{user?.email}</Text>
          </View>
        </View>

        {/* Form */}
        <View style={styles.form}>
          {/* Name Fields Row */}
          <View style={styles.nameRow}>
            <View style={styles.nameField}>
              <InputField
                label="First Name"
                placeholder="Adrian"
                value={values.firstName}
                onChangeText={text => handleChange('firstName', text)}
                error={errors.firstName}
                maxLength={30}
              />
            </View>
            <View style={styles.nameField}>
              <InputField
                label="Last Name"
                placeholder="John"
                value={values.lastName}
                onChangeText={text => handleChange('lastName', text)}
                error={errors.lastName}
                maxLength={30}
              />
            </View>
          </View>

          {/* Phone */}
          <InputField
            label="Phone Number"
            placeholder="111-222-333-4444"
            value={values.phone}
            onChangeText={text =>
              handleChange('phone', formatPhoneNumber(text))
            }
            error={errors.phone}
            keyboardType="phone-pad"
          />

          {/* Country */}
          <View style={[styles.dropdownWrapper, { zIndex: 4000 }]}>
            <InputField
              label="Country"
              placeholder="United States"
              placeholderTextColor={COLORS.subText}
              value={values.country}
              onChangeText={val => handleChange('country', val)}
              error={errors.country}
              isDropdown={true}
              open={openCountry}
              setOpen={setOpenCountry}
              setValue={callback => {
                const newValue =
                  typeof callback === 'function'
                    ? callback(values.country)
                    : callback;
                handleChange('country', newValue);
              }}
              setItems={setItemsCountry}
              data={itemsCountry}
            />
          </View>

          {/* City and State Row */}
          <View style={styles.nameRow}>
            <View style={[styles.nameField, { zIndex: 1000 }]}>
              <InputField
                label="City"
                placeholder="New York City"
                placeholderTextColor={COLORS.subText}
                value={values.city}
                onChangeText={text => handleChange('city', text)}
                error={errors.city}
                isDropdown={true}
                open={openCity}
                setOpen={setOpenCity}
                setValue={callback => {
                  const newValue =
                    typeof callback === 'function'
                      ? callback(values.city)
                      : callback;
                  handleChange('city', newValue);
                }}
                setItems={setItemsCity}
                data={itemsCity}
              />
            </View>
            <View style={[styles.nameField, { zIndex: 3000 }]}>
              <InputField
                label="State"
                placeholder="New York"
                placeholderTextColor={COLORS.subText}
                value={values.state}
                onChangeText={text => handleChange('state', text)}
                error={errors.state}
                isDropdown={true}
                open={openState}
                setOpen={setOpenState}
                setValue={callback => {
                  const newValue =
                    typeof callback === 'function'
                      ? callback(values.state)
                      : callback;
                  handleChange('state', newValue);
                }}
                setItems={setItemsState}
                data={itemsState}
              />
            </View>
          </View>

          <View style={styles.buttonContainer}>
            <Button
              text={'Save Changes'}
              onPress={submitForm}
              disabled={updatingProfile || uploadingImage}
              loading={updatingProfile}
            />

            <TouchableOpacity style={styles.changePasswordButton}>
              <Text
                style={styles.changePasswordText}
                onPress={() => navigation.navigate('ChangePassword')}
              >
                Change Password
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: Metrix.VerticalSize(20),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Metrix.VerticalSize(50),
  },
  profileImageContainer: {
    marginBottom: Metrix.VerticalSize(15),
  },
  profileImageWrapper: {
    position: 'relative',
  },
  profileImage: {
    width: Metrix.HorizontalSize(80),
    height: Metrix.HorizontalSize(80),
    borderRadius: Metrix.HorizontalSize(40),
    backgroundColor: COLORS.lightGray || '#E5E5E5',
  },
  uploadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    borderRadius: Metrix.HorizontalSize(40),
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileName: {
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.primaryText,
  },
  profileEmail: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  form: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  nameField: {
    flex: 0.48,
  },
  inputContainer: {
    marginBottom: Metrix.VerticalSize(15),
  },
  inputLabel: {
    fontSize: Metrix.FontExtraSmall,
    marginLeft: Metrix.HorizontalSize(15),
    fontWeight: '700',
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(8),
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: Metrix.Radius,
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingVertical: Metrix.VerticalSize(9),
    borderWidth: 1,
    borderColor: '#E8E8E8',
  },
  multilineWrapper: {
    alignItems: 'flex-start',
    paddingVertical: Metrix.VerticalSize(15),
  },
  inputError: {
    borderColor: COLORS.error,
  },
  input: {
    flex: 1,
    fontSize: Metrix.FontSmall,
    color: COLORS.primaryText,
  },
  errorText: {
    color: COLORS.error,
    fontSize: Metrix.FontExtraSmall,
    fontFamily: FONTS.GilroyRegular,
    marginTop: Metrix.VerticalSize(5),
    marginLeft: Metrix.HorizontalSize(12),
  },
  buttonContainer: {
    marginTop: Metrix.VerticalSize(20),
  },
  changePasswordButton: {
    alignItems: 'center',
    marginTop: Metrix.VerticalSize(5),
    marginBottom: Metrix.VerticalSize(30),
  },
  changePasswordText: {
    fontSize: Metrix.FontRegular,
    textDecorationLine: 'underline',
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primary,
  },
  dropdownContainer: {
    flex: 1,
    marginTop: Metrix.VerticalSize(10),
    width: '100%',
    fontSize: Metrix.FontSmall,
    paddingLeft: Metrix.HorizontalSize(10),
    color: COLORS.primaryText,
    borderRadius: Metrix.Radius,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    height: Metrix.VerticalSize(58),
  },
  dropdownList: {
    marginTop: 0,
    width: '100%',
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    paddingLeft: Metrix.customFontSize(10),
    color: COLORS.primaryText,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: '#E8E8E8',
    borderBottomLeftRadius: Metrix.Radius,
    borderBottomRightRadius: Metrix.Radius,
    backgroundColor: COLORS.white,
  },
  dropdownWrapper: {
    zIndex: 3000,
    elevation: 3000,
  },
  imagePickerModal: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    alignItems: 'center',
    zIndex: 99999,
    elevation: 99999,
  },
  imagePickerContainer: {
    width: '100%',
    backgroundColor: COLORS.white,
    borderTopLeftRadius: Metrix.Radius * 2,
    borderTopRightRadius: Metrix.Radius * 2,
    paddingVertical: Metrix.VerticalSize(20),
    paddingHorizontal: Metrix.HorizontalSize(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  imagePickerTitle: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primaryText,
    marginBottom: Metrix.VerticalSize(15),
    textAlign: 'center',
  },
  imagePickerButton: {
    width: '100%',
    paddingVertical: Metrix.VerticalSize(14),
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E8E8E8',
  },
  imagePickerText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroySemiBold,
    color: COLORS.primary,
  },
});

export default Profile;
