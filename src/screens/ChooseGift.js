import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  TouchableOpacity, 
  ScrollView,
  TextInput 
} from 'react-native'
import React, { useState } from 'react'
import { FONTS, COLORS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';
import Icon from 'react-native-vector-icons/Ionicons';

const ChooseGift = ({ navigation }) => {
  const [selectedTab, setSelectedTab] = useState('One Time');
  const [selectedAmount, setSelectedAmount] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [selectedOrganization, setSelectedOrganization] = useState('Transformational Leadership Forum');
  const [showDropdown, setShowDropdown] = useState(false);

  const donationAmounts = [
    { id: 1, amount: 50 },
    { id: 2, amount: 100 },
    { id: 3, amount: 250 },
    { id: 4, amount: 500 }
  ];

  const organizations = [
    'Transformational Leadership Forum',
    'Youth With A Future',
    'Community Development'
  ];

  const handleAmountSelect = (amount) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmount = (text) => {
    setCustomAmount(text);
    setSelectedAmount(null);
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <GoBack />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Main Card */}
        <View style={styles.card}>
          
          {/* Title */}
          <Text style={styles.title}>Choose Your Gift</Text>

          {/* Tab Buttons */}
          <View style={styles.tabContainer}>
            <TouchableOpacity
              style={[
                styles.tabButton,
                selectedTab === 'One Time' && styles.activeTab
              ]}
              onPress={() => setSelectedTab('One Time')}
            >
              <Text style={[
                styles.tabText,
                selectedTab === 'One Time' && styles.activeTabText
              ]}>
                One Time
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.tabButton,
                selectedTab === 'Ongoing' && styles.activeTab
              ]}
              onPress={() => setSelectedTab('Ongoing')}
            >
              <View style={styles.ongoingTab}>
                <Icon 
                  name="calendar-outline" 
                  size={16} 
                  color={selectedTab === 'Ongoing' ? '#20B2AA' : '#999999'}
                  style={{ marginRight: 5 }}
                />
                <Text style={[
                  styles.tabText,
                  selectedTab === 'Ongoing' && styles.activeTabText
                ]}>
                  Ongoing
                </Text>
              </View>
            </TouchableOpacity>
          </View>

          {/* Amount Selection Grid */}
          <View style={styles.amountGrid}>
            {/* First Row */}
            <View style={styles.amountRow}>
              <TouchableOpacity
                style={[
                  styles.amountButton,
                  selectedAmount === 50 && styles.selectedAmount
                ]}
                onPress={() => handleAmountSelect(50)}
              >
                <Text style={[
                  styles.amountText,
                  selectedAmount === 50 && styles.selectedAmountText
                ]}>
                  $50
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.amountButton,
                  selectedAmount === 100 && styles.selectedAmount
                ]}
                onPress={() => handleAmountSelect(100)}
              >
                <Text style={[
                  styles.amountText,
                  selectedAmount === 100 && styles.selectedAmountText
                ]}>
                  $100
                </Text>
              </TouchableOpacity>
            </View>

            {/* Second Row */}
            <View style={styles.amountRow}>
              <TouchableOpacity
                style={[
                  styles.amountButton,
                  selectedAmount === 250 && styles.selectedAmount
                ]}
                onPress={() => handleAmountSelect(250)}
              >
                <Text style={[
                  styles.amountText,
                  selectedAmount === 250 && styles.selectedAmountText
                ]}>
                  $250
                </Text>
              </TouchableOpacity>
              
              <TouchableOpacity
                style={[
                  styles.amountButton,
                  selectedAmount === 500 && styles.selectedAmount
                ]}
                onPress={() => handleAmountSelect(500)}
              >
                <Text style={[
                  styles.amountText,
                  selectedAmount === 500 && styles.selectedAmountText
                ]}>
                  $500
                </Text>
              </TouchableOpacity>
            </View>

            {/* Other Amount */}
            <TouchableOpacity style={styles.otherButton}>
              <TextInput
                style={styles.otherInput}
                placeholder="Other"
                placeholderTextColor="#999999"
                value={customAmount}
                onChangeText={handleCustomAmount}
                keyboardType="numeric"
              />
            </TouchableOpacity>
          </View>

          {/* Monthly Impact Message */}
          <View style={styles.impactMessage}>
            <Icon 
              name="heart" 
              size={16} 
              color="#20B2AA" 
              style={{ marginRight: Metrix.HorizontalSize(8) }}
            />
            <Text style={styles.impactText}>
              Multiply your impact. Make it Monthly!
            </Text>
          </View>

          {/* Organization Selection */}
          <View style={styles.organizationSection}>
            <Text style={styles.organizationLabel}>
              Please direct my support:
            </Text>
            
            <TouchableOpacity 
              style={styles.dropdown}
              onPress={() => setShowDropdown(!showDropdown)}
            >
              <Text style={styles.dropdownText}>{selectedOrganization}</Text>
              <Icon 
                name={showDropdown ? "chevron-up" : "chevron-down"} 
                size={20} 
                color="#999999" 
              />
            </TouchableOpacity>
            
            {showDropdown && (
              <View style={styles.dropdownOptions}>
                {organizations.map((org, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownOption}
                    onPress={() => {
                      setSelectedOrganization(org);
                      setShowDropdown(false);
                    }}
                  >
                    <Text style={styles.dropdownOptionText}>{org}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingTop: Metrix.VerticalSize(5),
  },
  content: {
    flex: 1,
    paddingHorizontal: Metrix.HorizontalSize(20),
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: Metrix.HorizontalSize(15),
    marginTop: Metrix.VerticalSize(20),
    paddingVertical: Metrix.VerticalSize(25),
    paddingHorizontal: Metrix.HorizontalSize(20),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  title: {
    fontSize: Metrix.FontLarge || 22,
    fontFamily: FONTS.GilroyBold || 'System',
    fontWeight: '700',
    color: COLORS.primaryText || '#1A1A1A',
    textAlign: 'center',
    marginBottom: Metrix.VerticalSize(25),
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: Metrix.VerticalSize(25),
  },
  tabButton: {
    flex: 1,
    paddingVertical: Metrix.VerticalSize(12),
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#20B2AA',
  },
  ongoingTab: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabText: {
    fontSize: Metrix.FontSmall || 16,
    fontFamily: FONTS.GilroyMedium || 'System',
    fontWeight: '500',
    color: '#999999',
  },
  activeTabText: {
    color: '#20B2AA',
    fontWeight: '600',
  },
  amountGrid: {
    marginBottom: Metrix.VerticalSize(20),
  },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Metrix.VerticalSize(15),
  },
  amountButton: {
    flex: 0.48,
    paddingVertical: Metrix.VerticalSize(15),
    borderRadius: Metrix.HorizontalSize(8),
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: '#FAFAFA',
    alignItems: 'center',
  },
  selectedAmount: {
    borderColor: '#20B2AA',
    backgroundColor: '#F0FFFE',
  },
  amountText: {
    fontSize: Metrix.FontMedium || 16,
    fontFamily: FONTS.GilroyMedium || 'System',
    fontWeight: '500',
    color: '#666666',
  },
  selectedAmountText: {
    color: '#20B2AA',
    fontWeight: '600',
  },
  otherButton: {
    paddingVertical: Metrix.VerticalSize(15),
    borderRadius: Metrix.HorizontalSize(8),
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: '#FAFAFA',
  },
  otherInput: {
    fontSize: Metrix.FontMedium || 16,
    fontFamily: FONTS.GilroyMedium || 'System',
    color: '#666666',
    textAlign: 'center',
    padding: 0,
  },
  impactMessage: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F0FFFE',
    paddingVertical: Metrix.VerticalSize(12),
    paddingHorizontal: Metrix.HorizontalSize(15),
    borderRadius: Metrix.HorizontalSize(8),
    marginBottom: Metrix.VerticalSize(25),
  },
  impactText: {
    fontSize: Metrix.FontSmall || 14,
    fontFamily: FONTS.GilroyMedium || 'System',
    fontWeight: '700',
    color: '#20B2AA',
  },
  organizationSection: {
    marginTop: Metrix.VerticalSize(10),
  },
  organizationLabel: {
    fontSize: Metrix.FontSmall || 14,
    fontFamily: FONTS.GilroyRegular || 'System',
    color: '#666666',
    marginBottom: Metrix.VerticalSize(12),
  },
  dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: Metrix.VerticalSize(15),
    paddingHorizontal: Metrix.HorizontalSize(15),
    borderRadius: Metrix.HorizontalSize(8),
    borderWidth: 1,
    borderColor: '#E5E5E5',
    backgroundColor: '#FAFAFA',
  },
  dropdownText: {
    fontSize: Metrix.FontSmall || 14,
    fontFamily: FONTS.GilroyRegular || 'System',
    color: '#333333',
    flex: 1,
  },
  dropdownOptions: {
    marginTop: Metrix.VerticalSize(5),
    backgroundColor: '#FFFFFF',
    borderRadius: Metrix.HorizontalSize(8),
    borderWidth: 1,
    borderColor: '#E5E5E5',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  dropdownOption: {
    paddingVertical: Metrix.VerticalSize(12),
    paddingHorizontal: Metrix.HorizontalSize(15),
    borderBottomWidth: 0.5,
    borderBottomColor: '#F0F0F0',
  },
  dropdownOptionText: {
    fontSize: Metrix.FontSmall || 14,
    fontFamily: FONTS.GilroyRegular || 'System',
    color: '#333333',
  },
});

export default ChooseGift;