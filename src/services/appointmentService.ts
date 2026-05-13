import client from './api';

const USE_MOCK = process.env.REACT_APP_USE_MOCK !== 'false'; 

export const getAppointments = async () => {
  if (USE_MOCK) return []; 
  const res = await client.get('/appointments');
  return res.data;
};

export const bookAppointment = async (doctorId: string, hospitalId: string, slotTime: string) => {
  if (USE_MOCK) {
    return { success: true, appointmentId: 'APT_NEW' };
  }
  const res = await client.post('/appointments/book', { doctorId, hospitalId, slotTime });
  return res.data;
};