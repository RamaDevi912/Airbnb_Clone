import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getListings = async (searchParams = {}) => {
  try {
    const params = {};
    let endpoint = '/api/listings/';

    // Switch to search endpoint if search queries exist
    if (searchParams.where || searchParams.who) {
      endpoint = '/api/listings/search';
      if (searchParams.where) {
        params.location = searchParams.where;
      }
      if (searchParams.who) {
        const parsedGuests = parseInt(searchParams.who, 10);
        if (!isNaN(parsedGuests)) {
          params.guests = parsedGuests;
        }
      }
    }

    const response = await api.get(endpoint, { params });
    return response.data;
  } catch (error) {
    console.error('API Error in getListings:', error);
    throw error;
  }
};

export const getListingById = async (id) => {
  try {
    const response = await api.get(`/api/listings/${id}`);
    return response.data;
  } catch (error) {
    console.error('API Error in getListingById:', error);
    throw error;
  }
};

export const createBooking = async (bookingData) => {
  try {
    const response = await api.post('/api/bookings/', bookingData);
    return response.data;
  } catch (error) {
    console.error('API Error in createBooking:', error);
    throw error;
  }
};

export default api;
