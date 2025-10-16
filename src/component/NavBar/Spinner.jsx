import React from 'react';

const Spinner = () => {
  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <img 
        src="https://www.icegif.com/wp-content/uploads/2023/07/icegif-1260.gif" 
        alt="Loading..."
        style={{ height: "270px", width: "270px"}} 
      />
    </div>
  );
};

export default Spinner;
