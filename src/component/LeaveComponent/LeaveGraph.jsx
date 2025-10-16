import React, { useState, useEffect } from "react";
import { LeaveServices } from "../../services/LeaveServices";
import NavBar from "../NavBar/NavBar";
import { Link } from "react-router-dom";
import { EmployeeServices } from "../../services/EmployeeServices"
import { toast } from "react-toastify";

const EmployeeDashboard = ({ isDarkMode, toggleTheme }) => {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [type, setType] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [storedUser, setStoredUser] = useState(null);
  const [searchType, setSearchType] = useState("");
  const [searchStatus, setSearchStatus] = useState("");
  const [filterType, setFilterType] = useState("");
  const [days, setDays] = useState(0);
  const [loading, setLoading] = useState(false);
  const [reptManager, setReptManager] = useState("");
  const [employeeData, setEmployeeData] = useState([])
  const [totalRequest, setTotalRequest] = useState(0);
  const [totalApprove, setTotalApprove] = useState(0);
  const [totalReject, setTotalReject] = useState(0);
  const [totalPending, setTotalPending] = useState(0);

  useEffect(() => {
    const fetchUserAndRequests = async () => {
      const user = JSON.parse(localStorage.getItem("employee"));
      if (user) {
        setStoredUser(user);
        fetchUserRequests(user.id);
      }
    };

    fetchUserAndRequests();
  }, []);

  const fetchUserRequests = (userId) => {
    LeaveServices.getUserLeaveRequests(userId)
      .then((response) => {
        setLeaveRequests(response.data);
      })
      .catch((error) => {
        console.log(error);
      })
  };

  const calculateDays = (start, end) => {
    if (start && end) {
      const startDateObj = new Date(start);
      const endDateObj = new Date(end);
      const timeDifference = endDateObj - startDateObj;
      const dayCount = timeDifference / (1000 * 60 * 60 * 24) + 1;
      return dayCount > 0 ? dayCount : 0;
    }
    return 0;
  };

  useEffect(() => {
    const calculateLeaveRequests = () => {
      const totalRequest = leaveRequests.length
      setTotalRequest(totalRequest)

      const totalApproveReq = leaveRequests.filter(
        (req) =>
          req.status === "Approved"
      )
      setTotalApprove(totalApproveReq.length);

      const totalRejectReq = leaveRequests.filter(
        (req =>
          req.status === "Rejected"
        ))
      setTotalReject(totalRejectReq.length);

      const totalPendingReq = leaveRequests.filter((
        req =>
          req.status === "Pending"
      ))
      setTotalPending(totalPendingReq.length)
    }
    calculateLeaveRequests()
  }, [leaveRequests])

  const handleStartDateChange = (e) => {
    setStartDate(e.target.value);
    setDays(calculateDays(e.target.value, endDate));
  };

  const handleEndDateChange = (e) => {
    setEndDate(e.target.value);
    setDays(calculateDays(startDate, e.target.value));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!type || !startDate || !endDate || !reason) {
      alert("Please fill all fields.");
      return;
    }

    if (new Date(startDate) > new Date(endDate)) {
      alert("End date must be after start date.");
      return;
    }
    setLoading(true)
    const systemDate = new Date().toISOString().split("T")[0];
    const newRequest = {
      date: systemDate,
      type,
      startDate,
      endDate,
      days,
      reason,
      status: "Pending",
      empId: storedUser?.id,
      managerId: reptManager,
      empName: storedUser?.empName,
    };
    LeaveServices.addLeaveRequest(newRequest)
      .then((response) => {
        fetchUserRequests(storedUser.id);
        toast.success("Leave request submitted successfully!");
        setLoading(false)
        setType("");
        setStartDate("");
        setEndDate("");
        setReason("");
        setReptManager("");
        setDays(0);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false)

      })

  }

  const handleDeleteLeaveRequest = (leaveId) => {
    if (!window.confirm("Are you sure you want to delete this leave request?")) return;
    LeaveServices.deleteLeaveRequest(leaveId)
      .then((response) => {
        fetchUserRequests(storedUser.id);
        toast.success("Leave request deleted successfully!");
      })
      .catch((error) => {
        console.log(error);

      })
  }

  useEffect(() => {
    const getAllEmployee = () => {
      EmployeeServices.getAllEmployeeInfo()
        .then((response) => {
          setEmployeeData(response.data)
        })
        .catch((error) => {
          console.log(error);
        })
    }
    getAllEmployee();
  }, [])

  const pendingRequests = leaveRequests.filter(
    (req) =>
      req.status === "Pending" &&
      (searchType === "" || req.type === searchType)
  );

  const historyRequests = leaveRequests.filter(
    (req) =>
      req.status !== "Pending" &&
      (filterType === "" || req.type === filterType) &&
      (searchStatus === "" || req.status === searchStatus)
  );

  return (
    <>
      <NavBar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />
      <div className="container-fluid d-flex align-items-center justify-content-end p-2">
        <p className="ms-2 px-3 py-1 rounded text-dark bg-primary">Welcome, Employee!</p>
      </div>

      {loading && (
        <div className="text-center p-3">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}

      <div className="container mt-4">
        <div className="row g-4 justify-content-between  ">
          {/* LEFT SIDE - Apply for Leave Form */}
          <div
            className={`col-md-6 shadow rounded p-4 ${isDarkMode ? "bg-dark border text-light" : "text-dark"
              }`}
            style={!isDarkMode ? { backgroundColor: "#F0F8FF" } : {}}
          >
            <h3>Apply for Leave</h3>
            <form onSubmit={handleSubmit}>
              <div className="mb-3 mt-3">
                <label className="form-label">Leave Type</label>
                <select
                  className="form-control"
                  value={type}
                  onChange={(e) => setType(e.target.value)}
                  required
                  disabled={loading}
                >
                  <option value="">Select Leave Type</option>
                  <option value="Sick">Sick Leave</option>
                  <option value="Casual">Casual Leave</option>
                  <option value="Annual">Annual Leave</option>
                </select>
              </div>

              <div className="mb-3 d-flex">
                <div className="w-50">
                  <label className="form-label">Start Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={startDate}
                    onChange={handleStartDateChange}
                    required
                    disabled={loading}
                  />
                </div>
                <div className="ms-2 w-50">
                  <label className="form-label">End Date</label>
                  <input
                    type="date"
                    className="form-control"
                    value={endDate}
                    onChange={handleEndDateChange}
                    required
                    disabled={loading}
                  />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label">Total Days</label>
                <input type="text" className="form-control" value={days} readOnly />
              </div>

              <select
                className="form-control mb-3"
                value={reptManager}
                onChange={(e) => setReptManager(e.target.value)}
                required
                disabled={loading}
              >
                <option disabled value="">
                  Select Reporting Manager
                </option>
                {employeeData.map((emp) => (
                  <option key={emp.id} value={emp.id}>
                    {emp.empName}
                  </option>
                ))}
              </select>

              <div className="mb-3">
                <label className="form-label">Reason</label>
                <textarea
                  className="form-control"
                  rows={3}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  required
                  disabled={loading}
                ></textarea>
              </div>

              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Submitting..." : "Submit Request"}
              </button>
            </form>
          </div>

          <div className="col-md-5">
            <div className="row g-4">
              <div
                className={`col-12 shadow rounded p-4 d-flex align-items-center justify-content-center text-center ${isDarkMode ? "bg-dark border text-light" : "text-dark"
                  }`}
                style={!isDarkMode ? { backgroundColor: "#F0F8FF" } : {}}
              >
                <Link
                  to="/leave-approvel-dashboard"
                  className="fw-bold text-decoration-none"
                >
                  Manage Leave Approvals
                </Link>
              </div>

              <div
                className={`col-12 shadow rounded p-4 d-flex align-items-center justify-content-center text-center ${isDarkMode ? "bg-dark border text-dark" : "text-dark"
                  }`}
                style={!isDarkMode ? { backgroundColor: "#F0F8FF" } : {}}
              >
                <div class="container py-5">
                  <div class="row g-4">
                    <div class="col-md-6 col-6">
                      <div class="stat-card">                      
                         <i class="fa-solid fa-circle-check stat-icon approved"></i>                        
                        <div class="stat-number">{totalApprove}</div>
                        <div class="stat-label">Approved</div>
                      </div>
                    </div>
                    <div class="col-md-6 col-6">
                      <div class="stat-card">                       
                         <i class="fa-solid fa-clock stat-icon pending "></i>                     
                        <div class="stat-number">{totalPending}</div>
                        <div class="stat-label">Pending</div>
                        
                      </div>
                    </div>
                    <div class="col-md-6 col-6">
                      <div class="stat-card">
                        <i className="fa-solid fa-circle-user stat-icon requests"></i>
                        <div class="stat-number">{totalRequest}</div>
                        <div class="stat-label">Requests</div>
                      </div>
                    </div>
                    <div class="col-md-6 col-6">
                      <div class="stat-card">                
                         <i className="fa-solid fa-circle-xmark stat-icon declined"></i>               
                        <div class="stat-number">{totalReject}</div>
                        <div class="stat-label">Declined</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>


      <div className={`container mt-5 shadow rounded ${isDarkMode ? "bg-dark text-light border" : "text-dark"}`}
        style={!isDarkMode ? { backgroundColor: "#F0F8FF" } : {}}>
        <div className="row p-2">
          <h4 className="col-md-9">Pending Leave Requests</h4>
          <div className="col-md-3">
            <select className="form-select text-dark" value={searchType} onChange={(e) => setSearchType(e.target.value)}>
              <option value="">All Leave Types</option>
              <option value="Casual">Casual Leave</option>
              <option value="Sick">Sick Leave</option>
              <option value="Annual">Annual Leave</option>
            </select>
          </div>
        </div>
      </div>

      <div className={`container mt-4 p-4 rounded shadow ${isDarkMode ? "bg-dark" : ""}`}
        style={!isDarkMode ? { backgroundColor: "#F0F8FF" } : {}}>
        <div className="table-responsive">
          <table className="table table-bordered custom-table table-secondary">
            <thead>
              <tr className="table-dark">
                <th>Date</th>
                <th>Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Total Days</th>
                <th>Reason</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {pendingRequests.length > 0 ? (
                pendingRequests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.date}</td>
                    <td>{request.type}</td>
                    <td>{request.startDate}</td>
                    <td>{request.endDate}</td>
                    <td>{calculateDays(request.startDate, request.endDate)}</td>
                    <td>{request.reason}</td>
                    <td>
                      <span className="badge bg-warning text-dark">{request.status}</span>
                    </td>
                    <td className="d-flex flex-column flex-sm-row">
                      <Link
                        to={`/leave/update/${request.id}`}
                        className="btn btn-primary btn-sm me-sm-2 mb-2 mb-sm-0"
                      >
                        <i class="fa-solid fa-pencil"></i>
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDeleteLeaveRequest(request.id)}
                        disabled={loading}
                      >
                        <i class="fa-solid fa-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="text-center">
                    {loading ? "Loading..." : "No pending requests."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className={`container rounded shadow mt-5 ${isDarkMode ? "bg-dark border" : "text-dark"}`}
        style={!isDarkMode ? { backgroundColor: "#F0F8FF" } : {}}>
        <div className="row p-2">
          <h4 className="col-md-6">My Leave History</h4>
          <div className="col-md-3">
            <select className="form-select text-dark" value={filterType} onChange={(e) => setFilterType(e.target.value)}>
              <option value="">All Leave Types</option>
              <option value="Casual">Casual Leave</option>
              <option value="Sick">Sick Leave</option>
              <option value="Annual">Annual Leave</option>
            </select>
          </div>
          <div className="col-md-3">
            <select className="form-select text-dark" value={searchStatus} onChange={(e) => setSearchStatus(e.target.value)}>
              <option value="">All Leave Status</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
          </div>
        </div>
      </div>

      <div className={`container mt-4 p-4 mb-5 rounded shadow ${isDarkMode ? "bg-dark" : ""}`}
        style={!isDarkMode ? { backgroundColor: "#F0F8FF" } : {}}>
        <div className="table-responsive">
          <table className="table table-bordered custom-table table-secondary">
            <thead>
              <tr className="table-dark">
                <th>Date</th>
                <th>Type</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Total Days</th>
                <th>Reason</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {historyRequests.length > 0 ? (
                historyRequests.map((request) => (
                  <tr key={request.id}>
                    <td>{request.date}</td>
                    <td>{request.type}</td>
                    <td>{request.startDate}</td>
                    <td>{request.endDate}</td>
                    <td>{request.days}</td>
                    <td>{request.reason}</td>
                    <td>
                      <span className={`badge ${request.status === "Approved" ? "bg-success" : "bg-danger"}`}>
                        {request.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" className="text-center">
                    {loading ? "Loading..." : "No leave history."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

        <div className="h-screen w-64 bg-gray-900 text-gray-100 flex flex-col shadow-lg">
      {/* Logo / Title */}
      <div className="p-6 text-2xl font-bold tracking-wide border-b border-gray-700">
        MyDashboard
      </div>

      {/* Menu */}
      <nav className="flex-1 p-4 space-y-3">
        <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-800 transition">
          <FaHome className="mr-3 text-blue-400" /> Dashboard
        </a>
        <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-800 transition">
          <FaUsers className="mr-3 text-pink-400" /> Requests
        </a>
        <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-800 transition">
          <FaCheckCircle className="mr-3 text-green-400" /> Approved
        </a>
        <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-800 transition">
          <FaClock className="mr-3 text-yellow-400" /> Pending
        </a>
        <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-800 transition">
          <FaTimesCircle className="mr-3 text-red-400" /> Declined
        </a>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700">
        <a href="#" className="flex items-center p-3 rounded-lg hover:bg-gray-800 transition">
          <FaSignOutAlt className="mr-3 text-gray-400" /> Logout
        </a>
      </div>
    </div>

    </>
  );
};

export default EmployeeDashboard;
