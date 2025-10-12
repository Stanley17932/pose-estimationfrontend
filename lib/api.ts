import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const uploadVideo = async (file: File, activityType: string) => {
  const formData = new FormData();
  formData.append('file', file);

  const response = await axios.post(`${API_URL}/api/upload?activity_type=${activityType}`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });

  return response.data;
};

export const getVideoUrl = (jobId: string) => {
  return `${API_URL}/api/video/${jobId}`;
};

export const getCsvUrl = (jobId: string) => {
  return `${API_URL}/api/csv/${jobId}`;
};

export const cleanupFiles = async (jobId: string) => {
  await axios.delete(`${API_URL}/api/cleanup/${jobId}`);
};