// src/components/ui/CommonHeader.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { COLORS, FONTS, Metrix } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import MyBooks from '../../screens/MyBooks';
const CommonHeader = ({ 
  sectionTitle, 
  buttonType = "books",
  showButton = true, 
  onButtonPress,
  navigationRoute 
}) => {
  const navigation = useNavigation();

  const getButtonConfig = () => {
    switch (buttonType) {
      case 'books':
        return {
          text: 'My Books',
          route: 'MyBooks',
          icon: 'arrow-forward'
        };
      case 'events':
        return {
          text: 'My Spots',
          route: 'Events',
          icon: 'arrow-forward'
        };
      case 'mentors':
        return {
          text: 'My Mentors',
          route: 'MyMentors',
          icon: 'arrow-forward'
        };
      case 'custom':
        return {
          text: buttonText || 'Action',
          route: navigationRoute,
          icon: 'arrow-forward'
        };
      default:
        return {
          text: 'My Books',
          route: 'MyBooks',
          icon: 'arrow-forward'
        };
    }
  };

  const handleButtonPress = () => {
    if (onButtonPress) {
      onButtonPress();
    } else {
      const config = getButtonConfig();
      if (config.route) {
        navigation.navigate(config.route);
      }
    }
  };

  const buttonConfig = getButtonConfig();

  return (
    <View style={styles.headerWrapper}>
   

      {/* Section Header with Button */}
      {sectionTitle && (
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionTitle}>{sectionTitle}</Text>
          {showButton && (
            <TouchableOpacity 
              style={styles.buttonContainer} 
              onPress={handleButtonPress}
            >
              <Text style={styles.buttonText}>{buttonConfig.text}</Text>
              <Ionicons
                name={buttonConfig.icon}
                size={16}
                color={COLORS.secondaryText}
                style={styles.icon}
              />
            </TouchableOpacity>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerWrapper: {
    marginBottom: Metrix.VerticalSize(10),
  },
  mainTitleContainer: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    marginBottom: Metrix.VerticalSize(15),
  },
  mainTitle: {
    fontSize: Metrix.FontExtraLarge + 2,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    fontWeight: 'bold',
  },
  sectionContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: Metrix.HorizontalSize(20),
    marginBottom: Metrix.VerticalSize(15),
  },
  sectionTitle: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
    fontWeight: 'bold',
  },
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: Metrix.HorizontalSize(110),
    height: Metrix.VerticalSize(40),
    borderRadius: Metrix.Radius,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyMedium,
    color: COLORS.secondaryText,
    marginRight: Metrix.HorizontalSize(4),
    fontWeight: '700',
  },
  icon: {
    marginTop: 1,
  },
});

export default CommonHeader;