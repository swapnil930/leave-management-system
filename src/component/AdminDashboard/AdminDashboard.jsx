import React, { useEffect, useState } from "react";
import NavBar from "../NavBar/NavBar";
import { LeaveServices } from "../../services/LeaveServices";
import { Modal, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import Spinner from "../NavBar/Spinner";
import Sidebar from "../NavBar/SideBar";

const AdminDashboard = ({ isDarkMode, toggleTheme }) => {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [searchName, setSearchName] = useState("");
  const [searchType, setSearchType] = useState("");
  const [searchStatus, setSearchStatus] = useState("");
  const [storedUser, setStoredUser] = useState(null);
  const [rejectModalShow, setRejectModalShow] = useState(false);
  const [leaveToReject, setLeaveToReject] = useState(null);
  const [filterType, setFilterType] = useState("");
  const [findName, setFindName] = useState("");
  const [loading, setLoading] = useState("");

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("admin"));
    if (user) {
      setStoredUser(user);
    }
    fetchAllRequests();
  }, []);

  const fetchAllRequests = () => {
    setLoading(true)
    LeaveServices.getAllLeave()
      .then((response) => {
        setLeaveRequests(response.data);
      })
      .catch((error) => {
        console.error(error);
        setLoading(false)
      })
      .finally(() => {
        setLoading(false)
      })
  };


  const handleStatusUpdate = (leaveId, newStatus) => {
    LeaveServices.updateLeaveStatus(leaveId, newStatus)
      .then((response) => {
        toast.success(`Leave ${newStatus} successfully!`);
        fetchAllRequests();
      })
      .catch((error) => {
        console.log(error);
      })
  }



  const handleRejectConfirmation = () => {
    if (leaveToReject) {
      LeaveServices.updateLeaveStatus(leaveToReject.id, "Rejected")
        .then((response) => {
          toast.success("Leave request rejected successfully!");
          setRejectModalShow(false);
          fetchAllRequests();
          LeaveServices.sendLeaveNotification({
            email: storedUser?.email,
            empName: leaveToReject.empName,
            status: "Rejected",
          });
        })
        .catch((error) => {
          console.log(error);

        })
    }
  }
  const handleRejectCancel = () => {
    setRejectModalShow(false);
    setLeaveToReject(null);
  };

  const pendingRequests = leaveRequests.filter(
    (req) =>
      req.status === "Pending" &&
      (filterType === "" || req.type === filterType) &&
      (findName === "" ||
        req.empName.toLowerCase().includes(findName.toLowerCase()))
  );

  const leaveHistory = leaveRequests.filter(
    (req) =>
      req.status !== "Pending" &&
      (searchType === "" || req.type === searchType) &&
      (searchStatus === "" || req.status === searchStatus) &&
      (searchName === "" ||
        req.empName.toLowerCase().includes(searchName.toLowerCase()))
  );

  return (
    <>
      <div className="d-flex" style={{ minHeight: "100vh" }}>
        {/* Sidebar fixed width */}
        <Sidebar />

        {/* Main Content takes rest of the space */}
        <div className="flex-grow-1 p-3">
          <NavBar isDarkMode={isDarkMode} toggleTheme={toggleTheme} />

          <div className="container-fluid d-flex align-items-center justify-content-end p-2">
            <p className="ms-2 px-3 py-1 rounded text-dark bg-primary">
              Welcome, Employee!
            </p>
          </div>

          {loading ? (
            <Spinner />
          ) : (
            <>
              {/* Reject Modal */}
              <Modal show={rejectModalShow} onHide={handleRejectCancel} centered>
                <Modal.Header
                  closeButton
                  className={isDarkMode ? "bg-dark text-light" : ""}
                >
                  <Modal.Title>Confirm Rejection</Modal.Title>
                </Modal.Header>
                <Modal.Body className={isDarkMode ? "bg-dark text-light" : ""}>
                  <p>
                    Are you sure you want to reject the leave request from{" "}
                    {leaveToReject?.empName}?
                  </p>
                </Modal.Body>
                <Modal.Footer className={isDarkMode ? "bg-dark text-light" : ""}>
                  <Button variant="secondary" onClick={handleRejectCancel}>
                    Cancel
                  </Button>
                  <Button variant="danger" onClick={handleRejectConfirmation}>
                    Reject
                  </Button>
                </Modal.Footer>
              </Modal>


              {/* Pending Requests Section */}
              <div
                className={`container rounded shadow mt-5 ${isDarkMode ? "bg-dark border" : ""
                  }`}
              >
                <div className="row p-2">
                  <h4 className="col-md-9">Pending Leave Requests</h4>
                  <div className="col-md-3">
                    <select
                      className="form-select bg-light text-dark"
                      value={filterType}
                      onChange={(e) => setFilterType(e.target.value)}
                    >
                      <option value="">All Leave Types</option>
                      <option value="Casual">Casual</option>
                      <option value="Sick">Sick</option>
                      <option value="Annual">Annual</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="container mt-3">
                <div className="col-md-3 mt-4">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by Name"
                    value={findName}
                    onChange={(e) => setFindName(e.target.value)}
                  />
                </div>
              </div>

              {/* Pending Requests Table */}
              <div
                className={`container rounded shadow mt-3  ${isDarkMode ? "bg-dark" : ""
                  }`}
              >
                <div className="table-responsive  p-4 mt-4 rounded">
                  <table className="table table-bordered table-secondary">
                    <thead>
                      <tr className="table-dark">
                        <th>Name</th>
                        <th>Applied on</th>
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
                      {pendingRequests.length === 0 ? (
                        <tr>
                          <td colSpan="9" className="text-center">
                            No pending requests
                          </td>
                        </tr>
                      ) : (
                        pendingRequests.map((req) => (
                          <tr key={req.id}>
                            <td>{req.empName}</td>
                            <td>{req.date}</td>
                            <td>{req.type}</td>
                            <td>{req.startDate}</td>
                            <td>{req.endDate}</td>
                            <td>{req.days}</td>
                            <td>{req.reason}</td>
                            <td>
                              <span className="badge bg-warning">{req.status}</span>
                            </td>
                            <td className="d-flex flex-column flex-sm-row">
                              <button
                                onClick={() => handleStatusUpdate(req.id, "Approved")}
                                className="btn btn-success btn-sm me-sm-2 mb-2 mb-sm-0"
                              >
                                Approve
                              </button>
                              <button
                                onClick={() => {
                                  setLeaveToReject(req);
                                  setRejectModalShow(true);
                                }}
                                className="btn btn-danger btn-sm"
                              >
                                Reject
                              </button>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Leave History Section */}
              <div
                className={`container rounded shadow mt-5 ${isDarkMode ? "bg-dark border" : ""
                  }`}
              >
                <div className="row p-2 ">
                  <h4 className="col-md-6">Leave History</h4>
                  <div className="col-md-3">
                    <select
                      className="form-select bg-light text-dark"
                      value={searchType}
                      onChange={(e) => setSearchType(e.target.value)}
                    >
                      <option value="">All Leave Types</option>
                      <option value="Casual">Casual</option>
                      <option value="Sick">Sick</option>
                      <option value="Annual">Annual</option>
                    </select>
                  </div>
                  <div className="col-md-3">
                    <select
                      className="form-select bg-light text-dark"
                      value={searchStatus}
                      onChange={(e) => setSearchStatus(e.target.value)}
                    >
                      <option value="">All Leave Status</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="container mt-4">
                <div className="col-md-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by Name"
                    value={searchName}
                    onChange={(e) => setSearchName(e.target.value)}
                  />
                </div>
              </div>

              {/* Leave History Table */}
              <div
                className={`container shadow rounded mt-3 mb-5 ${isDarkMode ? "bg-dark" : ""
                  }`}
              >
                <div className="table-responsive p-3 mt-4">
                  <table className="table table-bordered table-secondary">
                    <thead>
                      <tr className="table-dark">
                        <th>Name</th>
                        <th>Applied on</th>
                        <th>Type</th>
                        <th>Start Date</th>
                        <th>End Date</th>
                        <th>Total Days</th>
                        <th>Reason</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {leaveHistory.length === 0 ? (
                        <tr>
                          <td colSpan="9" className="text-center">
                            No leave history
                          </td>
                        </tr>
                      ) : (
                        leaveHistory.map((req) => (
                          <tr key={req.id}>
                            <td>{req.empName}</td>
                            <td>{req.date}</td>
                            <td>{req.type}</td>
                            <td>{req.startDate}</td>
                            <td>{req.endDate}</td>
                            <td>{req.days}</td>
                            <td>{req.reason}</td>
                            <td>
                              <span
                                className={`badge ${req.status === "Approved"
                                  ? "bg-success"
                                  : "bg-danger"
                                  }`}
                              >
                                {req.status}
                              </span>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      </div>


    </>
  );
};

export default AdminDashboard;
