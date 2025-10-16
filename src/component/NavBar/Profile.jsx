import React, { useState } from "react";

import { Modal } from "react-bootstrap";
import { EmployeeServices } from "../../services/EmployeeServices";
import { toast } from "react-toastify";
import { AdminService } from "../../services/AdminService";

const Profile = ({ isDarkMode, handleCloseProfile, showProfile }) => {
 
  const[editModelOpen, setEditModelOpen]=useState(false)
  const getStoredUser = () => {
    const user =
      JSON.parse(localStorage.getItem("employee")) ||
      JSON.parse(localStorage.getItem("admin"));
    return user;
  };

  const [storedUser] = useState(getStoredUser());
  const [updateUser, setUpdateUser]=useState(storedUser)

  const themeClasses = isDarkMode
    ? "bg-dark text-light"
    : "bg-light text-dark";

  const handleEditProfile=()=>{
    setEditModelOpen(true)
    handleCloseProfile(false)
  }

  const updateHandler=(e)=>{
    const {name, value}= e.target
    setUpdateUser((prev)=>({
       ...prev,
       [name]:value
       
    }))

  }
  const handleSaveProfile=()=>{
    setEditModelOpen(false)
    try{
     let res;
    if(user==="employee"){
     const res= EmployeeServices.updateEmployeeInfo(updateUser.id, updateUser)
    }else{
      const res=AdminService.updateAdminInfo(updateUser.id, updateUser)
    }    
    if(res){
     toast.success("Profile Update succesfully..")
    localStorage.setItem("employee" ,JSON.stringify(updateUser||""))
    window.location.reload();
    }
    }
    catch{
    toast.error("Profile Failed to update")
    }
  
  }

  return (
    <>    
    <Modal show={showProfile} onHide={handleCloseProfile} centered>
      <Modal.Header
        closeButton
        className={isDarkMode ? "bg-dark text-light" : ""}
      >
        <Modal.Title>My Profile</Modal.Title>
      </Modal.Header>
      <Modal.Body className={isDarkMode ? "bg-dark text-light" : ""}>
  
          <div className={`card border-0 rounded-4 w-100 ${themeClasses}`}>
            <div className={`card-body text-center p-4 ${themeClasses}`}>
              <div className="d-flex justify-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/219/219969.png"
                className="rounded-circle mb-3 border border-2 border-primary"
                width="90"
                height="90"
                alt="Profile"
              />
              </div>
              <h4 className="fw-semibold mb-2">{storedUser?.empName}</h4>
              <ul className="list-group list-group-flush text-start">
                <li className={`list-group-item d-flex align-items-center ${themeClasses}`}>
                  <i className="fa-solid fa-envelope text-primary me-3"></i>
                  <span>{storedUser?.email}</span>
                </li>
                <li className={`list-group-item d-flex align-items-center ${themeClasses}`}>
                  <i className="fa-solid fa-user-tag text-primary me-3"></i>
                  <span>{storedUser?.role}</span>
                </li>
                <li className={`list-group-item d-flex align-items-center ${themeClasses}`}>
                  <i className="fa-solid fa-briefcase text-primary me-3"></i>
                  <span>{storedUser?.position}</span>
                </li>
              </ul>
              <div className="mt-4">
                <button onClick={handleEditProfile} className="btn btn-primary w-100">
                  <i className="fa-solid fa-pen-to-square me-2"></i> Edit Profile
                </button>
              </div>
            </div>
          </div>
   
      </Modal.Body>

    </Modal>
     <Modal show={editModelOpen} onHide={handleEditProfile} centered>
      <Modal.Header
        closeButton
        className={isDarkMode ? "bg-dark text-light" : ""}
      >
        <Modal.Title>My Profile</Modal.Title>
      </Modal.Header>
      <Modal.Body className={isDarkMode ? "bg-dark text-light" : ""}>
  
          <div className={`card border-0 rounded-4 w-100 ${themeClasses}`}>
            <div className={`card-body text-center p-4 ${themeClasses}`}>
              <div className="d-flex justify-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/219/219969.png"
                className="rounded-circle mb-3 border border-2 border-primary"
                width="90"
                height="90"
                alt="Profile"
              />
              </div>
              <input type="text" value={updateUser.empName} name="empName" onChange={updateHandler} className="fw-semibold mb-2 "/>
              <ul className="list-group list-group-flush text-start">
                <li className={`list-group-item d-flex align-items-center ${themeClasses}`}>
                  <i className="fa-solid fa-envelope text-primary me-3"></i>
                  <input type="text" value={updateUser?.email} name="email" onChange={updateHandler}/>
                </li>
                <li className={`list-group-item d-flex align-items-center ${themeClasses}`}>
                  <i className="fa-solid fa-user-tag text-primary me-3"></i>
                  <input type="text" value={updateUser?.role} name="role" onChange={updateHandler}/>
                </li>
                <li className={`list-group-item d-flex align-items-center ${themeClasses}`}>
                  <i className="fa-solid fa-briefcase text-primary me-3"></i>
                  <input type="text" value={updateUser?.position} name="position" onChange={updateHandler}/>
                </li>
              </ul>
              <div className="mt-4">
                <button onClick={handleSaveProfile} className="btn btn-primary w-100">
                  <i className="fa-solid fa-pen-to-square me-2"></i> Save Profile
                </button>
              </div>
            </div>
          </div>
   
      </Modal.Body>

    </Modal>
    </>


  );
};

export default Profile;
