import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity, 
  ScrollView, 
  StatusBar 
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import Icon from 'react-native-vector-icons/Ionicons';
import Button from '../components/ui/Button';
import GoBack from '../components/ui/GoBack';

const Profile = ({ navigation }) => {
  const menuItems = [
    { id: 1, title: 'Home', icon: 'home-outline', onPress: () => navigation.navigate('Home') },
    { id: 2, title: 'Community Stories', icon: 'people-outline', onPress: () => navigation.navigate('CommunityStories') },
    { id: 3, title: 'Opportunities', icon: 'star-outline', onPress: () => navigation.navigate('Opportunities') },
    { id: 4, title: 'My Mentors', icon: 'person-outline', onPress: () => navigation.navigate('MyMentors') },
    { id: 5, title: 'Donate', icon: 'heart-outline', onPress: () => navigation.navigate('Donate') },
    { id: 6, title: 'Terms & Conditions', icon: 'document-text-outline', onPress: () => navigation.navigate('TermsAndCondition') },
    { id: 7, title: 'Privacy Policy', icon: 'shield-outline', onPress: () => navigation.navigate('PrivacyPolicy') },
    { id: 8, title: 'Contact Us', icon: 'mail-outline', onPress: () => navigation.navigate('ContactUs') }
  ];

  const handleLogout = () => {
    console.log('Logout pressed');
  };

  const renderMenuItem = (item) => (
    <TouchableOpacity 
      key={item.id}
      style={styles.menuItem}
      onPress={item.onPress}
      activeOpacity={0.7}
    >
      <View style={styles.menuItemLeft}>
        <View style={styles.iconContainer}>
          <Icon 
            name={item.icon} 
            size={Metrix.HorizontalSize(20)} 
            color={COLORS.primary} 
          />
        </View>
        <Text style={styles.menuItemText}>{item.title}</Text>
      </View>
      
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor={COLORS.primary} />

      {/* Header */}
      <View style={styles.header}>
      <GoBack/>

        <View style={styles.profileSection}>
          <Text style={styles.userName}>Adrian John</Text>
          <Text style={styles.userEmail}>adrianjohn@gmail.com</Text>
        </View>
      </View>

      {/* Menu */}
      <ScrollView style={styles.menuContainer} showsVerticalScrollIndicator={false}>
        <View style={styles.menuList}>
          {menuItems.map(renderMenuItem)}
        </View>

        {/* Logout Button */}
        <Button 
          text="Log Out!" 
          onPress={handleLogout} 
                    style={styles.logoutButton}

        />
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    backgroundColor: COLORS.primary,
    paddingVertical: Metrix.VerticalSize(20),
    paddingHorizontal: Metrix.HorizontalSize(20),
    alignItems: 'flex-start',
  },
 
  profileSection: {
    alignItems: 'flex-start',
    marginLeft:Metrix.HorizontalSize(50)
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
  },
  menuList: {
    
    paddingVertical: Metrix.VerticalSize(10),

  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    // paddingVertical: Metrix.VerticalSize(5),
    paddingHorizontal: Metrix.HorizontalSize(5),
   
  },
  menuItemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
     borderBottomWidth: 1,
    borderBottomColor: 'rgba(0, 0, 0, 0.1)',
        paddingVertical:Metrix.VerticalSize(10),

  },
  iconContainer: {
    width: Metrix.HorizontalSize(35),
    height: Metrix.HorizontalSize(35),
    // borderRadius: Metrix.HorizontalSize(8),
    // backgroundColor: 'rgba(107, 92, 231, 0.1)',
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
    marginTop: Metrix.VerticalSize(10),
  },
});

export default Profile;
