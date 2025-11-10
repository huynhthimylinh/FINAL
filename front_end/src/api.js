// api.js
const BASE_URL = 'http://127.0.0.1:8000/api';

/**
 * Gọi API với token nếu có
 * @param {string} endpoint - đường dẫn API, ví dụ '/login' hoặc '/courses'
 * @param {string} method - GET, POST, PUT, DELETE
 * @param {object|null} data - dữ liệu gửi đi (POST/PUT)
 * @returns {Promise<object>} - kết quả trả về dạng JSON
 */
export async function apiFetch(endpoint, method = 'GET', data = null) {
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
  };

  // thêm Authorization nếu có token
  const token = localStorage.getItem('token');
  if (token) {
    options.headers['Authorization'] = `Bearer ${token}`;
  }

  // thêm body nếu có dữ liệu
  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const res = await fetch(BASE_URL + endpoint, options);
    
    // nếu status >= 400, throw lỗi
    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || res.statusText);
    }

    return res.json();
  } catch (err) {
    console.error('API request error:', err);
    return { error: err.message };
  }
}

/**
 * Các hàm helper để gọi API riêng biệt (tuỳ chọn)
 */
export const login = (email, password) => apiFetch('/login', 'POST', { email, password });
export const getCourses = () => apiFetch('/courses', 'GET');
export const createCourse = (courseData) => apiFetch('/courses', 'POST', courseData);
export const updateCourse = (id, courseData) => apiFetch(`/courses/${id}`, 'PUT', courseData);
export const deleteCourse = (id) => apiFetch(`/courses/${id}`, 'DELETE');
