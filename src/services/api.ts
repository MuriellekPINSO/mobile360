import axios from 'axios';

const API_URL = process.env.API_URL || 'https://api.panorama360.app';

export const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// TODO: Implement API interceptors
// - Add authorization token
// - Handle error responses
// - Implement refresh token logic
