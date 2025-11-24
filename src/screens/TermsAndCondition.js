import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { COLORS, FONTS, Metrix } from '../constants';
import GoBack from '../components/ui/GoBack';
import { useGetSetupQuery } from '../api/mainApi';
import RenderHtml from 'react-native-render-html';
import { useWindowDimensions } from 'react-native';
import Toast from 'react-native-toast-message';

const TermsConditions = () => {
  const { width } = useWindowDimensions();
  const { data, isLoading, error } = useGetSetupQuery(2); // 2 = Terms & Conditions

  useEffect(() => {
    if (error) {
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to load Terms & Conditions',
        position: 'bottom',
      });
    }
  }, [error]);

  if (isLoading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <GoBack />
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <GoBack />
        </View>


        {data?.data?.bodyHtml ? (
          <RenderHtml
            contentWidth={width - Metrix.HorizontalSize(40)}
            source={{ html: data.data.bodyHtml }}
            tagsStyles={tagsStyles}
          />
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No terms & conditions available</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

const tagsStyles = {
  h1: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.primaryText || '#1A1A1A',
    marginBottom: Metrix.VerticalSize(20),
  },
  h2: {
    fontSize: Metrix.FontLarge,
    fontFamily: FONTS.GilroySemiBold,
    fontWeight: '700',
    color: COLORS.primaryText || '#1A1A1A',
    marginTop: Metrix.VerticalSize(20),
    marginBottom: Metrix.VerticalSize(12),
  },
  h3: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroySemiBold,
    fontWeight: '700',
    color: COLORS.primaryText || '#1A1A1A',
    marginTop: Metrix.VerticalSize(15),
    marginBottom: Metrix.VerticalSize(10),
  },
  p: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.secondaryText || '#666666',
    lineHeight: Metrix.VerticalSize(22),
    marginBottom: Metrix.VerticalSize(15),
    textAlign: 'justify',
  },
  ul: {
    marginBottom: Metrix.VerticalSize(15),
  },
  li: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.secondaryText || '#666666',
    lineHeight: Metrix.VerticalSize(22),
    marginBottom: Metrix.VerticalSize(8),
  },
  strong: {
    fontFamily: FONTS.GilroySemiBold,
    fontWeight: '700',
  },
  em: {
    fontStyle: 'italic',
  },
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: Metrix.VerticalSize(10),
    paddingBottom: Metrix.VerticalSize(5),
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: Metrix.HorizontalSize(20),
    paddingBottom: Metrix.VerticalSize(30),
  },
  title: {
    fontSize: Metrix.FontExtraLarge,
    fontFamily: FONTS.GilroyBold,
    fontWeight: '700',
    color: COLORS.primaryText || '#1A1A1A',
    marginBottom: Metrix.VerticalSize(30),
    marginTop: Metrix.VerticalSize(10),
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Metrix.VerticalSize(100),
  },
  loadingText: {
    marginTop: Metrix.VerticalSize(10),
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.primaryText,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: Metrix.VerticalSize(100),
  },
  emptyText: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.secondaryText,
  },
});

export default TermsConditions;