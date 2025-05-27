import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './StudentList.css';
import userimage from '../images/User.png';
import { OrangeCircleIcon, BlueCircleIcon } from '../icons/projectIcons';
import { useNavigate } from 'react-router-dom';

const StudentList = (props) => {
  const { minMaxConfig } = props;
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedStudents, setSelectedStudents] = useState([]);
  const [teamLeader, setTeamLeader] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterNiveau, setFilterNiveau] = useState('');
  const [filterSpecialite, setFilterSpecialite] = useState('');
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [teams, setTeams] = useState([]);
  const [showLeaderDropdown, setShowLeaderDropdown] = useState(false);
  const [showTeamDropdown, setShowTeamDropdown] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudentsWithoutTeam = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.REACT_APP_API_URL}admin/students-without-team`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.data && response.data.students) {
          setStudents(response.data.students);
        }
      } catch (error) {
        console.error('Error fetching students without team:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudentsWithoutTeam();
  }, []);

  useEffect(() => {
    console.log('Students data:', students);
  }, [students]);

  useEffect(() => {
    console.log('Received minMaxConfig:', minMaxConfig);
  }, [minMaxConfig]);

  useEffect(() => {
    console.log('minMaxConfig prop received in StudentList:', minMaxConfig);
  }, [minMaxConfig]);

  useEffect(() => {
    const fetchTeams = async () => {
      try {
        const token = localStorage.getItem('token');
        const response = await axios.get(`${process.env.REACT_APP_API_URL}admin/teams`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (response.data && response.data.teams) {
          setTeams(response.data.teams);
        }
      } catch (error) {
        console.error('Error fetching teams:', error);
      }
    };

    fetchTeams();
  }, []);

  const handleSelectStudent = (studentId) => {
    setSelectedStudents((prev) =>
      prev.includes(studentId)
        ? prev.filter((id) => id !== studentId)
        : [...prev, studentId]
    );
  };

  const handleCreateTeam = async () => {
    if (!teamLeader) {
      alert('Please select a team leader.');
      return;
    }

    // Ensure all selected students have the same level and specialty
    const selectedStudentDetails = students.filter((student) =>
      selectedStudents.includes(student.id)
    );

    const niveau = selectedStudentDetails[0]?.niveau;
    console.log('Selected niveau:', niveau);

    const specialite = selectedStudentDetails[0]?.specialite;

    const isValid = selectedStudentDetails.every(
      (student) => student.niveau === niveau && student.specialite === specialite
    );

    if (!isValid) {
      alert('All selected students must have the same level and specialty.');
      return;
    }

    // Correctly access minMembers and maxMembers for the selected niveau
    const minMembers = minMaxConfig.niveau === String(niveau) ? parseInt(minMaxConfig.minMembers, 10) : 2;
    const maxMembers = minMaxConfig.niveau === String(niveau) ? parseInt(minMaxConfig.maxMembers, 10) : 6;

    console.log('Using minMembers:', minMembers, 'and maxMembers:', maxMembers);

    if (selectedStudents.length < minMembers || selectedStudents.length > maxMembers) {
      alert(`Team size must be between ${minMembers} and ${maxMembers} members.`);
      return;
    }

    try {
      const token = localStorage.getItem('token');
      console.log('Payload being sent to backend:', {
        memberIds: selectedStudents,
        leaderId: Number(teamLeader),
        niveau,
        specialite,
        minMembers,
        maxMembers,
      });
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}admin/create-team`,
        { memberIds: selectedStudents, leaderId: Number(teamLeader), niveau, specialite, minMembers, maxMembers },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(response.data.message || 'Team created successfully!');
      setSelectedStudents([]);
      setTeamLeader(null);
      setIsModalOpen(false);
      // Refresh the student list
      const updatedResponse = await axios.get(`${process.env.REACT_APP_API_URL}admin/students-without-team`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStudents(updatedResponse.data.students || []);
    } catch (error) {
      console.error('Error creating team:', error);
      alert('Failed to create team.');
    }
  };

  const handleAssignToTeam = async () => {
    if (!selectedTeam) {
      alert('Please select a team.');
      return;
    }

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post(
        `${process.env.REACT_APP_API_URL}admin/affect-student`,
        { studentId: selectedStudents[0], equipeId: selectedTeam },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(response.data.message || 'Student assigned to team successfully!');
      setSelectedStudents([]);
      setSelectedTeam(null);
      setIsAssignModalOpen(false);
      // Refresh the student list
      const updatedResponse = await axios.get(`${process.env.REACT_APP_API_URL}admin/students-without-team`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setStudents(updatedResponse.data.students || []);
    } catch (error) {
      console.error('Error assigning student to team:', error);
      alert('Failed to assign student to team.');
    }
  };

  const filteredStudents = students.filter((student) => {
    // Filter by niveau if set
    if (filterNiveau && student.niveau !== filterNiveau) return false;
  
    // Only apply specialite filter if niveau is 4 or 5 AND specialite filter is set
    if ((filterNiveau === '4' || filterNiveau === '5') && filterSpecialite) {
      // Case-insensitive comparison and handle null/undefined
      if (!student.specialite || student.specialite.toUpperCase() !== filterSpecialite.toUpperCase()) {
        return false;
      }
    }
    return true;
  });

  if (loading) {
    return <div>Loading...</div>;
  }

  if (students.length === 0) {
    return <div>No students found.</div>;
  }

  return (
    <div className="student-list">
      <h2>Student List</h2>
      <div className="filters">
        <label htmlFor="niveau">Filter by Niveau:</label>
        <select
          id="niveau"
          value={filterNiveau}
          onChange={(e) => setFilterNiveau(e.target.value)}
        >
          <option value="">All</option>
          <option value="2">2</option>
          <option value="3">3</option>
          <option value="4">4</option>
          <option value="5">5</option>
        </select>

        {(filterNiveau === '4' || filterNiveau === '5') && (
          <>
            <label htmlFor="specialite">Filter by Specialite:</label>
            <select
              id="specialite"
              value={filterSpecialite}
              onChange={(e) => setFilterSpecialite(e.target.value)}
            >
              <option value="">All</option>
              {[...new Set(
                students
                  .filter(student => student.niveau === '4' || student.niveau === '5')
                  .map(student => student.specialite)
              )].filter(Boolean).map(spec => (
                <option key={spec} value={spec}>{spec}</option>
              ))}
            </select>
          </>
        )}
      </div>

      <button
        className="create-team-btn"
        onClick={() => setIsModalOpen(true)}
        disabled={selectedStudents.length === 0}
      >
        Create Team
      </button>

      <button
        className="assign-team-btn"
        onClick={() => setIsAssignModalOpen(true)}
        disabled={selectedStudents.length !== 1} // Only allow if exactly one student is selected
      >
        Assign to Team
      </button>

      {isModalOpen && (
        <div className="modal">
          <h3>Create Team</h3>
          <p>Select a team leader:</p>
          <div className="custom-dropdown">
            <div
              className="custom-dropdown-selected"
              tabIndex={0}
              onClick={() => setShowLeaderDropdown((prev) => !prev)}
              onBlur={() => setShowLeaderDropdown(false)}
            >
              {teamLeader
                ? students.find((s) => s.id === teamLeader)?.name || 'Select leader'
                : 'Select leader'}
              <span className="custom-dropdown-arrow">▼</span>
            </div>
            {showLeaderDropdown && (
              <ul className="custom-dropdown-list">
                {selectedStudents.map((studentId) => {
                  const student = students.find((s) => s.id === studentId);
                  return (
                    <li
                      key={studentId}
                      className={teamLeader === studentId ? 'selected' : ''}
                      onMouseDown={() => {
                        setTeamLeader(studentId);
                        setShowLeaderDropdown(false);
                      }}
                    >
                      {student?.name}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button className="create-team-btn" onClick={handleCreateTeam}>Confirm</button>
            <button className="assign-team-btn" onClick={() => setIsModalOpen(false)}>Cancel</button>
          </div>
        </div>
      )}

      {isAssignModalOpen && (
        <div className="modal">
          <h3>Assign Student to Team</h3>
          <p>Select a team:</p>
          <select
            className="modal-select"
            value={selectedTeam || ''}
            onChange={(e) => setSelectedTeam(e.target.value)}
          >
            <option value="" disabled>Select team</option>
            {teams.map((team) => (
              <option key={team.id} value={team.id}>
                {team.name}
              </option>
            ))}
          </select>
          <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
            <button className="assign-team-btn" onClick={handleAssignToTeam}>Assign</button>
            <button className="create-team-btn" onClick={() => setIsAssignModalOpen(false)}>Cancel</button>
          </div>
        </div>
      )}

      <div className="studentlistcontainer">
        {filteredStudents.map((student, index) => (
          <div className="student" key={index}>
            <div className="profile">
              <input
                type="checkbox"
                checked={selectedStudents.includes(student.id)}
                onChange={() => handleSelectStudent(student.id)}
              />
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
              )}*/
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;