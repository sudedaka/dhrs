import client from './api';

const USE_MOCK = process.env.REACT_APP_USE_MOCK !== 'false'; // default: mock enabled unless explicitly 'false'
export const sendRelayPayload = async (payload: {
  sessionId: string;
  encMedId: string;
  personalId: string;
  hpk: string;
}) => {
  if (USE_MOCK) {
    return { status: 'ACTIVE' };
  }
  const res = await client.post('/relay', payload);
  return res.data;
};

export const revokeSession = async (sessionId: string) => {
  if (USE_MOCK) {
    return { status: 'TERMINATED' };
  }
  const res = await client.post(`/sessions/${sessionId}/revoke`);
  return res.data;
};

export const getAccessLog = async () => {
  if (USE_MOCK) return [];

  const res = await client.get('/access-log');
  return res.data;
};