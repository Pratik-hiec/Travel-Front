import React, { useState, useRef, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../context/AuthContext.jsx';
import './profile-dropdown.css';
import userIcon from '../../assets/images/user.png';

const ProfileDropdown = ({ user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();
  const { dispatch } = useContext(AuthContext);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogout = () => {
    // Dispatch logout action to clear auth context
    dispatch({ type: 'LOGOUT' });
    // Remove user from localStorage
    localStorage.removeItem('user');
    // Navigate to login page
    navigate('/login');
  };

  return (
    <div 
      className="profile-dropdown" 
      ref={dropdownRef}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <div className="profile-trigger" onClick={() => setIsOpen(!isOpen)}>
        <img src={user?.photo || userIcon} alt="user" className="user-avatar" />
      </div>
      
      {isOpen && (
        <div className="dropdown-menu">
          <div className="dropdown-item" onClick={() => navigate('/profile')}>
            <i className="ri-user-line"></i>
            My Profile
          </div>
          <div className="dropdown-item" onClick={() => navigate('/appointments')}>
            <i className="ri-calendar-line"></i>
            My Appointment
          </div>
          <div className="dropdown-item" onClick={handleLogout}>
            <i className="ri-logout-box-line"></i>
            Logout
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfileDropdown; 