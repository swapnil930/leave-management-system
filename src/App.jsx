import React, { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./component/employeeAuth/LoginPage";
import RegisterPage from "./component/employeeAuth/RegisterPage";
import EmployeeDashboard from "./component/employeeDashboard/EmployeeDashboard";
import AdminDashboard from "./component/AdminDashboard/AdminDashboard";
import LeaveRequestUpdate from "./component/employeeDashboard/LeaveRequestUpdate";
import { ToastContainer } from 'react-toastify';
import LeaveApprovelDashboard from "./component/employeeDashboard/LeaveApprovelDashboard";
import Profile from "./component/NavBar/Profile";

const App = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const getStoredRole = () => {
    const emp = JSON.parse(localStorage.getItem("employee"));
    const adm = JSON.parse(localStorage.getItem("admin"));
    return emp?.role || adm?.role || null;
  };
  
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    setIsDarkMode(savedTheme === "dark");
    document.body.className = savedTheme === "dark" ? "dark-mode" : "";
  }, []);

  const [userRole, setUserRole] = useState(getStoredRole());
  
  const toggleTheme = () => {
    const newTheme = isDarkMode ? "" : "dark";
    setIsDarkMode(!isDarkMode);
    document.body.className = newTheme === "dark" ? "dark-mode" : "";
    localStorage.setItem("theme", newTheme);
  };

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/login-page" />} />
          <Route path="/login-page" element={<LoginPage setUserRole={setUserRole} />} />
          <Route path="/registeration-page" element={<RegisterPage />} />
          <Route path="/profile" element={<Profile/>}/>
          
          
          {/* Protected Routes */}
          <Route
            path="/employee-dashboard"
            element={
              userRole === "employee" ? (
                <EmployeeDashboard isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
              ) : (
                <Navigate to="/login-page" />
              )
            }
          />
          
          <Route
            path="/leave-approvel-dashboard"
            element={
              userRole === "employee" ? (
                <LeaveApprovelDashboard isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
              ) : (
                <Navigate to="/login-page" />
              )
            }
          />
          
          <Route
            path="/admin-dashboard"
            element={
              userRole === "admin" ? (
                <AdminDashboard isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
              ) : (
                <Navigate to="/login-page" />
              )
            }
          />
          
          <Route
            path="/leave/update/:requestId"
            element={
              userRole === "employee" ? (
                <LeaveRequestUpdate isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
              ) : (
                <Navigate to="/login-page" />
              )
            }
          />
        </Routes>
      </BrowserRouter>
      <ToastContainer />
    </>
  );
};

export default App;