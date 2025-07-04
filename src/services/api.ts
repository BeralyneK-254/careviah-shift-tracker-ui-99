import axios from 'axios';

const API_BASE_URL = 'https://care-giver.devsinkenya.com/api';

export const API_ENDPOINTS = {
  // Authentication endpoints
  LOGIN: '/login',
  REGISTER: '/user/register',
  
  // Schedule endpoints
  ALL_SCHEDULES: '/user/schedules',
  TODAY_SCHEDULES: '/user/schedules/today',
  UPCOMING_SCHEDULES: '/user/schedules/upcoming',
  MISSED_SCHEDULES: '/user/schedules/missed',
  TODAY_COMPLETED_SCHEDULES: '/user/schedules/completed/today',
  SCHEDULE_DETAILS: '/user/schedules',
  START_VISIT: '/user/schedules',
  END_VISIT: '/user/schedules',
  UPDATE_TASK_STATUS: '/tasks',
  SCHEDULE_STATUS: '/api/user/schedules', // Base endpoint for status updates
} as const;

export const apiRequest = async (url: string, options: any = {}) => {
  try {
    const response = await axios({
      method: options.method || 'GET',
      url: `${API_BASE_URL}${url}`,
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      data: options.body ? options.body : null,
    });

    return response.data;
  } catch (error: any) {
    console.error('API request failed:', error);
    throw error;
  }
};
