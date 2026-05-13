import client from './api';

const USE_MOCK = process.env.REACT_APP_USE_MOCK !== 'false'; // default: mock enabled unless explicitly 'false'

export const loginWithPassword = async (personalId: string, password: string) => {
  if (USE_MOCK) {
    return { success: true };
  }
  return client.post('/auth/login', { personalId, password });
};

export const verifyTOTP = async (personalId: string, code: string) => {
  if (USE_MOCK) {
    return { token: 'mock-jwt-token-123' };
  }
  const res = await client.post('/auth/totp', { personalId, totpCode: code });
  return res.data;
};

export const getProfile = async () => {
  if (USE_MOCK) return null; 
  const res = await client.get('/profile');
  return res.data;
};