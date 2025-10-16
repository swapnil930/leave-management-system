import React from "react";
import { FaMoon, FaSun } from "react-icons/fa";

const NavBar = ({ isDarkMode, toggleTheme }) => {
  
  return (
    <nav className={`navbar ${isDarkMode ? "bg-dark text-light" : "bg-light text-dark"} shadow`}>
      <div className="container-fluid d-flex align-items-center justify-content-between">
       
        <h4 className="text-center text-lg font-bold flex-grow ">
          Leave Management <span className="text-warning">Approval System</span>
        </h4>

        <button  data-bs-toggle="tooltip" title={isDarkMode?"Light Mode":"Dark Mode"}
          style={{ width: "40px", display: "flex", alignItems: "center", justifyContent: "center" }}
          className={`btn ${isDarkMode ? "btn-light" : "btn-secondary"}`}
          onClick={toggleTheme}
        >
          {isDarkMode ? <FaSun /> : <FaMoon />}
        </button>
      </div>

     
    </nav>
  );
};

export default NavBar;
