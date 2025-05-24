import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './StudentList.css';
import userimage from '../images/User.png';
import { OrangeCircleIcon, BlueCircleIcon, MoreIcon } from '../icons/projectIcons';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.REACT_APP_API_URL}etudiants`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          
        console.log('Fetched students:', response.data.students); // Debugging log
        if (response.data && response.data.students) {
          setStudents(response.data.students);
        } else {
          console.warn('No students data found in response:', response.data);
        }
      } catch (error) {
        console.error('Error fetching students:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (students.length === 0) {
    return <div>No students found.</div>;
  }

  return (
    <div className="student-list">
      <h2>Student List</h2>
      <div className="studentlistcontainer">
        {students.map((student, index) => (
          <div className="student" key={index}>
            <div className="profile">
              <img src={userimage} alt="userimage" />
              <div className="info">
                <span><b>{student.name}</b></span>
                <p>{student.email}</p>
              </div>
            </div>
            <div className={`status ${student.isActive ? 'active' : ''}`}>
              {student.isActive ? (
                <>
                  <OrangeCircleIcon />
                  <span>Active</span>
                </>
              ) : (
                <>
                  <BlueCircleIcon />
                  <span>Inactive</span>
                </>
              )}
            </div>
            <div className="actions">
              <button>View</button>
              <button>Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;