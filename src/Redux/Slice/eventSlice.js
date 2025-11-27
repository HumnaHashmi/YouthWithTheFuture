// src/store/eventSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  reservedEventIds: [], // Store IDs of reserved events
};

const eventSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    // Add event to reserved list
    reserveEvent: (state, action) => {
      const eventId = action.payload;
      if (!state.reservedEventIds.includes(eventId)) {
        state.reservedEventIds.push(eventId);
      }
    },
    
    // Remove event from reserved list (if user cancels)
    unreserveEvent: (state, action) => {
      const eventId = action.payload;
      state.reservedEventIds = state.reservedEventIds.filter(id => id !== eventId);
    },
    
    // Set multiple reserved events at once (useful for initial load from API)
    setReservedEvents: (state, action) => {
      state.reservedEventIds = action.payload;
    },
    
    // Clear all reservations
    clearReservations: (state) => {
      state.reservedEventIds = [];
    },
  },
});

export const { 
  reserveEvent, 
  unreserveEvent, 
  setReservedEvents, 
  clearReservations 
} = eventSlice.actions;


export default eventSlice.reducer;