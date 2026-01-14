// services/api.ts

import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api', // This should be your backend server's URL
});

export const addTeamMember = async (email: string, role: string) => {
  try {
    const response = await api.post('/team-members', { email, role });
    return response.data;
  } catch (error) {
    console.error('Error adding team member:', error);
    throw error;
  }
};