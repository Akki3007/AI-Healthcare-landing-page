import axios from "axios";

const API_URL = "https://6a2107e4b1d0aaf32b4e9ec3.mockapi.io/landing-content";

export const getLandingContent = async () => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const submitContactForm = async (formData) => {
  try {
    const response = await axios.post(`${API_URL}/contact`, formData);
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

export const subscribeNewsletter = async (email) => {
  try {
    const response = await axios.post(`${API_URL}/subscribe`, { email });
    return response.data;
  } catch (error) {
    console.error(error);
    throw error;
  }
};

