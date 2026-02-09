import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '';

export const getAllProducts = async () => {
  try {
    const response = await axios.get(`${API_URL}/products`);
    return response.data;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
};

export const getProductById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/products/${id}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
};

export const calculateVAT = async (productIds) => {
  try {
    const response = await axios.post(`${API_URL}/products/calculate-vat`, {
      productIds
    });
    return response.data;
  } catch (error) {
    console.error('Error calculating VAT:', error);
    throw error;
  }
};