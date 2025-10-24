import { useState, useEffect } from 'react';
import {COLORS} from '../constants';

export const useHomeData = () => {
  const [books, setBooks] = useState([]);
  const [freshReads, setFreshReadBooks] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [mentor, setMentor]=useState([])
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with actual API calls
    const mockBooks = [
      {
        id: 1,
        title: 'Youth and mental health issues',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book1.png'),
         price: 0,
        isFree: true, 
        category: "devotional",
        genre: "devotional",
        tags: ["devotional", "spiritual"],
        url: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
            },
      {
        id: 2,
        title: 'Youth With a Future Overcoming.....',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book2.png'),
        price: 14,
        isFree: false, 
        category: "devotional",
        genre: "devotional",
        tags: ["devotional", "spiritual"],
        url: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
  
      },
      {
        id: 3,
        title: '8 Core Values Of Leadership',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book3.jpg'),
         price: 0,
        isFree: true, 
        category: "devotional",
        genre: "devotional",
        tags: ["devotional", "spiritual"],
        url: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
  
      },
      {
        id: 4,
        title: 'Our 2018 Leadership Workshop Magazine',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book4.png'),
        price: 0,
        isFree: true, 
        category: "devotional",
        genre: "devotional",
        tags: ["devotional", "spiritual"],
        url: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
  
      },
      {
        id: 5,
        title: 'Learning from the Past to Transform....',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book5.png'),
        price: 0,
        isFree: true, 
        category: "devotional",
        genre: "devotional",
        tags: ["devotional", "spiritual"],
        url: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
  
      },
      {
        id: 6,
        title: 'Guidance to transformational....',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book6.png'),
         price: 0,
        isFree: true, 
        category: "devotional",
        genre: "devotional",
        tags: ["devotional", "spiritual"],
        url: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
  
      },
      {
        id: 7,
        title: 'Youth and mental health issues',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book7.jpg'),
       price: 0,
      isFree: true, 
      category: "devotional",
      genre: "devotional",
      tags: ["devotional", "spiritual"],
        url: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
  
      },
      {
        id: 8,
        title: 'Youth With a Future Overcoming.....',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book8.png'),
        price: 0,
        isFree: true, 
        category: "devotional",
        genre: "devotional",
        tags: ["devotional", "spiritual"],
        url: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
  
      },
      {
        id: 9,
        title: '8 Core Values Of Leadership',
        author: 'Dr. Robert Former',
        cover: require('../Assets/images/book9.jpg'),
        price: 0,
        isFree: true, 
        category: "devotional",
        genre: "devotional",
        tags: ["devotional", "spiritual"],
        url: "https://www.gutenberg.org/files/1342/1342-h/1342-h.htm",
  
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
        title: 'Leadership Workshop',
        image: require('../Assets/images/upcomingevent2.jpg'),
        date: 'Date: July 20, 2025',
        category: 'workshop'
      },
      {
        id: 2,
        title: 'Leadership Workshop',
        image: require('../Assets/images/upcomingevent2.jpg'),
        date: 'Date: July 20, 2025',
        category: 'workshop'
      },
      {
        id:3,
        title:'Art Workshop',
        image:require('../Assets/images/upcomingevent3.jpg'),
        date: 'Date: July 20, 2025',
        category: 'event'

      },
      {
        id:4,
        title:'Business Conference',
        image:require('../Assets/images/upcomingevent4.jpg'),
        date: 'Date: July 20, 2025',
        category: 'conference'
      },
      {
        id:5,
        title:'Business Workshop',
        image:require('../Assets/images/upcomingevent5.jpg'),
        date: 'Date: July 20, 2025',
        category: 'workshop'

      },
      {
        id:3,
        title:'Leadership Workshop',
        image:require('../Assets/images/upcomingevent6.jpg'),
        date: 'Date: July 20, 2025',
        category: 'event'

      }
    
    ];
 const mockMentor=[
      {
        id:1,
        title:"Jason Rybak",
        image:require("../Assets/images/mentor1.jpg"),
        description:"Professor at Harvard",
        requested: true, // User has requested this mentor
        status: 'connected', // 'connected', 'pending', 'requested'
        email: 'jason.rybak@harvard.edu',
        phone: '111-222-333-4444'
      },
      {
        id:2,
        title:"Sarah Mitchell",
        image:require("../Assets/images/mentor2.jpg"),
        description:"Senior Engineer at Google",
        requested: true,
        status: 'pending',
        email: 'sarah.mitchell@google.com',
        phone: '222-333-444-5555'
      },
      {
        id:3,
        title:"Michael Chen",
        image:require("../Assets/images/mentor3.jpg"),
        description:"Data Scientist at Meta",
        requested: true,
        status: 'requested',
        email: 'michael.chen@meta.com',
        phone: '333-444-555-6666'
      },
      {
        id:4,
        title:"Emily Rodriguez",
        image:require("../Assets/images/mentor4.jpg"),
        description:"Product Manager at Amazon",
        requested: false, // Not requested yet
        status: 'available',
      },
      {
        id:5,
        title:"David Kim",
        image:require("../Assets/images/mentor5.jpg"),
        description:"UX Designer at Apple",
        requested: false,
        status: 'available',
      },
      {
        id:6,
        title:"Lisa Anderson",
        image:require("../Assets/images/mentor6.jpg"),
        description:"Marketing Director at Netflix",
        requested: false,
        status: 'available',
      },
      {
        id:7,
        title:"James Wilson",
        image:require("../Assets/images/mentor7.jpg"),
        description:"AI Researcher at OpenAI",
        requested: false,
        status: 'available',
      },
      {
        id:8,
        title:"Maria Garcia",
        image:require("../Assets/images/mentor8.jpg"),
        description:"Startup Founder & CEO",
        requested: false,
        status: 'available',
      },
      {
        id:9,
        title:"Robert Taylor",
        image:require("../Assets/images/mentor9.jpg"),
        description:"Professor at MIT",
        requested: false,
        status: 'available',
      },
      {
        id:10,
        title:"Jennifer Lee",
        image:require("../Assets/images/mentor9.jpg"),
        description:"Software Architect",
        requested: false,
        status: 'available',
      },
      {
        id:11,
        title:"Chris Brown",
        image:require("../Assets/images/mentor9.jpg"),
        description:"Financial Analyst",
        requested: false,
        status: 'available',
      },
      {
        id:12,
        title:"Amanda White",
        image:require("../Assets/images/mentor9.jpg"),
        description:"Cybersecurity Expert",
        requested: false,
        status: 'available',
      }
    ];
    setTimeout(() => {
      setBooks(mockBooks);
      setFreshReadBooks(mockFreshRead);
      setUpcomingEvents(mockEvents);
      setMentor(mockMentor)
      setLoading(false);
    }, 1000);
  }, []);

  return {
    books,
    freshReads,
    upcomingEvents,
    mentor,
    loading
  };
};