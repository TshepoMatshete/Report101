 

import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL,
});

export const createReport = async (reportData) => {
  const response = await api.post('/report', reportData);
  return response.data;
};

export const getReports = async () => {
  const response = await api.get('/report');
  return response.data;
};
