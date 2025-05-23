import './Admin.css';
import Header from '../../components/Header';
import SidebarByUser from '../../components/SidebarByUser';
import { useEffect, useState } from 'react';
import InfoCard from '../../components/InfoCard';
import SuccMsg from '../../components/SuccMsg';
import axios from 'axios';

export default function Admin() {
  const [user, setUser] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [counts, setCounts] = useState({
    students: 0,
    teachers: 0,
    companies: 0,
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
      
      // Fetch students count
      const studentsRes = await axios.get(`${baseURL}liste-etudiants`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      // Fetch teachers count
      const teachersRes = await axios.get(`${baseURL}liste-enseignants`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      
      // Fetch companies count
      const companiesRes = await axios.get(`${baseURL}liste-entreprises`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      setCounts({
        students: studentsRes.data.count || 0,
        teachers: teachersRes.data.count || 0,
        companies: companiesRes.data.count || 0,
      });
      
    } catch (error) {
      console.error('Erreur lors du chargement des comptes:', error);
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

      const endpoint =
        role === 'Students'
          ? `${baseURL}liste-etudiants`
          : role === 'Teachers'
          ? `${baseURL}liste-enseignants`
          : '';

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
        fetchCounts(); // Refresh counts after upload
      } catch (err) {
        alert('Erreur: ' + (err.response?.data?.error || err.message));
      }
    };

    input.click();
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

          {/* Top Info Cards */}
          <div className="Info-cards-row">
            <InfoCard
              title="Students"
              value={counts.students}
              buttons={['Upload List', 'Student to team', 'View Teams']}
              onUpload={() => handleUpload('Students')}
            />
            <InfoCard
              title="Teachers"
              value={counts.teachers}
              buttons={['Upload List', 'Student to team', 'View Teams']}
              onUpload={() => handleUpload('Teachers')}
            />
            <InfoCard
              title="Companies"
              value={counts.companies}
              buttons={['Upload List', 'Student to team']}
              onUpload={() => handleUpload('Companies')}
            />
          </div>
        </div>
      </div>
    </div>
  );
}