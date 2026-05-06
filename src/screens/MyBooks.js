import { View, Text, SafeAreaView, StyleSheet, FlatList, TouchableOpacity, ScrollView, Image } from 'react-native';
import { React, useState,useEffect } from 'react';
import SectionHeader from '../components/ui/SectionHeader';
import SearchComp from '../components/ui/SearchComp';
import { useHomeData } from '../hooks/useHomeData';
import BookCard from '../components/ui/BookCard';
import ConfirmationModal from '../components/ui/ConfirmationModal';
import { COLORS, Metrix, FONTS } from '../constants';
import GoBack from '../components/ui/GoBack';
import BookHeader from '../components/ui/CommonHeader';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FeedbackModal from '../components/ui/FeedbackModal';
import Ionicons from 'react-native-vector-icons/Ionicons'
import Trash from 'react-native-vector-icons/FontAwesome'
import noResult from '../Assets/images/noResult.png'
import { ActivityIndicator } from 'react-native';
import Toast from 'react-native-toast-message';
import { skipToken } from '@reduxjs/toolkit/query';

import { useMyBookPageListMutation,useUpdateUserBookStatusMutation,useAddBookReviewMutation,useGetUserBookReviewQuery } from '../api/mainApi';
const MyBooks = () => {
  const [completedBooks, setCompletedBooks] = useState(new Set());
  const [showModal, setShowModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false)

const [getMyBooks, { data: myBookData, isLoading: loadingMyBooks, error: myBookError }] =
  useMyBookPageListMutation();

 const [updateUserBookStatus, { isLoading: updatingStatus }] =
  useUpdateUserBookStatusMutation();

  const [addBookReview, { isLoading: loadingReviewBook }] = 
    useAddBookReviewMutation();

const {
  data: reviewData,
  isLoading: reviewLoading,
  isError: reviewError,
  refetch: refetchReview,
} = useGetUserBookReviewQuery(
  selectedBook ? { bookId: selectedBook.id, userId: 0 } : skipToken
);
const isSameBook = reviewData?.data?.bookId === selectedBook?.id;


    const fetchMyBooks = async () => {
    const payload = {
      pageNumber: 1,
      pageSize: 100,
      recordCount: 0,
      searchTerm: "",
      bookTypeId: 0,
      eventTypeId: 0,
      filterTypeId: 0,
      storyTypeId: 0,
      userId: 1, 
    };

    try {
      const result = await getMyBooks(payload).unwrap();
      return result;
    } catch (error) {
      console.error('Error fetching books:', error);
      throw error;
    }
  };



  // Initial fetch on mount
  useEffect(() => {
    fetchMyBooks();
  }, []);

const books = myBookData?.data?.list || [];

const handleMarkCompletePress = (book) => {
  console.log('Pressed book:', book);
  setSelectedBook(book);
  setShowModal(true);
};


  const [searchTerm, setSearchTerm] = useState("");



  const confirmMarkComplete = async () => {

if (!selectedBook) {
    console.warn('No selected book!'); // <-- safety check
    return;
  }
  console.log("Book ID to mark complete:", selectedBook.id);
      try {
       await updateUserBookStatus({
        userId: 0, // set the correct userId here
        bookId: selectedBook.id,
        status: 1,
      }).unwrap();
      console.log('Book marked as completed:', selectedBook.id);
      const res=await fetchMyBooks();
      console.log(res,'updated my books after marking complete');
      if (selectedBook) {
        setCompletedBooks(prev => new Set([...prev, selectedBook.id]));
      }
      setShowModal(false);
      setSelectedBook(null);
      Toast.show({
        type: 'success',
        text1: 'Success',
        text2: 'Book marked as completed!',
        position: 'bottom',
      });
      setTimeout(() => {
        setSelectedBook(selectedBook);
        setShowFeedback(true);
      }, 600);
    } catch (error) {
      console.error('Error updating book status:', error);
    }

   
  };

  const cancelMarkComplete = () => {
    setShowModal(false);
    setSelectedBook(null);
  };

const handleRemove = async (item) => {
      console.log('Book removed:', item.id);

  try {
    await updateUserBookStatus({
      userId: 0,
      bookId: item.id,
      status: 2,
    }).unwrap();


    const res = await fetchMyBooks();
    console.log(res, 'updated books after removal');

    Toast.show({
      type: 'success',
      text1: 'Removed',
      text2: 'Book removed from your list.',
      position: 'bottom',
    });
  } catch (error) {
    console.error('Error removing book:', error);
  }
};



  const handleFeedbackPress = (book) => {

    setShowFeedback(false)
    setSelectedBook(null)

    setTimeout(()=>{
      setSelectedBook(book);
      setShowFeedback(true)

    },0)

  };

  const closeFeedbackModal = () => {
    setSelectedBook(null)
    setShowFeedback(false)
  }

  const handleFeedbackSubmit = async (feedback, isPublic) => {
    if (!selectedBook) return;

    try {
      const reviewPayload = {
        bookId: selectedBook.id,
        userId: 0,
        review: feedback,
        isCommunityShared: isPublic,
      };

      // ✅ MUST await
      const res = await addBookReview(reviewPayload).unwrap();
      console.log(res, 'res of add book');

      // ✅ wait for fresh review
      await refetchReview();

      console.log('Book review submitted successfully');

      closeFeedbackModal();

      Toast.show({
        type: 'success',
        text1: 'Thank you!',
        text2: 'Your feedback has been submitted.',
        position: 'bottom',
      });
    } catch (error) {
      console.error('Error submitting book review:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Failed to submit feedback.',
        position: 'bottom',
      });
    }
  };
  


  const renderBookItem = ({ item }) => {
    const completed =item.status===1;
    return (
      <View style={styles.bookRow}>
        {/* Book image */}
        <View style={styles.bookCardContainer}>
          <BookCard book={item} showInfo={false} />
        </View>

        {/* Book details */}
        <View style={styles.bookDetails}>
          <View style={styles.titleRow}>
            <Text
              style={styles.bookTitle}
              numberOfLines={3}
              ellipsizeMode="tail"
            >
              {item.title}
            </Text>
            {completed && (
              <TouchableOpacity
                style={styles.icon}
                onPress={() => handleFeedbackPress(item)}
              >
                <MaterialCommunityIcons
                  name={
                    isSameBook
                      ? 'comment-check-outline'
                      : 'comment-question-outline'
                  }
                  size={25}
                  color={COLORS.primaryText}
                />
              </TouchableOpacity>
            )}
          </View>

          <Text style={styles.bookAuthor}>{item.author}</Text>

          {/* Completion badge */}
          {completed && (
            <View style={styles.completedBadge}>
              <Ionicons
                name="checkmark"
                size={15}
                color={COLORS.white}
                style={styles.checkmarkComplete}
              />
              <Text style={styles.completedText}>Completed</Text>
            </View>
          )}

          <View style={styles.actionsRow}>
            {/* Show Mark As Complete button only if not completed */}
            {!completed && (
              <>
                <TouchableOpacity
                  style={styles.markCompleteBtn}
                  onPress={() => handleMarkCompletePress(item)}
                  disabled={updatingStatus}
                >
                  <Ionicons
                    name="checkmark"
                    size={15}
                    color={COLORS.primary}
                    style={styles.checkmarkCircle}
                  />
                  <Text style={styles.markCompleteText}>
                    Mark as{'\n'}Complete
                  </Text>
                </TouchableOpacity>

                {/* Divider only if Mark As Complete is shown */}
                <View style={styles.verticalDivider} />

                {/* Remove button only if not completed */}
                <TouchableOpacity
                  style={styles.removeBtn}
                  onPress={() => handleRemove(item)}
                >
                  <Trash
                    name="trash"
                    size={20}
                    color={COLORS.error}
                    style={styles.trash}
                  />
                  <Text style={styles.removeText}>Remove</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <>
      {loadingMyBooks ? (
        <View style={styles.fullScreenLoadingContainer}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Header components */}
          <View style={styles.goBack}>
            <GoBack />
          </View>
          <BookHeader sectionTitle="My Books" showButton={false} />
          <SearchComp style={styles.search} onSearch={setSearchTerm} />

          {searchTerm.trim() ? (
            <View style={styles.noResultContainer}>
              <Image source={noResult} style={styles.noResult} />
              <Text style={styles.noResultText}>No Result Found</Text>
            </View>
          ) : (
            // <View style={styles.booksContainer}>
            //   {(searchTerm.trim() ? filteredBooks : books).map((item, index) => (
            //     <View key={item.id.toString()}>
            //       {renderBookItem({ item })}
            //       {index < (searchTerm.trim() ? filteredBooks : books).length - 1 && (
            //         <View style={styles.divider} />
            //       )}
            //     </View>
            //   ))}

            // </View>

            <FlatList
              data={
                books}
              renderItem={renderBookItem}
              keyExtractor={item => item.id.toString()}
              ItemSeparatorComponent={() => <View style={styles.divider} />}
              contentContainerStyle={{
                paddingHorizontal: Metrix.HorizontalSize(15),
                paddingBottom: Metrix.VerticalSize(20),
              }}
              showsVerticalScrollIndicator={false}
            />
          )}
        </ScrollView>
      )}

      <ConfirmationModal
        visible={showModal}
        onClose={cancelMarkComplete}
        onConfirm={confirmMarkComplete}
        title="Mark as Completed?"
        message={
          selectedBook ? (
            <Text>
              Are you sure you want to mark {'\n'}
              <Text style={{ color: COLORS.primary }}>
                "{selectedBook.title}"
              </Text>{' '}
              {''}
              as completed?
            </Text>
          ) : (
            ''
          )
        }
        confirmText="Yes"
        loading={updatingStatus}
        disabled={updatingStatus}
      />

      <FeedbackModal
        visible={showFeedback}
        onClose={closeFeedbackModal}
        onSubmit={handleFeedbackSubmit}
        book={selectedBook}
        loading={loadingReviewBook}
        disabled={loadingReviewBook}
        isReadOnly={isSameBook}
        existingFeedback={
          reviewData?.data
            ? {
                feedback: reviewData.data.review,
                isPublic: reviewData.data.isCommunityShared,
              }
            : null
        }
      />
    </>
  );
};

export default MyBooks;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  goBack: {
    paddingHorizontal: Metrix.HorizontalSize(15),
  },
  booksContainer: {
    paddingHorizontal: Metrix.HorizontalSize(15),
    paddingBottom: Metrix.VerticalSize(20),
  },
  bookRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  bookCardContainer: {
    width: Metrix.HorizontalSize(120),
  },
  bookDetails: {
    flex: 1,
    marginLeft: Metrix.HorizontalSize(15),
    justifyContent: 'flex-start',
    marginVertical: Metrix.VerticalSize(30),
  },
  bookTitle: {
    fontSize: Metrix.FontRegular,
    fontWeight: '700',
    fontFamily: FONTS.GilroyBold,
    color: COLORS.primaryText,
  },
  bookAuthor: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyRegular,
    color: COLORS.secondaryText,
    marginBottom: Metrix.VerticalSize(10),
  },
  completedBadge: {
    justifyContent: 'flex-start',
    flexDirection: 'row'
  },
  checkmarkComplete: {
    padding: Metrix.HorizontalSize(1),
    borderRadius: Metrix.HorizontalSize(8),
    borderWidth: 2,
    borderColor: COLORS.success,
    backgroundColor: COLORS.success,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Metrix.HorizontalSize(8),
  },
  completedText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.success,
  },
  actionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  markCompleteText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyMedium,
    color: COLORS.primary,
    textDecorationLine: 'underline',
  },
  removeBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Metrix.VerticalSize(6),
    paddingHorizontal: Metrix.HorizontalSize(10),
  },
  removeText: {
    fontSize: Metrix.FontSmall,
    fontFamily: FONTS.GilroyMedium,
    color: COLORS.error,
    textDecorationLine: 'underline'
  },
  buttonIcon: {
    marginRight: Metrix.HorizontalSize(4),
  },
  iconPlaceholder: {
    fontSize: 16,
    marginRight: Metrix.HorizontalSize(4),
  },
  divider: {
    marginVertical: Metrix.VerticalSize(15),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.lineColor
  },
  verticalDivider: {
    width: 0.5,
    height: '90%',
    backgroundColor: COLORS.lightGray,
    marginHorizontal: Metrix.HorizontalSize(8),
  },
titleRow: {
  flexDirection: 'row',       
  justifyContent: 'space-between', 
  alignItems: 'center',
  marginBottom: Metrix.VerticalSize(5),
},
bookTitle: {
  fontSize: Metrix.FontRegular,
  fontWeight: '700',
  fontFamily: FONTS.GilroyBold,
  color: COLORS.primaryText,
  flexShrink: 1,               
},
icon: {
  width: Metrix.HorizontalSize(40),
  height: Metrix.VerticalSize(40),
  borderRadius: Metrix.Radius,
  backgroundColor: COLORS.secondary,
  justifyContent: 'center',
  alignItems: 'center',
  marginLeft: Metrix.HorizontalSize(10), 
},

  markCompleteBtn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  checkmarkCircle: {
    padding: Metrix.HorizontalSize(1),
    borderRadius: Metrix.HorizontalSize(8),
    borderWidth: 2,
    borderColor: COLORS.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Metrix.HorizontalSize(8),
  },
  trash: {
    marginRight: Metrix.HorizontalSize(5)
  },
  fullScreenLoadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: COLORS.background || '#ffffff',
  },
  noResultContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Metrix.VerticalSize(50),
  },
  noResult: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
    marginBottom: Metrix.VerticalSize(10),
  },
  noResultText: {
    fontSize: Metrix.FontMedium,
    fontFamily: FONTS.GilroyBold,
    color: COLORS.darkGray,
  },
});