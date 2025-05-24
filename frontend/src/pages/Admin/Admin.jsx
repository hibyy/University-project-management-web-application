import './Admin.css';
import Header from '../../components/Header';
import SidebarByUser from '../../components/SidebarByUser';
import { useEffect, useState } from 'react';
import InfoCard from '../../components/InfoCard';
import SuccMsg from '../../components/SuccMsg';
import axios from 'axios';
import StudentList from '../../components/StudentList';
import TeacherList from '../../components/TeacherList';
import CompanyList from '../../components/CompanyList';

export default function Admin() {
  const [user, setUser] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [counts, setCounts] = useState({
    students: 0,
    teachers: 0,
    companies: 0,
  });
  const [showList, setShowList] = useState({
    students: false,
    teachers: false,
    companies: false
  });

  const baseURL = process.env.REACT_APP_API_URL;

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    setUser(storedUser);
    fetchCounts();
  }, []);

  const fetchCounts = async () => {
    try {
      const token = localStorage.getItem('token');

      const [studentsRes, teachersRes, companiesRes] = await Promise.all([
        axios.get(`${baseURL}count-students`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${baseURL}count-teachers`, { headers: { Authorization: `Bearer ${token}` } }),
        axios.get(`${baseURL}count-companies`, { headers: { Authorization: `Bearer ${token}` } })
      ]);

      setCounts({
        students: studentsRes.data.count || 0,
        teachers: teachersRes.data.count || 0,
        companies: companiesRes.data.count || 0,
      });
    } catch (error) {
      console.error('Error loading counts:', error);
    }
  };

  const handleUpload = async (role) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.xlsx, .xls';

    input.onchange = async (e) => {
      const file = e.target.files[0];
      if (!file) return;

      const formData = new FormData();
      formData.append('file', file);

      const endpointMap = {
        'Students': `${baseURL}liste-etudiants`,
        'Teachers': `${baseURL}liste-enseignants`,
        'Companies': `${baseURL}liste-entreprises`
      };

      const endpoint = endpointMap[role];
      if (!endpoint) return alert('Unsupported role');

      try {
        const res = await axios.post(endpoint, formData, {
          headers: {
            'Content-Type': 'multipart/form-data',
            Authorization: `Bearer ${localStorage.getItem('token')}`,
          },
          withCredentials: true,
        });
        setSuccessMessage(res.data.message);
        fetchCounts();
      } catch (err) {
        alert('Error: ' + (err.response?.data?.error || err.message));
      }
    };

    input.click();
  };

  const toggleList = (listType) => {
    setShowList(prev => ({
      ...prev,
      [listType]: !prev[listType]
    }));
  };

  return (
    <div className="admincontainer">
      <SidebarByUser role="admin" />
      {successMessage && (
        <SuccMsg
          message={successMessage}
          duration={3000}
          onClose={() => setSuccessMessage('')}
        />
      )}
      <div className="adminwrapper">
        <div className="adwrapper">
          <Header
            page="Dashboard"
            userrole="Admin"
            username={user?.nom + ' ' + user?.prenom}
          />

          <div className="Info-cards-row">
            <InfoCard
              title="Students"
              value={counts.students}
              buttons={['Upload List', 'View List']}
              onUpload={() => handleUpload('Students')}
              onView={() => toggleList('students')}
            />
            <InfoCard
              title="Teachers"
              value={counts.teachers}
              buttons={['Upload List', 'View List']}
              onUpload={() => handleUpload('Teachers')}
              onView={() => toggleList('teachers')}
            />
            <InfoCard
              title="Companies"
              value={counts.companies}
              buttons={['Upload List', 'View List']}
              onUpload={() => handleUpload('Companies')}
              onView={() => toggleList('companies')}
            />
          </div>

          {showList.students && (
            <div className="modal-overlay" onClick={() => toggleList('students')}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="modal-close" onClick={() => toggleList('students')}>
                  &times;
                </span>
                <StudentList />
              </div>
            </div>
          )}

          {showList.teachers && (
            <div className="modal-overlay" onClick={() => toggleList('teachers')}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="modal-close" onClick={() => toggleList('teachers')}>
                  &times;
                </span>
                <TeacherList />
              </div>
            </div>
          )}

          {showList.companies && (
            <div className="modal-overlay" onClick={() => toggleList('companies')}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <span className="modal-close" onClick={() => toggleList('companies')}>
                  &times;
                </span>
                <CompanyList />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}