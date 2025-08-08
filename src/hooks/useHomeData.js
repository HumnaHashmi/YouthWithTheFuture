import { useState, useEffect } from 'react';
import {COLORS} from '../constants';
export const useHomeData = () => {
  const [books, setBooks] = useState([]);
  const [freshReads, setFreshReadBooks] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with actual API calls
    const mockBooks = [
      {
        id: 1,
        title: 'Youth and mental health issues',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book1.png'),
        category: 'Free'
      },
      {
        id: 2,
        title: 'Youth With a Future Overcoming.....',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book2.png'),
        category: 'Free'
      },
      {
        id: 3,
        title: '8 Core Values Of Leadership',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book3.jpg'),
        category: 'Free'
      },
      {
        id: 4,
        title: 'Our 2018 Leadership Workshop Magazine',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book4.png'),
        category: 'Free'
      },
      {
        id: 5,
        title: 'Learning from the Past to Transform....',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book5.png'),
        category: 'Free'
      },
      {
        id: 6,
        title: 'Guidance to transformational....',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book6.png'),
        category: 'Free'
      },
      {
        id: 7,
        title: 'Youth and mental health issues',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book7.jpg'),
        category: 'Free'
      },
      {
        id: 8,
        title: 'Youth With a Future Overcoming.....',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book8.png'),
        category: 'Free'
      },
      {
        id: 9,
        title: '8 Core Values Of Leadership',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book9.jpg'),
        category: 'Paid'
      }
    ];

   const mockFreshRead = [
  {
    id: 1,
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit do',
    cover: require('../Assets/images/freshread1.png'), 
    bgColor: 'rgba(110, 95, 244, 0.85)',
  },
  {
    id: 2,
    description: 'Lorem ipsum dolor sit amet consectetur adipiscing elit do',
    cover: require('../Assets/images/freshread1.png'),
    bgColor: COLORS.secondary, // Use a color constant from your constants file
  },
];


    const mockEvents = [
      {
        id: 1,
        title: 'Summer Workshop',
        image: require('../Assets/images/upcomingevent1.jpg'),
        date: 'Date: July 12, 2025'
      },
      {
        id: 2,
        title: 'Leadership Workshop',
        image: require('../Assets/images/upcomingevent2.jpg'),
        date: 'Date: July 20, 2025'
      }
    ];

    setTimeout(() => {
      setBooks(mockBooks);
      setFreshReadBooks(mockFreshRead);
      setUpcomingEvents(mockEvents);
      setLoading(false);
    }, 1000);
  }, []);

  return {
    books,
    freshReads,
    upcomingEvents,
    loading
  };
};