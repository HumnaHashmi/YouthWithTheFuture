import { View, Text, SafeAreaView, StyleSheet, FlatList, TouchableOpacity, ScrollView, Image } from 'react-native';
import { React, useState } from 'react';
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
const MyBooks = () => {
  const { books, loading } = useHomeData();
  const [completedBooks, setCompletedBooks] = useState(new Set());
  const [showModal, setShowModal] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false)
const [submittedFeedbacks, setSubmittedFeedbacks] = useState(new Map());

  const handleMarkCompletePress = (book) => {
    setSelectedBook(book);
    setShowModal(true);
  };

  const [searchQuery, setSearchQuery] = useState("");
  const [filteredBooks, setFilteredBooks] = useState(books);

  const handleSearch = (query) => {
    setSearchQuery(query); // store what user typed
    if (!query.trim()) {
      // nothing typed → show all books
      setFilteredBooks(books);
      return;
    }
    const lower = query.toLowerCase();
    const results = books.filter(
      (b) =>
        b.title.toLowerCase().includes(lower) ||
        b.author.toLowerCase().includes(lower)
    );
    setFilteredBooks(results);
  };

  const confirmMarkComplete = () => {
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
  };

  const cancelMarkComplete = () => {
    setShowModal(false);
    setSelectedBook(null);
  };

  const handleRemove = (bookId) => {
    // Add your remove logic here
    console.log('Remove book:', bookId);
  };

  const isCompleted = (bookId) => completedBooks.has(bookId);

  const handleFeedbackPress = (book) => {
    setSelectedBook(book);
    setShowFeedback(true);
  };

  const closeFeedbackModal = () => {
    setSelectedBook(null)
    setShowFeedback(false)
  }

  const handleFeedbackSubmit = (feedback, isPublic) => {
  if (selectedBook) {
    setSubmittedFeedbacks(prev => new Map(prev).set(selectedBook.id, {
      feedback,
      isPublic
    }));
  }

  closeFeedbackModal();
  Toast.show({
    type: 'success',
    text1: 'Thank you!',
    text2: 'Your feedback has been submitted.',
    position: 'bottom',
  });
};


  const renderBookItem = ({ item }) => {
    const completed = isCompleted(item.id);

    return (
      <View style={styles.bookRow}>
        {/* Book image */}
        <View style={styles.bookCardContainer}>
          <BookCard book={item} showInfo={false} />
        </View>

        {/* Book details */}
        <View style={styles.bookDetails}>
          <View style={styles.titleRow}>
            {completed ? (
              <TouchableOpacity style={styles.icon} onPress={() => handleFeedbackPress(item)}>
                <MaterialCommunityIcons
                  name="comment-question-outline"
                  size={25}
                  color={COLORS.primaryText}
                />
              </TouchableOpacity>
            ) : (
              <Text style={styles.titleRow} numberOfLines={3}></Text>
            )}
            <Text style={styles.bookTitle}>{item.title}</Text>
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
                  onPress={() => {
                    Toast.show({
                      type: 'success',
                      text1: 'Removed',
                      text2: 'Book removed from your list.',
                      position: 'bottom',
                    });
                    handleRemove(item.id);
                  }}
                >
                  <Trash
                    name='trash'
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
      {loading ? (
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
          <SearchComp style={styles.search} 
            onSearch={handleSearch}
          />

          {/* Content area - no results or books */}
          {searchQuery.trim() && filteredBooks.length === 0 ? (
            <View style={styles.noResultContainer}>
              <Image source={noResult} style={styles.noResult} />
              <Text style={styles.noResultText}>No Result Found</Text>
            </View>
          ) : (
            <View style={styles.booksContainer}>
              {(searchQuery.trim() ? filteredBooks : books).map((item, index) => (
                <View key={item.id.toString()}>
                  {renderBookItem({ item })}
                  {index < (searchQuery.trim() ? filteredBooks : books).length - 1 && (
                    <View style={styles.divider} />
                  )}
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      )}

      <ConfirmationModal
        visible={showModal}
        onClose={cancelMarkComplete}
        onConfirm={confirmMarkComplete}
        title="Mark as Completed?"
        message={
          selectedBook 
            ? (
              <Text>Are you sure you want to mark {"\n"}
              <Text style={{color:COLORS.primary}}>"{selectedBook.title}"</Text> {""}
                as completed?</Text>
            ) : ""
        }
        confirmText="Yes"
      />
      
    <FeedbackModal
  visible={showFeedback}
  onClose={closeFeedbackModal}
  onSubmit={handleFeedbackSubmit}
  book={selectedBook}
  isReadOnly={selectedBook ? submittedFeedbacks.has(selectedBook.id) : false}
  existingFeedback={selectedBook ? submittedFeedbacks.get(selectedBook.id) : null}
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
    flexDirection: 'row-reverse',
    alignItems: 'center',
    marginLeft: Metrix.HorizontalSize(50)
  },
  icon: {
    width: Metrix.HorizontalSize(40),
    height: Metrix.VerticalSize(40),
    borderRadius: Metrix.Radius,
    backgroundColor: COLORS.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Metrix.HorizontalSize(10),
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