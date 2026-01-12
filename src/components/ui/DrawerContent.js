import {React,useEffect, useState,useMemo,useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Image,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import Icon from 'react-native-vector-icons/Ionicons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Feather from 'react-native-vector-icons/Feather';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import Button from './Button';
import GoBack from './GoBack';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';
import { useLogoutUserMutation } from '../../api/authApi';
import { useFocusEffect } from '@react-navigation/native';
import { ActivityIndicator } from 'react-native';
import { BASE_URL, DEFAULT_AVATAR } from '../config/env';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setToken, setUser } from '../../Redux/Slice/authSlice';
import { useDispatch } from 'react-redux';
const DrawerContent = ({
  navigation,
}) => {
      const dispatch = useDispatch();
      const [refreshKey, setRefreshKey] = useState(0);

  // Refresh drawer content when it comes into focus
  useFocusEffect(
    useCallback(() => {
      setRefreshKey(prev => prev + 1);
      console.log('Drawer refreshed, key:', refreshKey + 1);
    }, [])
  );
  
  const menuItems = [
    {
      id: 1,
      title: 'Home',
      iconType: 'Ionicons',
      icon: 'home-outline',
      onPress: () =>
        navigation.navigate('MainStack', {
          screen: 'Tabs',
          params: { screen: 'Home' },
        }),
    },
    {
      id: 2,
      title: 'Community Stories',
      iconType: 'FontAwesome',
      icon: 'quote-right',
      onPress: () => navigation.navigate('CommunityStories'),
    },
    {
      id: 3,
      title: 'Opportunities',
      iconType: 'Feather',
      icon: 'star',
      onPress: () => navigation.navigate('Opportunities'),
    },
    {
      id: 4,
      title: 'My Mentors',
      iconType: 'FontAwesome',
      icon: 'user-o',
      onPress: () => navigation.navigate('MainStack', { screen: 'MyMentor' }),
    },
    {
      id: 5,
      title: 'Donate',
      iconType: 'MaterialIcons',
      icon: 'attach-money',
      onPress: () => navigation.navigate('Donate'),
    },
    {
      id: 6,
      title: 'Terms & Conditions',
      iconType: 'MaterialCommunityIcons', // ✅ Changed
      icon: 'file-document-multiple-outline', // ✅ This icon exists here
      onPress: () => navigation.navigate('TermsAndCondition'),
    },
    {
      id: 7,
      title: 'Privacy Policy',
      iconType: 'Ionicons',
      icon: 'document-text-outline',
      onPress: () => navigation.navigate('PrivacyPolicy'),
    },
    {
      id: 8,
      title: 'Contact Us',
      iconType: 'MaterialIcons',
      icon: 'contacts',
      onPress: () => navigation.navigate('ContactUs'),
    },
  ];

const { user, token, userId } = useSelector((state) => state.auth);
const [isLoadingUser,setIsLoadingUser]=useState(false)

  const [logoutUser, { isLoading: logoutLoading }] = useLogoutUserMutation();


    const profileImageUrl = useMemo(() => {
    console.log('Computing profile image URL for:', user?.profilePicture);
    console.log('Refresh key:', refreshKey); 
    
    if (!user?.profilePicture) {
      return DEFAULT_AVATAR;
    }
    
    if (user.profilePicture.startsWith('http')) {
      return user.profilePicture;
    }
    
    return `${BASE_URL}${user.profilePicture.replace(/\\/g, '/')}`;
  }, [user?.profilePicture, refreshKey]); 

const handleLogout = async () => {
  try {
    console.log('Logging out...');
    const response = await logoutUser().unwrap();
    console.log('Logout Response:', response);

    if (response?.statusCode === 200) {
      await AsyncStorage.removeItem('userToken');
      await AsyncStorage.removeItem('userData');
      dispatch(setToken(null));
      dispatch(setUser(null));
      Toast.show({
        type: 'success',
        text1: 'Logged Out',
        text2: response?.message || 'Logout successful.',
        position: 'bottom',
      });
      // navigation.navigate('AuthStack', { screen: 'Login' });
    } else {
      Toast.show({
        type: 'error',
        text1: 'Logout Failed',
        text2: response?.message || 'Something went wrong.',
        position: 'bottom',
      });
    }
  } catch (error) {
    console.log('Logout Error:', error);
    Toast.show({
      type: 'error',
      text1: 'Logout Error',
      text2: error?.data?.message || error?.message || 'Unable to logout.',
      position: 'bottom',
    });
  }
};


  // Function to render different icon types
  const renderIcon = item => {
    const iconSize = Metrix.HorizontalSize(20);

    switch (item.iconType) {
      case 'Ionicons':
        return <Icon name={item.icon} size={iconSize} color={COLORS.primary} />;
      case 'AntDesign':
        return (
          <AntDesign name={item.icon} size={iconSize} color={COLORS.primary} />
        );
      case 'MaterialIcons':
        return (
          <MaterialIcons
            name={item.icon}
            size={iconSize}
            color={COLORS.primary}
          />
        );
      case 'FontAwesome':
        return (
          <FontAwesome
            name={item.icon}
            size={iconSize}
            color={COLORS.primary}
          />
        );
      case 'Feather':
        return (
          <Feather name={item.icon} size={iconSize} color={COLORS.primary} />
        );
      case 'MaterialCommunityIcons': // ✅ Corrected
        return (
          <MaterialCommunityIcons
            name={item.icon}
            size={iconSize}
            color={COLORS.primary}
          />
        );

      default:
        return (
          <Icon name="help-outline" size={iconSize} color={COLORS.primary} />
        );
    }
  };

    if (isLoadingUser) {
    return (
      <SafeAreaView style={styles.container}>
        <Header />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </SafeAreaView>
    );
  }
  const renderMenuItem = item => (
    <TouchableOpacity
      key={item.id}
      style={styles.menuItem}
      onPress={item.onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemLeft}>
        <View style={styles.iconContainer}>{renderIcon(item)}</View>
        <Text style={styles.menuItemText}>{item.title}</Text>
      </View>
    </TouchableOpacity>
  );
  
  return (
    <>
        <View key={refreshKey} style={{ flex: 1 }}>

      <StatusBar  barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Header */}
      <View style={styles.header}>
        <GoBack onPress={() => navigation.closeDrawer()} />

        <View style={styles.profileSection}>
          <Image
            source={{ uri: profileImageUrl }}
            style={styles.profileImage}
            resizeMode="cover"
            onError={e => {
              console.log('IMAGE ERROR', e.nativeEvent.error);
              // You could set a fallback state here if needed
            }}
            key={`${profileImageUrl}_${refreshKey}`} // ✅ Add refreshKey to image key
          />

          <View style={styles.user}>
            <Text style={styles.userName}>{user?.fullName}</Text>
            <Text style={styles.userEmail}>{user?.email}</Text>
          </View>
        </View>
      </View>

      {/* Menu */}
      <ScrollView
        style={styles.menuContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.menuList}>{menuItems.map(renderMenuItem)}</View>

        {/* Logout Button */}
      {/* Logout Button */}
        <Button
          text={"Log Out!"}
          onPress={handleLogout}
          style={styles.logoutButton}
          loading={logoutLoading}
          disabled={logoutLoading}
        />

        <View style={styles.imageContainer}>
          <Image
            source={require('../../Assets/images/circle.png')}
            style={styles.circleImage}
            resizeMode="contain"
          />
        </View>
      </ScrollView>
      </View>
    </>
  );
};

const styles = StyleSheet.create({

  header: {
    backgroundColor: COLORS.primary,
    paddingVertical: Metrix.VerticalSize(20),
    paddingHorizontal: Metrix.HorizontalSize(20),
    alignItems: 'flex-start',
  },
  user: {
    marginLeft: Metrix.HorizontalSize(10),
    marginTop: Metrix.VerticalSize(15),
  },
  profileSection: {
    alignItems: 'flex-start',
    flexDirection: 'row',
  },
  profileImage: {
    width: Metrix.HorizontalSize(60),
    height: Metrix.HorizontalSize(60),
    borderRadius: Metrix.HorizontalSize(30),
    backgroundColor: COLORS.lightGray || '#E5E5E5',
    marginBottom: Metrix.VerticalSize(10),
  },
  userName: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.white,
  },
  userEmail: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.white,
    opacity: 0.8,
  },
  menuContainer: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
    backgroundColor: COLORS.lightBackground,
  },
  menuList: {
    // paddingVertical: Metrix.VerticalSize(10),
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Metrix.HorizontalSize(5),
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
    paddingVertical: Metrix.VerticalSize(8),
  },
  iconContainer: {
    width: Metrix.HorizontalSize(35),
    height: Metrix.HorizontalSize(35),
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Metrix.HorizontalSize(15),
  },
  menuItemText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyMedium,
    fontWeight: '600',
    color: COLORS.primaryText,
  },
  logoutButton: {
    marginTop: Metrix.VerticalSize(20),
  },
  circleImage: {
    position: 'absolute',
    left: 34,
    width: Metrix.HorizontalSize(400),
    height: Metrix.HorizontalSize(250),
    marginTop: Metrix.VerticalSize(-15),
  },
});

export default DrawerContent;
