import React, { createContext } from 'react';
import apiClient from '../services/apiClient';

export const APIContext = createContext();

export const APIProvider = ({ children }) => {
  // ============ USER ENDPOINTS ============

  // Get user profile
  const getUserProfile = async () => {
    try {
      const response = await apiClient.get('/user/profile');
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Get profile error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Failed to fetch profile' };
    }
  };

  // Update user profile
  const updateUserProfile = async (profileData) => {
    try {
      const response = await apiClient.put('/user/profile', profileData);
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Update profile error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Failed to update profile' };
    }
  };

  // ============ WALLET ENDPOINTS ============

  // Get wallet balance
  const getWalletBalance = async () => {
    try {
      const response = await apiClient.get('/wallet/balance');
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Get wallet balance error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Failed to fetch wallet balance' };
    }
  };

  // Get wallet transactions
  const getWalletTransactions = async (page = 1, limit = 20) => {
    try {
      const response = await apiClient.get(`/wallet/transactions?page=${page}&limit=${limit}`);
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Get transactions error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Failed to fetch transactions' };
    }
  };

  // Topup wallet
  const topupWallet = async (amount, paymentMethod) => {
    try {
      const response = await apiClient.post('/wallet/topup', {
        amount,
        paymentMethod,
      });
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Topup error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Failed to topup wallet' };
    }
  };

  // ============ SERVICES ENDPOINTS ============

  // Get available services
  const getServices = async () => {
    try {
      const response = await apiClient.get('/services');
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Get services error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Failed to fetch services' };
    }
  };

  // Mobile recharge
  const mobileRecharge = async (mobileNumber, operator, amount) => {
    try {
      const response = await apiClient.post('/services/mobile-recharge', {
        mobileNumber,
        operator,
        amount,
      });
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Mobile recharge error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Mobile recharge failed' };
    }
  };

  // Electricity bill payment
  const payElectricityBill = async (consumerNumber, amount, billType) => {
    try {
      const response = await apiClient.post('/services/electricity-bill', {
        consumerNumber,
        amount,
        billType,
      });
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Electricity bill error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Electricity bill payment failed' };
    }
  };

  // ============ BANKING ENDPOINTS ============

  // Get balance enquiry
  const getBalanceEnquiry = async () => {
    try {
      const response = await apiClient.get('/banking/balance-enquiry');
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Balance enquiry error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Failed to fetch balance' };
    }
  };

  // Money transfer
  const moneyTransfer = async (recipientAccount, amount, description) => {
    try {
      const response = await apiClient.post('/banking/money-transfer', {
        recipientAccount,
        amount,
        description,
      });
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Money transfer error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Money transfer failed' };
    }
  };

  // ============ QR CODE ENDPOINTS ============

  // Generate QR code
  const generateQRCode = async (amount, description) => {
    try {
      const response = await apiClient.post('/qr/generate', {
        amount,
        description,
      });
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Generate QR error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Failed to generate QR code' };
    }
  };

  // Get QR transactions
  const getQRTransactions = async () => {
    try {
      const response = await apiClient.get('/qr/transactions');
      return { success: true, data: response.data };
    } catch (error) {
      console.log('Get QR transactions error:', error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'Failed to fetch QR transactions' };
    }
  };

  // ============ GENERIC API CALL ============

  // For any custom API call
  const apiCall = async (method, endpoint, data = null, config = {}) => {
    try {
      let response;
      if (method === 'GET') {
        response = await apiClient.get(endpoint, config);
      } else if (method === 'POST') {
        response = await apiClient.post(endpoint, data, config);
      } else if (method === 'PUT') {
        response = await apiClient.put(endpoint, data, config);
      } else if (method === 'DELETE') {
        response = await apiClient.delete(endpoint, config);
      } else if (method === 'PATCH') {
        response = await apiClient.patch(endpoint, data, config);
      }
      return { success: true, data: response.data };
    } catch (error) {
      console.log(`API error (${method} ${endpoint}):`, error.response?.data || error.message);
      return { success: false, error: error.response?.data?.message || 'API call failed' };
    }
  };

  const value = {
    // User
    getUserProfile,
    updateUserProfile,
    // Wallet
    getWalletBalance,
    getWalletTransactions,
    topupWallet,
    // Services
    getServices,
    mobileRecharge,
    payElectricityBill,
    // Banking
    getBalanceEnquiry,
    moneyTransfer,
    // QR
    generateQRCode,
    getQRTransactions,
    // Generic
    apiCall,
  };

  return <APIContext.Provider value={value}>{children}</APIContext.Provider>;
};
