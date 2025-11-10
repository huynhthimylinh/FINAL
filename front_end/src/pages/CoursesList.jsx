// components/CourseList.js
import React, { useEffect, useState } from 'react';
import { apiFetch } from '../api';

export default function CourseList() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await apiFetch('/courses'); // chỉ cần endpoint
        // API trả về mảng trực tiếp
        setCourses(res);
      } catch (err) {
        console.error('Failed to fetch courses:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  if (loading) return <p>Loading courses...</p>;

  return (
    <div>
      <h2>Course Management</h2>
      <table border="1" cellPadding="5">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Teacher</th>
            <th>Start Date</th>
            <th>End Date</th>
          </tr>
        </thead>
        <tbody>
          {courses.length === 0 ? (
            <tr><td colSpan="5">No courses found.</td></tr>
          ) : (
            courses.map(course => (
              <tr key={course.id}>
                <td>{course.id}</td>
                <td>{course.title}</td>
                <td>{course.teacher}</td>
                <td>{course.start_date}</td>
                <td>{course.end_date}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
