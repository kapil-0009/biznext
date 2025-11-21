import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import apiClient from '../services/apiClient';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authToken, setAuthToken] = useState(null);
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  // Check if user is already logged in on app startup
  useEffect(() => {
    const bootstrapAsync = async () => {
      try {
        console.log('AuthContext: Checking for existing token...');
        const token = await AsyncStorage.getItem('authToken');
        const user = await AsyncStorage.getItem('userData');
        
        console.log('AuthContext: Token found:', !!token);
        if (token) {
          setAuthToken(token);
          setUserData(user ? JSON.parse(user) : null);
          setIsLoggedIn(true);
          console.log('AuthContext: User restored');
        } else {
          console.log('AuthContext: No token, showing login');
        }
      } catch (error) {
        console.log('AuthContext Error restoring token:', error);
      } finally {
        setIsLoading(false);
      }
    };

    bootstrapAsync();
  }, []);

  // Login with API
  const login = async (email, password) => {
    setError(null);
    console.log('AuthContext: Starting login with email:', email);
    try {
      console.log('AuthContext: Making API call to /user/login');
      const response = await apiClient.post('/user/login', {
        email,
        password,
      });

      console.log('AuthContext: API Response status:', response.status);
      console.log('AuthContext: API Response data:', response.data);

      const { token, data: user } = response.data;

      console.log('AuthContext: Token received:', !!token);
      console.log('AuthContext: User data:', user);

      // Store token and user data
      await AsyncStorage.setItem('authToken', token);
      await AsyncStorage.setItem('userData', JSON.stringify(user));

      setAuthToken(token);
      setUserData(user);
      setIsLoggedIn(true);

      console.log('AuthContext: Login successful, isLoggedIn set to true');
      return { success: true, data: response.data };
    } catch (err) {
      console.log('AuthContext: Login error - Full error:', err);
      console.log('AuthContext: Error response:', err.response?.data);
      console.log('AuthContext: Error message:', err.message);
      const errorMessage = err.response?.data?.message || err.message || 'Login failed. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  // Logout
  const logout = async () => {
    try {
      // Call logout API if available
      try {
        await apiClient.post('/user/logout');
      } catch (err) {
        console.log('Logout API error:', err);
      }

      // Clear storage
      await AsyncStorage.removeItem('authToken');
      await AsyncStorage.removeItem('userData');

      setAuthToken(null);
      setUserData(null);
      setIsLoggedIn(false);
      setError(null);
    } catch (error) {
      console.log('Error during logout:', error);
    }
  };

  // Get current auth token
  const getToken = () => authToken;

  // Update user data
  const updateUserData = async (newUserData) => {
    try {
      setUserData(newUserData);
      await AsyncStorage.setItem('userData', JSON.stringify(newUserData));
    } catch (error) {
      console.log('Error updating user data:', error);
    }
  };

  const value = {
    isLoggedIn,
    authToken,
    userData,
    isLoading,
    error,
    login,
    logout,
    getToken,
    updateUserData,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
