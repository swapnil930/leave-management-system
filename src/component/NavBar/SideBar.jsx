import React, { useState } from "react";
import { FaBars, FaClipboardList, FaSignOutAlt, FaTachometerAlt } from "react-icons/fa";
import { Link } from "react-router-dom";
import Profile from "./Profile";

const Sidebar = ({isDarkMode}) => {
    const [isOpen, setIsOpen] = useState(true);
    const [showProfile, setShowProfile] = useState(false)

    
    const getStoredUser = () => {
        const emp = JSON.parse(localStorage.getItem("employee"));
        const adm = JSON.parse(localStorage.getItem("admin"));
        return emp || adm || null;

    };

    const [storedUser] = useState(getStoredUser())

    const handleLogout = () => {
        localStorage.removeItem("employee")
        localStorage.removeItem("admin")
    }
    const toggleSidebar = () => {
        setIsOpen(!isOpen);
    };

    const handleShowProfile = () => setShowProfile(true);
    const handleCloseProfile = () => setShowProfile(false);



    return (
        <div
            className={`bg-dark text-white p-3 d-flex flex-column`}
            style={{
                width: isOpen ? "220px" : "70px",
                minHeight: "100vh",
                transition: "width 0.3s",
                cursor: !isOpen ? "pointer" : "default",
            }}
            onClick={() => {
                if (!isOpen) setIsOpen(true);
            }}
        >
            {/* Header */}
            <div className="d-flex justify-content-between align-items-center mb-4">
                {isOpen && (
                    <div onClick={handleShowProfile} style={{cursor:"pointer"}}>
                        <div className=" d-flex gap-2 align-items-center">
                            <i class="fa fa-circle-user fs-3"></i>{storedUser.empName}
                        </div>
                    </div>
                )}

                <button
                    className="btn btn-sm btn-outline-light ms-auto"
                    onClick={(e) => {
                        e.stopPropagation();
                        toggleSidebar();
                    }}
                >
                    <FaBars />
                </button>
            </div>

            {/* Menu */}
            <ul className="nav flex-column">
                <li className="nav-item mb-2">
                    <Link to="/employee-dashboard" className="nav-link text-white d-flex align-items-center">
                        <FaTachometerAlt />
                        {isOpen && <span className="ms-2">Dashboard</span>}
                    </Link>
                </li>
                {storedUser.role === "employee" &&
                    <li className="nav-item mb-2">
                        <Link to="/leave-approvel-dashboard" className="nav-link text-white d-flex align-items-center">
                            <FaClipboardList />
                            {isOpen && <span className="ms-2">Requests</span>}
                        </Link>
                    </li>}

                {/* <li className="nav-item mb-2">
                    <Link to="/leave-approvel-dashboard" className="nav-link text-white d-flex align-items-center">

                        {isOpen && <span className="ms-2"></span>}
                    </Link>
                </li> */}
                <li className="nav-item mb-2">
                    <Link to="/login-page" className="nav-link text-white d-flex align-items-center"
                        onClick={handleLogout}>

                        <FaSignOutAlt />
                        {isOpen && <span className="ms-2">Logout</span>}
                    </Link>
                </li>
            </ul>
            <Profile
                isDarkMode={isDarkMode}
                showProfile={showProfile}
                handleCloseProfile={handleCloseProfile} />
        </div>

    );
};

export default Sidebar;
