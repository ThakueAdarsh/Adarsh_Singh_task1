import axios from 'axios';
const API_BASE = 'http://localhost:5000/api';
export const fetchCourses = () => axios.get(`${API_BASE}/courses`).then(r => r.data);
export const postContact = (payload) => axios.post(`${API_BASE}/contacts`, payload).then(r => r.data);