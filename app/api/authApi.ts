import apiClient from './apiClient';

export const sendOtp = (phone: string) => {
  return apiClient.post('/trial/sendOtp', { phone });
};

export const verifyOtp = (phone: string, otp: string) => {
  return apiClient.post('/trial/verifyOtp', { phone, otp });
};
