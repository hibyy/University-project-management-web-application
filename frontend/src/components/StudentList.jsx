import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './StudentList.css';
import userimage from '../images/User.png';
import { OrangeCircleIcon, BlueCircleIcon } from '../icons/projectIcons';
import { useNavigate } from 'react-router-dom';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudentsWithoutTeam = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.REACT_APP_API_URL}admin/students-without-team`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log('API Response:', response.data); // Debugging log
        if (response.data && response.data.students) {
          setStudents(response.data.students);
        } else {
          console.warn('No students data found in response:', response.data);
        }
      } catch (error) {
        console.error('Error fetching students without team:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentsWithoutTeam();
  }, []);

  const handleAffectToTeam = (studentId) => {
    navigate(`/affect-student-to-team/${studentId}`);
  };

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
              {!student.team && (
                <button onClick={() => handleAffectToTeam(student.id)}>Affect to Team</button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;